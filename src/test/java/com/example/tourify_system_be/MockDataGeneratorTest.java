package com.example.tourify_system_be;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.core.io.ClassPathResource;
import org.springframework.util.FileCopyUtils;

import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;

@SpringBootTest
class MockDataGeneratorTest {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    @Test
    void executeMockData() throws Exception {
        String sql1 = FileCopyUtils.copyToString(new InputStreamReader(
            new ClassPathResource("mock_data.sql").getInputStream(), StandardCharsets.UTF_8));
        String sql2 = FileCopyUtils.copyToString(new InputStreamReader(
            new ClassPathResource("mock_promotions.sql").getInputStream(), StandardCharsets.UTF_8));
        
        String[] statements = (sql1 + "\n" + sql2).split(";");
        for (String statement : statements) {
            if (statement.trim().length() > 0) {
                jdbcTemplate.execute(statement);
            }
        }
        System.out.println("✅ Mock data and promotions inserted successfully!");
    }
}
