package com.lexiscore.platform.contact.service;

import com.lexiscore.platform.contact.dto.ContactAcknowledgementDto;
import com.lexiscore.platform.contact.dto.ContactRequestDto;
import com.lexiscore.platform.contact.entity.ContactRequest;
import com.lexiscore.platform.contact.messaging.NotificationPublisher;
import com.lexiscore.platform.contact.repository.ContactRequestRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.Instant;

@Service
@RequiredArgsConstructor
public class ContactService {

    private final ContactRequestRepository contactRequestRepository;
    private final NotificationPublisher notificationPublisher;

    public ContactAcknowledgementDto submitInquiry(ContactRequestDto dto) {
        ContactRequest request = ContactRequest.builder()
                .fullName(dto.getFullName().trim())
                .email(dto.getEmail().trim().toLowerCase())
                .phoneNumber(dto.getPhoneNumber())
                .organization(dto.getOrganization().trim())
                .inquiryArea(dto.getInquiryArea())
                .message(dto.getMessage().trim())
                .createdAt(Instant.now())
                .build();

        ContactRequest saved = contactRequestRepository.save(request);
        notificationPublisher.publishNewInquiry(saved);

        return ContactAcknowledgementDto.builder()
                .referenceId(saved.getId())
                .status("RECEIVED")
                .message("Thank you. Your consultation request has been received and "
                        + "our chambers will respond within one business day.")
                .build();
    }
}
