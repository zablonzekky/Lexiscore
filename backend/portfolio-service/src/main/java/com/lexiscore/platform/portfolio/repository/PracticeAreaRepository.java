package com.lexiscore.platform.portfolio.repository;

import com.lexiscore.platform.portfolio.entity.PracticeArea;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface PracticeAreaRepository extends JpaRepository<PracticeArea, Long> {

    List<PracticeArea> findAllByOrderByDisplayOrderAsc();
}
