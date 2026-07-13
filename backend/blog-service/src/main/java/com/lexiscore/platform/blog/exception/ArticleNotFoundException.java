package com.lexiscore.platform.blog.exception;

public class ArticleNotFoundException extends RuntimeException {

    public ArticleNotFoundException(String slug) {
        super("No published article found for slug: " + slug);
    }
}
