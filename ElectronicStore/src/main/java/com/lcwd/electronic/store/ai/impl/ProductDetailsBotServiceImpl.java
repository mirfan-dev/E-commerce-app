package com.lcwd.electronic.store.ai.impl;

import com.lcwd.electronic.store.ai.service.AiChatBotService;
import com.lcwd.electronic.store.ai.service.ProductDetailsBotService;
import com.lcwd.electronic.store.dtos.ApiResponse;
import com.lcwd.electronic.store.repositories.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.regex.Matcher;
import java.util.regex.Pattern;

@Service
@RequiredArgsConstructor
public class ProductDetailsBotServiceImpl implements ProductDetailsBotService {

    private static final Pattern UUID_PATTERN = Pattern.compile(
            "[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}"
    );

    private final AiChatBotService aiChatBotService;
    private final ProductRepository productRepository;

    @Override
    public String productDetailsChatBot(String prompt) {
        String trimmed = prompt != null ? prompt.trim() : "";
        if (trimmed.isBlank()) {
            return "Please provide a product question or product ID.";
        }
        String detectedProductId = resolveProductIdFromPrompt(trimmed);
        ApiResponse<String> response = aiChatBotService.aiChatBot(trimmed, detectedProductId, null);
        return response != null && response.getData() != null ? response.getData() : "";
    }

    private String resolveProductIdFromPrompt(String prompt) {
        if (productRepository.existsById(prompt)) {
            return prompt;
        }
        Matcher matcher = UUID_PATTERN.matcher(prompt);
        if (matcher.find()) {
            String candidate = matcher.group();
            if (productRepository.existsById(candidate)) {
                return candidate;
            }
        }
        return null;
    }
}
