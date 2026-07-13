package com.lexiscore.platform.blog.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;

import java.time.Instant;

@Getter
@Builder
@AllArgsConstructor
public class ArticleDetailDto {
    private String slug;
    private String title;
    private String content;
    private String category;
    private Instant publishedAt;
}
