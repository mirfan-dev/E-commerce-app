package com.lcwd.electronic.store.ai.controller;


import com.lcwd.electronic.store.ai.service.AiChatBotService;
import com.lcwd.electronic.store.dtos.ApiResponse;
import com.lcwd.electronic.store.dtos.Prompt;
import com.lcwd.electronic.store.dtos.UserDto;
import com.lcwd.electronic.store.services.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RequiredArgsConstructor
@RestController
@RequestMapping("/ai/chat")
public class AiChatBotController {

    private final AiChatBotService aiChatBotService;
    private final UserService userService;

    @PostMapping
    public ResponseEntity<ApiResponse> generate(
            @RequestBody Prompt prompt,
            @RequestParam(required = false) String userId,
            @RequestParam(required = false) String productId,
            @RequestHeader(required = false,name = "Authorization")String jwt) throws Exception {

        String message = prompt.getPrompt();
        if (productId != null) {
            message = "the product id is " + productId +", " + message ;
        }

        UserDto user=new UserDto();
        if(jwt!=null)
            user=userService.findUserByJwtToken(jwt);

        ApiResponse apiResponse = aiChatBotService.aiChatBot(message,productId,user.getUserId());

        return ResponseEntity.ok(apiResponse);

    }

}



