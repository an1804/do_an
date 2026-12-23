# AGENTS.md

## Scope

This repository contains:

- `backend/`: Spring Boot, Java, Maven, Spring Web, Spring Data JPA, Spring Security
- `frontend/`: Next.js application
- `database/`: schema docs and SQL migrations

Unless the user explicitly asks for frontend work, prioritize the backend.

## Architectural Direction

The target architecture for `backend/` is **hexagonal architecture** (ports & adapters), implemented feature-first.

Current modules:

- `auth`
- `catalog`
- `inventory`
- `order`

Shared infrastructure stays outside feature hexagons:

- `config`
- `security`
- `shared`

## Hexagonal Rules

1. Business logic belongs in the application/domain core, not in controllers or JPA repositories.
2. Controllers are inbound adapters. They should only:
   - parse HTTP input
   - call a use case
   - map the result to HTTP response DTOs
3. Persistence, JWT, email, and external integrations are outbound adapters.
4. The core must not depend directly on Spring MVC, Spring Data JPA repositories, servlet APIs, or HTTP DTOs.
5. Domain models/policies must not depend on infrastructure concerns.
6. Request/response DTOs must not leak into the domain layer.
7. Spring Data repositories stay inside persistence adapters and must not be injected into controllers.
8. `@Transactional` lives at the application/use-case boundary, not in controllers.

## Preferred Package Shape

```text
backend/src/main/java/backend/
  <feature>/
    domain/
      model/
      service/          # pure domain policies
    application/
      port/
        in/
          command/      # write commands
          query/        # read use-case ports
        out/            # driven ports
      service/          # use-case orchestration
    adapter/
      in/
        web/
          dto/
          mapper/
      out/
        persistence/
          entity/
          repository/
          mapper/
        mail/
        security/
```

## Dependency Rule

Allowed:

```text
adapter/in -> application -> domain
application -> domain
adapter/out -> domain / application port contracts
```

Not allowed:

- `controller -> repository`
- `controller -> entity`
- `domain -> JPA entity`
- `domain -> Spring MVC / Spring Data`
- `application -> HTTP request/response DTO`

## Persistence Guidance

- JPA entities are persistence models, not domain models
- Map explicitly between entities and domain models
- Do not return JPA entities from controllers
- Prefer English `snake_case` for schema objects

## Database Guidance

- Document schema under `database/`
- Keep migrations as the human-readable schema history even when local/dev uses `ddl-auto=update`
- Do not treat JPA entities alone as the only schema documentation

## Testing Strategy

Prefer:

1. domain/application unit tests without Spring
2. focused adapter tests when needed
3. `@SpringBootTest` only for cross-layer wiring

## Migration Strategy

Improve boundaries incrementally:

1. keep existing endpoints stable
2. extract domain policies for business rules
3. keep ports for persistence/external deps
4. avoid broad package rewrites unless explicitly requested

## Commands

```powershell
cd backend
mvn test
mvn -DskipTests compile
```
