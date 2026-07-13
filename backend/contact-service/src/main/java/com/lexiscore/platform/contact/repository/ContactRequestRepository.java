package com.lexiscore.platform.contact.repository;

import com.lexiscore.platform.contact.entity.ContactRequest;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ContactRequestRepository extends JpaRepository<ContactRequest, Long> {
}
