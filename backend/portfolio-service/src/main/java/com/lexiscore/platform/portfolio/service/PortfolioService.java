package com.lexiscore.platform.portfolio.service;

import com.lexiscore.platform.portfolio.config.AdvocateProfileProperties;
import com.lexiscore.platform.portfolio.dto.PortfolioResponse;
import com.lexiscore.platform.portfolio.entity.Credential;
import com.lexiscore.platform.portfolio.entity.PracticeArea;
import com.lexiscore.platform.portfolio.repository.CredentialRepository;
import com.lexiscore.platform.portfolio.repository.PracticeAreaRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * Composes the advocate's public profile from configured identity
 * (advocate.* properties — see AdvocateProfileProperties) plus credentials
 * and practice-area data from the database. Keeping the identity in config
 * rather than code is what lets one codebase serve any advocate: a new
 * deployment sets env vars, not Java.
 */
@Service
@RequiredArgsConstructor
public class PortfolioService {

    private final AdvocateProfileProperties advocateProfile;
    private final CredentialRepository credentialRepository;
    private final PracticeAreaRepository practiceAreaRepository;

    public PortfolioResponse getProfile() {
        List<PortfolioResponse.CredentialDto> credentials = credentialRepository
                .findAllByOrderByYearCompletedAsc()
                .stream()
                .map(this::toCredentialDto)
                .toList();

        List<PortfolioResponse.PracticeAreaDto> practiceAreas = practiceAreaRepository
                .findAllByOrderByDisplayOrderAsc()
                .stream()
                .map(this::toPracticeAreaDto)
                .toList();

        return PortfolioResponse.builder()
                .fullName(advocateProfile.getFullName())
                .title(advocateProfile.getTitle())
                .yearsOfExperience(advocateProfile.getYearsOfExperience())
                .professionalSummary(advocateProfile.getProfessionalSummary())
                .credentials(credentials)
                .practiceAreas(practiceAreas)
                .build();
    }

    private PortfolioResponse.CredentialDto toCredentialDto(Credential credential) {
        return PortfolioResponse.CredentialDto.builder()
                .type(credential.getType().name())
                .title(credential.getTitle())
                .institution(credential.getInstitution())
                .yearCompleted(credential.getYearCompleted())
                .build();
    }

    private PortfolioResponse.PracticeAreaDto toPracticeAreaDto(PracticeArea practiceArea) {
        return PortfolioResponse.PracticeAreaDto.builder()
                .title(practiceArea.getTitle())
                .summary(practiceArea.getSummary())
                .build();
    }
}
