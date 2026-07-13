package com.lexiscore.platform.contact.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
@AllArgsConstructor
public class ContactAcknowledgementDto {
    private Long referenceId;
    private String status;
    private String message;
}
