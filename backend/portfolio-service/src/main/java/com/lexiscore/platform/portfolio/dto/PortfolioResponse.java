package com.lexiscore.platform.portfolio.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

import java.util.List;

@Getter
@Builder
@AllArgsConstructor
public class PortfolioResponse {

    private String fullName;
    private String title;
    private Integer yearsOfExperience;
    private String professionalSummary;
    private List<CredentialDto> credentials;
    private List<PracticeAreaDto> practiceAreas;

    @Getter
    @Builder
    @AllArgsConstructor
    public static class CredentialDto {
        private String type;
        private String title;
        private String institution;
        private Integer yearCompleted;
    }

    @Getter
    @Builder
    @AllArgsConstructor
    public static class PracticeAreaDto {
        private String title;
        private String summary;
    }
}
