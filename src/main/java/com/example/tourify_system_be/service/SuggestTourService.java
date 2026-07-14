package com.example.tourify_system_be.service;

import com.example.tourify_system_be.dto.request.SuggestTourRequest;
import com.example.tourify_system_be.dto.response.AiItineraryResponse;
import com.example.tourify_system_be.dto.response.SuggestTourResponse;
import com.example.tourify_system_be.repository.IActivityRepository;
import com.example.tourify_system_be.repository.IServicesRepository;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.apache.poi.ss.usermodel.*;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.stereotype.Service;
import org.springframework.util.MimeTypeUtils;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.io.InputStream;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class SuggestTourService {
    private static final Logger log = LoggerFactory.getLogger(SuggestTourService.class);

    private final ChatClient chatClient; // từ Spring AI
    private final IServicesRepository serviceRepository;
    private final IActivityRepository activityRepository;

    public SuggestTourResponse suggestTour(SuggestTourRequest req) {

        // 1. Random serviceIds và activityIds từ DB (String vì là UUID)
        List<String> serviceIds = serviceRepository.findRandomIds(4);
        List<String> activityIds = activityRepository.findRandomIds(4);

        // 2. Prompt AI rõ ràng: chỉ trả về JSON
        String prompt = """
            You are a travel assistant.
            Generate a creative travel tour name and a short description as a pure JSON object. 
            IMPORTANT:
            - Do NOT include ```json or any markdown.
            - Do NOT include any explanations, ONLY return JSON.

            Information:
            - Place: %s
            - Category: %s
            - Duration: %d days

            JSON format:
            {
              "tourName": "...",
              "description": "..."
            }
            """.formatted(req.getPlace(), req.getCategory(), req.getDuration());

        String aiText;
        try {
            // 3. Gọi AI qua Spring AI
            aiText = callAi(prompt);
        } catch (Exception e) {
            log.warn("Suggest tour AI call failed: {}", e.getMessage());
            return buildSuggestTourFallback(req, serviceIds, activityIds);
        }

        // 4. Làm sạch kết quả: loại bỏ dấu ``` nếu AI vẫn trả về markdown
        aiText = cleanJsonText(aiText);

        // 5. Parse JSON
        String tourName = buildFallbackTourName(req.getPlace(), req.getCategory(), req.getDuration());
        String description = aiText;
        try {
            ObjectMapper mapper = new ObjectMapper();
            JsonNode node = mapper.readTree(aiText);

            if (node.has("tourName") && node.has("description")) {
                tourName = node.get("tourName").asText();
                description = node.get("description").asText();
            }
        } catch (Exception e) {
            // Nếu parse thất bại, fallback: giữ nguyên description = raw AI text
            System.err.println("Failed to parse AI JSON: " + e.getMessage());
        }

        // 6. Trả kết quả
        return SuggestTourResponse.builder()
                .place(req.getPlace())
                .category(req.getCategory())
                .tourName(tourName)
                .description(description)
                .price(req.getDuration() * 200)
                .serviceIds(serviceIds)
                .activityIds(activityIds)
                .build();
    }

    public SuggestTourResponse suggestTourFromImage(MultipartFile image) {
        // Lấy ngẫu nhiên services & activities
        List<String> serviceIds = serviceRepository.findRandomIds(4);
        List<String> activityIds = activityRepository.findRandomIds(4);

        String prompt = """
    Analyze the uploaded travel image and suggest:
    - A creative tour name
    - A short description
    - Estimated duration in days (1-7)
    - Place: return ONLY the official Vietnamese city/province name with correct accents (ví dụ: "Đà Lạt", "Hội An", "TP. Hồ Chí Minh")
    - Category: (romantic, adventure, cultural, etc.)

    IMPORTANT:
    Reply ONLY in pure JSON, no markdown, no explanation.
    Do not include any extra words.

    JSON format:
    {
      "tourName": "...",
      "description": "...",
      "duration": 3,
      "place": "...",
      "category": "..."
    }
    """;


        try {
            ByteArrayResource resource = new ByteArrayResource(image.getBytes());

            String aiText;
            try {
                aiText = chatClient.prompt()
                        .user(u -> u
                                .media(MimeTypeUtils.IMAGE_JPEG, resource)
                                .text(prompt)
                        )
                        .call()
                        .content();
            } catch (Exception e) {
                log.warn("Suggest tour from image AI call failed: {}", e.getMessage());
                return buildImageSuggestFallback(serviceIds, activityIds);
            }

            // Làm sạch kết quả
            aiText = cleanJsonText(aiText);

            // Nếu AI trả về lẫn giải thích, chỉ lấy phần từ { đến }
            if (aiText.contains("{") && aiText.contains("}")) {
                aiText = aiText.substring(aiText.indexOf("{"), aiText.lastIndexOf("}") + 1);
            }

            // Mặc định
            String tourName = "AI Tour";
            String description = aiText;
            String place = "";
            String category = "";
            int duration = 3;

            try {
                ObjectMapper mapper = new ObjectMapper();
                JsonNode node = mapper.readTree(aiText);

                if (node.has("tourName")) {
                    tourName = node.get("tourName").asText();
                }
                if (node.has("description")) {
                    description = node.get("description").asText();
                }
                if (node.has("duration")) {
                    duration = node.get("duration").asInt(3);
                }
                if (node.has("place")) {
                    place = node.get("place").asText();
                }
                if (node.has("category")) {
                    category = node.get("category").asText();
                }
            } catch (Exception e) {
                System.err.println("Parse JSON error: " + e.getMessage());
            }

            return SuggestTourResponse.builder()
                    .tourName(tourName)
                    .description(description)
                    .price(duration * 200)
                    .place(place)
                    .category(category)
                    .serviceIds(serviceIds)
                    .activityIds(activityIds)
                    .build();

        } catch (IOException e) {
            throw new RuntimeException("Failed to read image", e);
        }
    }

    public AiItineraryResponse generateItineraryAndPrice(String place, int duration, List<String> services) {
        String prompt = """
    Bạn là chuyên gia du lịch.
    Hãy tạo kế hoạch chi tiết cho tour %d ngày tại %s.
    Yêu cầu:
    - Với mỗi ngày: 2-3 hoạt động (có thể là tham quan, ăn uống, trải nghiệm).
    - Dựa theo dịch vụ: %s, hãy ước lượng giá tour hợp lý (VNĐ).
    - Trả về **chỉ JSON thuần**, không markdown, không giải thích.
    Format:
    {
      "itinerary": [
        { "day": 1, "activities": ["...","..."] },
        { "day": 2, "activities": ["...","..."] }
      ],
      "estimatedPrice": 5000000
    }
    """.formatted(duration, place, String.join(", ", services));

        String aiText;
        try {
            aiText = callAi(prompt);
        } catch (Exception e) {
            log.warn("Generate itinerary AI call failed: {}", e.getMessage());
            return buildItineraryFallback(place, duration);
        }

        // Làm sạch
        aiText = cleanJsonText(aiText);
        if (aiText.contains("{") && aiText.contains("}")) {
            aiText = aiText.substring(aiText.indexOf("{"), aiText.lastIndexOf("}")+1);
        }

        ObjectMapper mapper = new ObjectMapper();
        AiItineraryResponse response = new AiItineraryResponse();
        try {
            response = mapper.readValue(aiText, AiItineraryResponse.class);
        } catch (Exception e) {
            System.err.println("Parse JSON error: " + e.getMessage());
        }
        return response;
    }

    private String callAi(String prompt) {
        return chatClient.prompt()
                .user(prompt)
                .call()
                .content();
    }

    private String cleanJsonText(String aiText) {
        return aiText.replace("```json", "")
                .replace("```", "")
                .trim();
    }

    private SuggestTourResponse buildSuggestTourFallback(
            SuggestTourRequest req,
            List<String> serviceIds,
            List<String> activityIds
    ) {
        return SuggestTourResponse.builder()
                .place(req.getPlace())
                .category(req.getCategory())
                .tourName(buildFallbackTourName(req.getPlace(), req.getCategory(), req.getDuration()))
                .description(buildFallbackDescription(req.getPlace(), req.getCategory(), req.getDuration()))
                .price(req.getDuration() * 200)
                .serviceIds(serviceIds)
                .activityIds(activityIds)
                .build();
    }

    private SuggestTourResponse buildImageSuggestFallback(List<String> serviceIds, List<String> activityIds) {
        int duration = 3;
        return SuggestTourResponse.builder()
                .tourName("AI Tour")
                .description("Không thể phân tích ảnh bằng AI lúc này. Vui lòng nhập thủ công địa điểm, loại tour và thời lượng.")
                .price(duration * 200)
                .place("")
                .category("")
                .serviceIds(serviceIds)
                .activityIds(activityIds)
                .build();
    }

    private String buildFallbackTourName(String place, String category, int duration) {
        String safePlace = isBlank(place) ? "Travel" : place.trim();
        String safeCategory = isBlank(category) ? "Experience" : category.trim();
        return duration + " Day " + safePlace + " " + safeCategory + " Tour";
    }

    private String buildFallbackDescription(String place, String category, int duration) {
        String safePlace = isBlank(place) ? "địa điểm đã chọn" : place.trim();
        String safeCategory = isBlank(category) ? "du lịch" : category.trim();
        return String.format(
                "Khám phá %s trong %d ngày với hành trình %s được gợi ý tự động khi AI tạm thời không khả dụng.",
                safePlace,
                duration,
                safeCategory
        );
    }

    private AiItineraryResponse buildItineraryFallback(String place, int duration) {
        List<AiItineraryResponse.DayPlan> itinerary = new ArrayList<>();
        for (int day = 1; day <= duration; day++) {
            itinerary.add(AiItineraryResponse.DayPlan.builder()
                    .day(day)
                    .activities(List.of(
                            "Tham quan các điểm nổi bật tại " + place,
                            "Tự do trải nghiệm ẩm thực và văn hóa địa phương"
                    ))
                    .build());
        }
        return AiItineraryResponse.builder()
                .itinerary(itinerary)
                .estimatedPrice(duration * 1_000_000D)
                .build();
    }

    private boolean isBlank(String value) {
        return value == null || value.trim().isEmpty();
    }


    public List<Map<String, Object>> parseExcel(MultipartFile file) throws IOException {
        List<Map<String, Object>> tours = new ArrayList<>();

        try (InputStream is = file.getInputStream();
             Workbook workbook = WorkbookFactory.create(is)) {

            Sheet sheet = workbook.getSheetAt(0);
            int lastRow = sheet.getLastRowNum();

            // Bỏ header ở row 0, đọc từ row 1 trở đi
            for (int i = 1; i <= lastRow; i++) {
                Row row = sheet.getRow(i);
                if (row == null) continue;

                Map<String, Object> data = new HashMap<>();
                data.put("place", row.getCell(0).getStringCellValue());
                data.put("category", row.getCell(1).getStringCellValue());
                data.put("tourName", row.getCell(2).getStringCellValue());
                data.put("description", row.getCell(3).getStringCellValue());
                data.put("price", row.getCell(4).getNumericCellValue());
                data.put("minPeople", (int) row.getCell(5).getNumericCellValue());
                data.put("maxPeople", (int) row.getCell(6).getNumericCellValue());
                data.put("duration", (int) row.getCell(7).getNumericCellValue());

                if (row.getCell(8) != null) {
                    data.put("startDate", row.getCell(8).toString());
                }
                if (row.getCell(9) != null) {
                    data.put("imageUrl", row.getCell(9).toString());
                }

                tours.add(data);
            }
        }
        return tours;
    }


}
