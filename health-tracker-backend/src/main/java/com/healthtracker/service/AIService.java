package com.healthtracker.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.healthtracker.dto.FoodNutrientsDTO;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.util.HashMap;
import java.util.Map;

@Service
public class AIService {

    @Value("${gemini.api.key}")
    private String apiKey;

    private final ObjectMapper objectMapper;
    private final HttpClient httpClient;

    public AIService(ObjectMapper objectMapper) {
        this.objectMapper = objectMapper;
        this.httpClient = HttpClient.newHttpClient();
    }

    public FoodNutrientsDTO analyzeFood(String description) {
        System.out.println("Analyzing food: " + description);
        if (apiKey == null || apiKey.isEmpty()) {
            System.err.println("API Key is missing!");
            throw new RuntimeException("API Key configuration error");
        }
        System.out.println("API Key present, length: " + apiKey.length());

        try {
            String prompt = "Analyze the nutritional value of: " + description + ". " +
                    "Return ONLY a JSON object with these fields: name (string), calories (number), protein (number), carbs (number), fats (number), fiber (number), servingSize (number), servingUnit (string). "
                    +
                    "For servingUnit, standardise to 'g', 'ml', 'cup', 'piece', or 'slice'. " +
                    "If nutrients are unknown, estimate based on standard data. " +
                    "Do not include any markdown formatting.";

            // Construct Request Body for Gemini
            Map<String, Object> contentPart = new HashMap<>();
            contentPart.put("text", prompt);

            Map<String, Object> content = new HashMap<>();
            content.put("parts", new Object[] { contentPart });

            Map<String, Object> requestBody = new HashMap<>();
            requestBody.put("contents", new Object[] { content });

            String jsonBody = objectMapper.writeValueAsString(requestBody);

            String url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key="
                    + apiKey.trim();

            HttpRequest request = HttpRequest.newBuilder()
                    .uri(URI.create(url))
                    .header("Content-Type", "application/json")
                    .POST(HttpRequest.BodyPublishers.ofString(jsonBody))
                    .build();

            HttpResponse<String> response = httpClient.send(request, HttpResponse.BodyHandlers.ofString());

            System.out.println("Gemini Response Status: " + response.statusCode());

            if (response.statusCode() != 200) {
                System.out.println("Gemini Error Body: " + response.body());
                throw new RuntimeException("AI API failed: " + response.body());
            }

            // Parse Gemini Response
            JsonNode rootParams = objectMapper.readTree(response.body());
            JsonNode candidates = rootParams.path("candidates");
            if (candidates.isArray() && candidates.size() > 0) {
                JsonNode contentNode = candidates.get(0).path("content");
                JsonNode partsNode = contentNode.path("parts");
                if (partsNode.isArray() && partsNode.size() > 0) {
                    String text = partsNode.get(0).path("text").asText();
                    System.out.println("Gemini Response Text: " + text);
                    // Clean up markdown code blocks if present (Gemini sometimes adds ```json ...
                    // ```)
                    text = text.replaceAll("```json", "").replaceAll("```", "").trim();

                    return objectMapper.readValue(text, FoodNutrientsDTO.class);
                }
            }

            throw new RuntimeException("Could not parse AI response");

        } catch (Exception e) {
            e.printStackTrace();
            throw new RuntimeException("Error analyzing food: " + e.getMessage());
        }
    }
}
