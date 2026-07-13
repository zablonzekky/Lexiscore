# LexisCore — Folder Structure

**LexisCore** is the product/codebase name — a white-label advocate portfolio,
insights, and client-intake platform. It is not tied to any one advocate.
Every deployment configures its own advocate identity through two small,
well-documented touch-points (below); nothing else in the code changes.

Two independent repositories in one workspace: `frontend/` (Angular) and
`backend/` (Java Spring Boot multi-module Maven project, one module per
microservice).

```
lexiscore-platform/
├── backend/                              # groupId: com.lexiscore.platform
│   ├── pom.xml                           # artifactId: lexiscore-platform (parent)
│   │
│   ├── discovery-server/                 # Eureka service registry
│   ├── api-gateway/                      # Public entry point — CORS origins from config
│   │   └── src/main/resources/application.yml   # app.cors.allowed-origins (env-driven)
│   │
│   ├── portfolio-service/                # Bio, credentials, practice areas
│   │   └── src/main/java/.../portfolio/
│   │       ├── config/AdvocateProfileProperties.java   # <-- REBRAND TOUCH-POINT #1
│   │       ├── service/PortfolioService.java           # reads identity from config, not code
│   │       └── ...controller/repository/entity/dto/exception (unchanged pattern)
│   │
│   ├── blog-service/                     # Legal articles & case analyses
│   └── contact-service/                  # Client intake + RabbitMQ notification event
│
└── frontend/                             # Angular 18, standalone components
    ├── package.json                      # "lexiscore-frontend"
    ├── src/
    │   ├── environments/
    │   │   ├── environment.ts            # <-- REBRAND TOUCH-POINT #2 (dev)
    │   │   └── environment.prod.ts       # <-- REBRAND TOUCH-POINT #2 (prod)
    │   ├── styles/global.scss            # Design tokens: navy/slate/off-white/gold, Playfair+Inter
    │   └── app/
    │       ├── core/
    │       │   ├── models/brand.model.ts           # shape every environment.ts's `brand` fills in
    │       │   ├── services/brand-title.strategy.ts # composes "<Page> — <Advocate>" tab titles
    │       │   ├── models/{portfolio,article,contact}.model.ts
    │       │   ├── services/{portfolio,blog,contact}.service.ts
    │       │   └── interceptors/error.interceptor.ts
    │       │
    │       ├── shared/components/{navbar,footer,ui-button,section-heading}/
    │       │   # navbar & footer read environment.brand — no hardcoded name anywhere
    │       │
    │       └── features/                 # container + dumb children, per page
    │           ├── home/{home-container, components/{hero,timeline,practice-areas}}
    │           ├── blog/{blog-list-container, blog-detail-container, components/{article-card,article-body}}
    │           └── contact/{contact-container, components/contact-form}
```

## The two rebrand touch-points

Everything an advocate-specific instance needs to say about *itself* lives
in exactly two places. Nothing else — no component, no template, no other
config file — hardcodes an advocate's name.

**1. Backend — `advocate.*` properties** (`portfolio-service/application.yml`,
overridable by env var):

```yaml
advocate:
  full-name: ${ADVOCATE_FULL_NAME:Cornelias Kipkirui}
  title: ${ADVOCATE_TITLE:Advocate of the High Court of Kenya & Arbitrator}
  years-of-experience: ${ADVOCATE_YEARS_EXPERIENCE:10}
  professional-summary: ${ADVOCATE_SUMMARY:...}
```

`AdvocateProfileProperties` binds this block; `PortfolioService` reads it
instead of any hardcoded constant. Set the four `ADVOCATE_*` env vars in
your deployment (Docker/K8s/systemd) and the API serves a different
advocate's identity with the same JAR — no rebuild.

Credentials (the academic timeline) and practice areas are already
data-driven — they come from the `credentials` / `practice_areas` tables,
seeded per deployment.

**2. Frontend — `environment.ts` brand object**:

```ts
const brand: BrandConfig = {
  advocateName: 'Cornelias Kipkirui',
  shortTitle: 'Advocate & Arbitrator',
  siteTitle: 'Cornelias Kipkirui — Advocate of the High Court of Kenya & Arbitrator',
  metaDescription: '...',
  firmName: 'Cornelias Kipkirui Advocates',
};
```

`navbar.component.ts`, `footer.component.ts`, and `BrandTitleStrategy`
(which sets the browser tab title and `<meta name="description">` per
route) all read from `environment.brand`. To reskin for a new advocate,
copy `environment.ts`/`environment.prod.ts`, edit the `brand` object, and
optionally register the pair as a new Angular build configuration in
`angular.json` (`fileReplacements`) if you want to build several advocate
sites from one repo.

The visual design system (navy/slate/off-white/gold palette, Playfair
Display + Inter, no gradients, no decorative icons) is intentionally
advocate-agnostic — it's the "premium corporate legal" look, not tied to
any one practice, and needs no changes per deployment.

## Architectural rules this structure enforces

**Backend:** every module is `Controller → Service → Repository → Entity`,
with a `GlobalExceptionHandler` per service for a consistent JSON error
shape. No service reaches into another service's database.

**Frontend:** every route lazy-loads a **container** component — the only
components that inject a `core/services/*` service or touch `ActivatedRoute`.
Everything under a feature's `components/` folder is presentational only:
`@Input()`/`@Output()`, no `HttpClient`, no route awareness.

## Running locally

```bash
# Backend — from backend/, in order:
cd backend && mvn clean install
cd discovery-server && mvn spring-boot:run &      # :8761
cd ../portfolio-service && mvn spring-boot:run &  # :8081
cd ../blog-service && mvn spring-boot:run &       # :8082
cd ../contact-service && mvn spring-boot:run &    # :8083
cd ../api-gateway && mvn spring-boot:run &        # :8080 — public entry point

# Frontend
cd frontend && npm install && npm start           # :4200, proxied to :8080/api
```

Each service needs its own Postgres database (defaults: `lexiscore_portfolio`,
`lexiscore_blog`, `lexiscore_contact` — override with `DB_NAME`), plus Redis
(gateway rate limiting) and RabbitMQ (contact-service notification events).
Set the `ADVOCATE_*` and `ADVOCATE_SITE_ORIGINS` env vars to point the
platform at a specific advocate and domain.
