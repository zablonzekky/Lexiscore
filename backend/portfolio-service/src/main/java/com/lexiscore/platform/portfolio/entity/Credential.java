package com.lexiscore.platform.portfolio.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * A single entry on the biography timeline — an academic qualification,
 * a bar admission, or a career milestone.
 */
@Entity
@Table(name = "credentials")
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Credential {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private CredentialType type;

    @Column(nullable = false, length = 160)
    private String title;

    @Column(nullable = false, length = 160)
    private String institution;

    @Column(name = "year_completed", nullable = false)
    private Integer yearCompleted;

    public enum CredentialType {
        ACADEMIC, PROFESSIONAL_CERTIFICATION, BAR_ADMISSION
    }
}
