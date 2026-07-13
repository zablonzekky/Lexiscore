package com.lexiscore.platform.blog.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

import java.time.Instant;

/** Lightweight projection used for the blog grid view — excludes full body content. */
@Getter
@Builder
@AllArgsConstructor
public class ArticleSummaryDto {
    private String slug;
    private String title;
    private String excerpt;
    private String category;
    private Instant publishedAt;
}
