package com.lexiscore.platform.portfolio.config;

import org.springframework.boot.context.properties.ConfigurationProperties;

/**
 * Backs the {@code advocate.*} properties in application.yml. Every LexisCore
 * deployment sets these per-tenant (env vars in prod, application.yml locally)
 * so the same JAR serves any advocate's profile without a code change or
 * redeploy of new source.
 */
@ConfigurationProperties(prefix = "advocate")
public class AdvocateProfileProperties {

    /** e.g. "Cornelias Kipkirui" */
    private String fullName;

    /** e.g. "Advocate of the High Court of Kenya & Arbitrator" */
    private String title;

    private Integer yearsOfExperience;

    private String professionalSummary;

    public String getFullName() {
        return fullName;
    }

    public void setFullName(String fullName) {
        this.fullName = fullName;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public Integer getYearsOfExperience() {
        return yearsOfExperience;
    }

    public void setYearsOfExperience(Integer yearsOfExperience) {
        this.yearsOfExperience = yearsOfExperience;
    }

    public String getProfessionalSummary() {
        return professionalSummary;
    }

    public void setProfessionalSummary(String professionalSummary) {
        this.professionalSummary = professionalSummary;
    }
}
