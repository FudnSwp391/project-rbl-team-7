package com.example.tourify_system_be.config;

import com.example.tourify_system_be.security.JwtUtil;
import com.example.tourify_system_be.security.StompPrincipal;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.Message;
import org.springframework.messaging.MessageChannel;
import org.springframework.messaging.simp.stomp.StompCommand;
import org.springframework.messaging.simp.stomp.StompHeaderAccessor;
import org.springframework.messaging.support.ChannelInterceptor;
import org.springframework.messaging.support.MessageHeaderAccessor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class JwtChannelInterceptor implements ChannelInterceptor {
    private final JwtUtil jwtUtil;

    @Override
    public Message<?> preSend(Message<?> message, MessageChannel channel) {
        StompHeaderAccessor accessor = MessageHeaderAccessor.getAccessor(message, StompHeaderAccessor.class);
        if (accessor == null) return message;

        if (StompCommand.CONNECT.equals(accessor.getCommand())) {
            String authHeader = accessor.getFirstNativeHeader("Authorization");
            if (authHeader != null && authHeader.startsWith("Bearer ")) {
                String jwt = authHeader.substring(7);
                try {
                    String userId = jwtUtil.extractUserId(jwt);
                    String username = jwtUtil.extractUsername(jwt);
                    StompPrincipal principal = new StompPrincipal(userId, username);
                    accessor.setUser(principal);
                    System.out.println("JwtChannelInterceptor gán userId (CONNECT): " + userId);
                    
                    if (accessor.getSessionAttributes() != null) {
                        accessor.getSessionAttributes().put("USER_PRINCIPAL", principal);
                    }
                    return org.springframework.messaging.support.MessageBuilder.createMessage(message.getPayload(), accessor.getMessageHeaders());
                } catch (Exception ex) {
                    System.out.println("JWT ERROR (CONNECT): " + ex.getMessage());
                }
            } else {
                System.out.println("JwtChannelInterceptor: Không tìm thấy Authorization header hoặc sai định dạng!");
            }
        } else {
            // Với các command khác (như SEND, SUBSCRIBE...), tự động gắn lại Principal từ Session
            if (accessor.getSessionAttributes() != null) {
                Object principalObj = accessor.getSessionAttributes().get("USER_PRINCIPAL");
                if (principalObj instanceof StompPrincipal) {
                    accessor.setUser((StompPrincipal) principalObj);
                    return org.springframework.messaging.support.MessageBuilder.createMessage(message.getPayload(), accessor.getMessageHeaders());
                }
            }
        }
        return message;
    }
}

