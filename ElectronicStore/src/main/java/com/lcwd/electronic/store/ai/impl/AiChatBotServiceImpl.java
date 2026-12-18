
package com.lcwd.electronic.store.ai.impl;


import com.fasterxml.jackson.databind.ObjectMapper;
import com.lcwd.electronic.store.ai.service.AiChatBotService;
import com.lcwd.electronic.store.dtos.ApiResponse;
import com.lcwd.electronic.store.dtos.FunctionResponse;
import com.lcwd.electronic.store.entities.Cart;
import com.lcwd.electronic.store.entities.Order;
import com.lcwd.electronic.store.entities.Product;
import com.lcwd.electronic.store.entities.User;
import com.lcwd.electronic.store.exceptions.ResourceNotFoundException;
import com.lcwd.electronic.store.mapper.OrderMapper;
import com.lcwd.electronic.store.repositories.CartRepository;
import com.lcwd.electronic.store.repositories.OrderRepository;
import com.lcwd.electronic.store.repositories.ProductRepository;
import com.lcwd.electronic.store.repositories.UserRepository;


import lombok.RequiredArgsConstructor;

import org.json.JSONArray;
import org.json.JSONObject;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AiChatBotServiceImpl implements AiChatBotService {

    private final CartRepository cartRepository;
    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;
    private final ObjectMapper objectMapper=new ObjectMapper();

    private final RestTemplate restTemplate = new RestTemplate();

    private final OrderMapper orderMapper;

    @Value("${ollama.api.url:http://localhost:11434}")
    private String ollamaApiUrl;

    @Value("${ollama.model:qwen2.5:3b}")
    private String ollamaModel;


    // Create Ollama tool declarations
    private JSONArray createFunctionDeclarations() {

        return new JSONArray()

                .put(new JSONObject()
                        .put("type", "function")
                        .put("function", new JSONObject()
                                .put("name", "getUserCart")
                                .put("description",
                                        "Retrieve the user's cart details, including cart items and total items.")
                                .put("parameters", new JSONObject()
                                        .put("type", "object")
                                        .put("properties", new JSONObject()
                                                .put("request", new JSONObject()
                                                        .put("type", "string")
                                                        .put("description",
                                                                "Information requested about the user's cart")
                                                )
                                        )
                                )
                        )
                )

                .put(new JSONObject()
                        .put("type", "function")
                        .put("function", new JSONObject()
                                .put("name", "getUsersOrder")
                                .put("description",
                                        "Retrieve the user's order history, pending orders, delivered orders and cancelled orders.")
                                .put("parameters", new JSONObject()
                                        .put("type", "object")
                                        .put("properties", new JSONObject()
                                                .put("request", new JSONObject()
                                                        .put("type", "string")
                                                        .put("description",
                                                                "Information requested about the user's orders")
                                                )
                                        )
                                )
                        )
                )

                .put(new JSONObject()
                        .put("type", "function")
                        .put("function", new JSONObject()
                                .put("name", "getProductDetails")
                                .put("description",
                                        "Retrieve product details including title, ID, color, size, selling price, MRP and rating.")
                                .put("parameters", new JSONObject()
                                        .put("type", "object")
                                        .put("properties", new JSONObject()
                                                .put("request", new JSONObject()
                                                        .put("type", "string")
                                                        .put("description",
                                                                "Information requested about the product")
                                                )
                                        )
                                )
                        )
                );
    }


    // Execute the tool requested by Ollama
    private FunctionResponse processFunctionCall(
            JSONObject toolCall,
            String productId,
            String userId) {

        JSONObject function = toolCall.getJSONObject("function");

        String functionName = function.getString("name");

        FunctionResponse res = new FunctionResponse();

        res.setFunctionName(functionName);

        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found")
                );

        switch (functionName) {

            case "getUserCart":

                Cart cart = cartRepository.findByUser_UserId(userId)
                        .orElseThrow(() ->
                                new ResourceNotFoundException("Cart not found")
                        );

                res.setUserCart(cart);

                break;


            case "getUsersOrder":

                List<Order> orders =
                        orderRepository.findByUser_UserId(userId);

                res.setOrderHistory(
                        OrderMapper.toOrderHistory(orders, user)
                );

                break;


            case "getProductDetails":

                if (productId == null || productId.isBlank()) {
                    throw new IllegalArgumentException(
                            "Product ID is required"
                    );
                }

                Product product = productRepository.findById(productId)
                        .orElseThrow(() ->
                                new ResourceNotFoundException("Product not found")
                        );

                res.setProduct(product);

                break;


            default:

                throw new IllegalArgumentException(
                        "Unsupported function: " + functionName
                );
        }

        return res;
    }


    // Convert request headers
    private HttpHeaders getHeaders() {

        HttpHeaders headers = new HttpHeaders();

        headers.setContentType(MediaType.APPLICATION_JSON);

        return headers;
    }


    // Send request to Ollama
    private JSONObject callOllama(JSONObject requestBody) {

        String url = ollamaApiUrl + "/api/chat";

        HttpEntity<String> request = new HttpEntity<>(
                requestBody.toString(),
                getHeaders()
        );

        ResponseEntity<String> response = restTemplate.postForEntity(
                url,
                request,
                String.class
        );

        if (response.getBody() == null) {
            throw new RuntimeException("Empty response from Ollama");
        }

        return new JSONObject(response.getBody());
    }


    @Override
    public ApiResponse aiChatBot(
            String prompt,
            String productId,
            String userId) {

        System.out.println("User prompt: " + prompt);

        // First request: Ask Ollama to understand the user's question
        // and decide whether a tool is required.

        JSONArray messages = new JSONArray();

        messages.put(new JSONObject()
                .put("role", "user")
                .put("content", prompt)
        );

        JSONObject requestBody = new JSONObject()
                .put("model", ollamaModel)
                .put("messages", messages)
                .put("tools", createFunctionDeclarations())
                .put("stream", false);

        JSONObject firstResponse = callOllama(requestBody);

        JSONObject assistantMessage =
                firstResponse.getJSONObject("message");

        // If Ollama does not request a tool, return its normal response.

        if (!assistantMessage.has("tool_calls")
                || assistantMessage.getJSONArray("tool_calls").isEmpty()) {

            ApiResponse apiResponse = new ApiResponse();

            apiResponse.setData(
                    assistantMessage.optString("content", "")
            );

            return apiResponse;
        }

        // Get tool calls from Ollama

        JSONArray toolCalls = assistantMessage.getJSONArray("tool_calls");

        // Add Ollama's assistant response to conversation

        messages.put(assistantMessage);

        // Execute requested tools

        for (int i = 0; i < toolCalls.length(); i++) {

            JSONObject toolCall = toolCalls.getJSONObject(i);

            FunctionResponse functionResponse =
                    processFunctionCall(toolCall, productId, userId);

            String toolName = functionResponse.getFunctionName();

            try {

                String toolResult = objectMapper.writeValueAsString(
                        functionResponse
                );

                // Send tool result back to Ollama

                messages.put(new JSONObject()
                        .put("role", "tool")
                        .put("tool_name", toolName)
                        .put("content", toolResult)
                );

            } catch (Exception e) {

                throw new RuntimeException(
                        "Error converting tool response to JSON", e
                );
            }
        }

        // Second request: Ollama uses the actual database result
        // to generate a natural language answer.

        JSONObject secondRequest = new JSONObject()
                .put("model", ollamaModel)
                .put("messages", messages)
                .put("stream", false);

        JSONObject secondResponse = callOllama(secondRequest);

        String finalAnswer = secondResponse
                .getJSONObject("message")
                .optString("content", "");

        System.out.println("Ollama response: " + finalAnswer);

        ApiResponse apiResponse = new ApiResponse();

        apiResponse.setData(finalAnswer);

        return apiResponse;
    }
}
