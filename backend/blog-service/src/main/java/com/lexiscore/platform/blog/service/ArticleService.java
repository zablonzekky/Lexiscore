package com.lexiscore.platform.blog.service;

import com.lexiscore.platform.blog.dto.ArticleDetailDto;
import com.lexiscore.platform.blog.dto.ArticleSummaryDto;
import com.lexiscore.platform.blog.entity.Article;
import com.lexiscore.platform.blog.exception.ArticleNotFoundException;
import com.lexiscore.platform.blog.repository.ArticleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ArticleService {

    private final ArticleRepository articleRepository;

    public Page<ArticleSummaryDto> getPublishedArticles(Pageable pageable) {
        return articleRepository
                .findAllByPublishedTrueOrderByPublishedAtDesc(pageable)
                .map(this::toSummaryDto);
    }

    public ArticleDetailDto getArticleBySlug(String slug) {
        Article article = articleRepository.findBySlugAndPublishedTrue(slug)
                .orElseThrow(() -> new ArticleNotFoundException(slug));
        return toDetailDto(article);
    }

    private ArticleSummaryDto toSummaryDto(Article article) {
        return ArticleSummaryDto.builder()
                .slug(article.getSlug())
                .title(article.getTitle())
                .excerpt(article.getExcerpt())
                .category(article.getCategory())
                .publishedAt(article.getPublishedAt())
                .build();
    }

    private ArticleDetailDto toDetailDto(Article article) {
        return ArticleDetailDto.builder()
                .slug(article.getSlug())
                .title(article.getTitle())
                .content(article.getContent())
                .category(article.getCategory())
                .publishedAt(article.getPublishedAt())
                .build();
    }
}
