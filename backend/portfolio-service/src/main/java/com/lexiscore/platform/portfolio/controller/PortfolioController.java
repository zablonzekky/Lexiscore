package com.lexiscore.platform.portfolio.controller;

import com.lexiscore.platform.portfolio.dto.PortfolioResponse;
import com.lexiscore.platform.portfolio.service.PortfolioService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.CacheControl;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.concurrent.TimeUnit;

/**
 * Read-only endpoints backing the Home / Portfolio page:
 * biography, academic timeline and core practice areas.
 */
@RestController
@RequestMapping("/api/portfolio")
@RequiredArgsConstructor
public class PortfolioController {

    private final PortfolioService portfolioService;

    @GetMapping("/profile")
    public ResponseEntity<PortfolioResponse> getProfile() {
        return ResponseEntity.ok()
                .cacheControl(CacheControl.maxAge(10, TimeUnit.MINUTES).cachePublic())
                .body(portfolioService.getProfile());
    }
}
