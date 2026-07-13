package com.lexiscore.platform.blog.repository;

import com.lexiscore.platform.blog.entity.Article;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface ArticleRepository extends JpaRepository<Article, Long> {

    Page<Article> findAllByPublishedTrueOrderByPublishedAtDesc(Pageable pageable);

    Optional<Article> findBySlugAndPublishedTrue(String slug);
}
