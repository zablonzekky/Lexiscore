package com.lexiscore.platform.portfolio.repository;

import com.lexiscore.platform.portfolio.entity.Credential;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CredentialRepository extends JpaRepository<Credential, Long> {

    List<Credential> findAllByOrderByYearCompletedAsc();
}
