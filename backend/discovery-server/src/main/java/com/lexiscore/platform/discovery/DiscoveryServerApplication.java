package com.lexiscore.platform.discovery;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.netflix.eureka.server.EnableEurekaServer;

/**
 * Service Registry for the LexisCore Platform.
 * All microservices (portfolio-service, blog-service, contact-service, api-gateway)
 * register themselves here so the gateway can route by logical service name
 * instead of hardcoded host:port pairs.
 */
@SpringBootApplication
@EnableEurekaServer
public class DiscoveryServerApplication {

    public static void main(String[] args) {
        SpringApplication.run(DiscoveryServerApplication.class, args);
    }
}
