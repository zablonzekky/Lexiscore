package com.lexiscore.platform.contact.messaging;

import com.lexiscore.platform.contact.entity.ContactRequest;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.stereotype.Component;

/**
 * Publishes a "new consultation request" event to the notifications exchange.
 * Kept decoupled from the write path via messaging so a slow downstream
 * (e.g. an email/SMS provider) never blocks or fails the client's submission.
 */
@Component
@RequiredArgsConstructor
@Slf4j
public class NotificationPublisher {

    private static final String EXCHANGE = "contact.notifications.exchange";
    private static final String ROUTING_KEY = "contact.request.created";

    private final RabbitTemplate rabbitTemplate;

    public void publishNewInquiry(ContactRequest request) {
        try {
            rabbitTemplate.convertAndSend(EXCHANGE, ROUTING_KEY, request.getId());
        } catch (Exception ex) {
            // Notification delivery must never block or fail the client-facing submission.
            log.error("Failed to publish notification for contact request {}", request.getId(), ex);
        }
    }
}
