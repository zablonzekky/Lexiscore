package com.lexiscore.platform.blog.controller;

import com.lexiscore.platform.blog.dto.ArticleDetailDto;
import com.lexiscore.platform.blog.dto.ArticleSummaryDto;
import com.lexiscore.platform.blog.service.ArticleService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * Backs the Blog / Insights grid and single-article detail view.
 * All endpoints here are public and read-only; article authoring is an
 * internal/admin concern handled outside this public-facing controller.
 */
@RestController
@RequestMapping("/api/blog")
@RequiredArgsConstructor
public class ArticleController {

    private final ArticleService articleService;

    @GetMapping("/articles")
    public ResponseEntity<Page<ArticleSummaryDto>> getArticles(
            @PageableDefault(size = 9) Pageable pageable) {
        return ResponseEntity.ok(articleService.getPublishedArticles(pageable));
    }

    @GetMapping("/articles/{slug}")
    public ResponseEntity<ArticleDetailDto> getArticle(@PathVariable String slug) {
        return ResponseEntity.ok(articleService.getArticleBySlug(slug));
    }
}
