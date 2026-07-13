package com.lexiscore.platform.contact.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import com.lexiscore.platform.contact.entity.InquiryArea;
import lombok.Getter;
import lombok.Setter;

/**
 * Client-intake submission. Validation mirrors what corporate legal intake
 * standards expect: a real name, a contactable email, and a bounded message
 * length to keep the intake queue readable and to blunt trivial spam.
 */
@Getter
@Setter
public class ContactRequestDto {

    @NotBlank(message = "Full name is required")
    @Size(min = 2, max = 120, message = "Full name must be between 2 and 120 characters")
    private String fullName;

    @NotBlank(message = "Email is required")
    @Email(message = "A valid email address is required")
    @Size(max = 160)
    private String email;

    @Pattern(regexp = "^$|^[+0-9 ()-]{7,20}$", message = "Phone number format is invalid")
    private String phoneNumber;

    @NotBlank(message = "Organization is required")
    @Size(max = 160)
    private String organization;

    @NotNull(message = "Please select an inquiry area")
    private InquiryArea inquiryArea;

    @NotBlank(message = "Message is required")
    @Size(min = 20, max = 4000, message = "Message must be between 20 and 4000 characters")
    private String message;
}
