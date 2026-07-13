package com.lexiscore.platform.contact.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.Instant;

@Entity
@Table(name = "contact_requests", indexes = {
        @Index(name = "idx_contact_created_at", columnList = "createdAt")
})
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ContactRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 120)
    private String fullName;

    @Column(nullable = false, length = 160)
    private String email;

    @Column(length = 30)
    private String phoneNumber;

    @Column(nullable = false, length = 160)
    private String organization;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 40)
    private InquiryArea inquiryArea;

    @Lob
    @Column(nullable = false)
    private String message;

    @Column(nullable = false)
    private Instant createdAt;

    @Builder.Default
    @Column(nullable = false)
    private boolean notificationSent = false;
}
