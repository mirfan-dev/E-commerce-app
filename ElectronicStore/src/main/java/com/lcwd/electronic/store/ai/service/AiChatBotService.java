package com.lcwd.electronic.store.ai.service;

import com.lcwd.electronic.store.dtos.ApiResponse;

public interface AiChatBotService {

    ApiResponse aiChatBot(String prompt, String productId, String userId) ;
}
