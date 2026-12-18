
package com.lcwd.electronic.store.config;

import com.lcwd.electronic.store.entities.Role;
import com.lcwd.electronic.store.entities.User;
import com.lcwd.electronic.store.repositories.RoleRepository;
import com.lcwd.electronic.store.repositories.UserRepository;
import com.lcwd.electronic.store.util.AppConstant;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashSet;
import java.util.UUID;

@Slf4j
@Component
@RequiredArgsConstructor
public class DataInitializer implements ApplicationRunner {

    private final RoleRepository roleRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    @Transactional
    public void run(ApplicationArguments args) {

        // Create roles
        Role userRole = createRole(AppConstant.USER_ROLE);
        Role adminRole = createRole(AppConstant.ADMIN_ROLE);

        // Create default admin if not exists
        String adminEmail = "admin@gmail.com";

        if (userRepository.findByEmail(adminEmail).isEmpty()) {

            User admin = new User();

            admin.setUserId(UUID.randomUUID().toString());
            admin.setName("Admin");
            admin.setEmail(adminEmail);
            admin.setPassword(passwordEncoder.encode("Admin@123"));
            admin.setAbout("Default Admin Account");
            admin.setGender("Male");
            admin.setImageName("default.png");

            // Assign both roles
            HashSet<Role> roles = new HashSet<>();
            roles.add(userRole);
            roles.add(adminRole);

            admin.setRoles(roles);

            userRepository.save(admin);

            log.info("Default admin user created successfully");
        }
    }

    private Role createRole(String roleName) {

        return roleRepository.findByRoleName(roleName)
                .orElseGet(() -> {
                    Role role = new Role();
                    role.setRoleId(UUID.randomUUID().toString());
                    role.setRoleName(roleName);

                    return roleRepository.save(role);
                });
    }
}
