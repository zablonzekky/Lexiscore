package com.lexiscore.platform.contact.controller;

import jakarta.validation.Valid;
import com.lexiscore.platform.contact.dto.ContactAcknowledgementDto;
import com.lexiscore.platform.contact.dto.ContactRequestDto;
import com.lexiscore.platform.contact.service.ContactService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/contact")
@RequiredArgsConstructor
public class ContactController {

    private final ContactService contactService;

    @PostMapping("/inquiries")
    public ResponseEntity<ContactAcknowledgementDto> submitInquiry(
            @Valid @RequestBody ContactRequestDto dto) {
        ContactAcknowledgementDto acknowledgement = contactService.submitInquiry(dto);
        return ResponseEntity.status(HttpStatus.CREATED).body(acknowledgement);
    }
}
