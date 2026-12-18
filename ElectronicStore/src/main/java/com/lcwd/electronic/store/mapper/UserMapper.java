package com.lcwd.electronic.store.mapper;

import com.lcwd.electronic.store.dtos.UserDto;
import com.lcwd.electronic.store.entities.User;
import org.springframework.stereotype.Component;

import java.util.UUID;

@Component
public class UserMapper {

    public static UserDto toUserDto(User user){
        UserDto userDto = new UserDto();
        userDto.setUserId(UUID.randomUUID().toString());
        userDto.setName(user.getName());
        userDto.setEmail(user.getEmail());
        userDto.setGender(user.getGender());
        return userDto;
    }

}
