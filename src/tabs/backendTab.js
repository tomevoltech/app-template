/* ──────────────────────────────────────────────────────
   backend.md – schema + markdown generator
   ────────────────────────────────────────────────────── */

export const backendTab = {
  schema: {
    contentMarkers: ['## Backend Specification', '## Microservices Overview', '## Containerization', '## Observability'],
    advancedFields: [
      'orm', 'caching', 'messageQueue', 'auth', 'apiStyle', 'testing',
      'authServiceTech', 'paymentProviders', 'notificationProviders', 'searchTech', 'analyticsTech', 'workerTech',
      'eventSchemaNote',
      'dbPort', 'dbName', 'dbUser',
      'connectionPooling',
      'tracing', 'monitoring', 'errorTracking',
      'encryption',
      'buildArtifact',
      'kubernetes',
      'cmdMigrations', 'cmdSeed', 'cmdTest', 'cmdLint', 'cmdFormat',
    ],
    sections: [
      {
        title: 'Project Metadata',
        helpText: 'Basic project identification and ownership details.',
        fields: [
          { id: 'module', label: 'Module', type: 'text', default: 'backend', helpText: 'Logical module name for this backend service.' },
          { id: 'primaryContact', label: 'Primary Contact', type: 'text', placeholder: 'name, email, role', helpText: 'Main point of contact. Format: name, email, role.' },
        ],
      },
      {
        title: 'Tech Stack',
        helpText: 'Core backend technologies, frameworks, and libraries.',
        fields: [
          { id: 'language', label: 'Language', type: 'select', options: ['Python 3.11', 'Node 18', 'Go 1.20'], helpText: 'Primary programming language for backend services.' },
          { id: 'framework', label: 'Framework', type: 'select', options: ['FastAPI', 'Django', 'Express', 'NestJS'], helpText: 'Web framework used to build the API layer.' },
          { id: 'database', label: 'Database', type: 'select', options: ['Postgres 15', 'MySQL 8', 'MongoDB 6'], helpText: 'Primary data store for persistent application data.' },
          { id: 'orm', label: 'ORM', type: 'select', options: ['SQLAlchemy', 'Django ORM', 'Prisma', 'Mongoose'], helpText: 'Object-relational mapper for database interactions.' },
          { id: 'caching', label: 'Caching', type: 'text', default: 'Redis', helpText: 'In-memory caching layer for frequently accessed data.' },
          { id: 'messageQueue', label: 'Message Queue', type: 'select', options: ['SQS', 'RabbitMQ', 'Pub/Sub'], helpText: 'Message broker for async communication between services.' },
          { id: 'auth', label: 'Auth', type: 'select', options: ['JWT', 'OAuth2', 'OpenID Connect'], helpText: 'Authentication mechanism for securing API endpoints.' },
          { id: 'apiStyle', label: 'API Style', type: 'select', options: ['REST', 'GraphQL', 'gRPC'], helpText: 'API paradigm used for client-server communication.' },
          { id: 'testing', label: 'Testing', type: 'select', options: ['Pytest', 'Jest', 'Supertest'], helpText: 'Primary testing framework for unit and integration tests.' },
        ],
      },
      {
        title: 'Microservices Overview',
        helpText: 'Define which microservices to scaffold and their technologies.',
        description: 'Select which microservices to include in the scaffold.',
        fields: [
          { id: 'microservices', label: 'Microservices to Include', type: 'multiselect', options: ['API Gateway', 'Auth Service', 'User Service', 'Product Service', 'Order and Billing Service', 'Notifications Service', 'Search Service', 'Analytics and Events Service', 'Worker Service'], default: ['API Gateway', 'Auth Service', 'User Service'], helpText: 'Select one or more microservices to include in the project.' },
          { id: 'gatewayTech', label: 'API Gateway Tech', type: 'select', options: ['Kong', 'AWS API Gateway', 'Express Gateway'], helpText: 'Technology for the API gateway routing layer.' },
          { id: 'authServiceTech', label: 'Auth Service Tech', type: 'select', options: ['FastAPI', 'Node + OAuth libraries'], helpText: 'Framework or stack powering the authentication service.' },
          { id: 'paymentProviders', label: 'Payment Providers', type: 'multiselect', options: ['Stripe', 'PayPal', 'Razorpay'], default: ['Stripe'], helpText: 'Third-party payment processors to integrate.' },
          { id: 'notificationProviders', label: 'Notification Providers', type: 'multiselect', options: ['SES', 'SendGrid', 'Twilio', 'FCM/APNs'], default: ['SES'], helpText: 'Providers for email, SMS, and push notifications.' },
          { id: 'searchTech', label: 'Search Tech', type: 'select', options: ['OpenSearch', 'Elasticsearch', 'Algolia'], helpText: 'Full-text search engine for product or content search.' },
          { id: 'analyticsTech', label: 'Analytics Tech', type: 'text', default: 'Kafka; ClickHouse', helpText: 'Event streaming and analytics stack. Use semicolons to separate.' },
          { id: 'workerTech', label: 'Worker Tech', type: 'select', options: ['Celery', 'RQ', 'BullMQ', 'Sidekiq'], helpText: 'Background job processing framework.' },
        ],
      },
      {
        title: 'Service Communication',
        helpText: 'How microservices communicate synchronously and asynchronously.',
        fields: [
          { id: 'syncComm', label: 'Sync Communication', type: 'select', options: ['REST', 'gRPC'], helpText: 'Protocol for synchronous request/response calls.' },
          { id: 'asyncComm', label: 'Async Communication', type: 'select', options: ['Kafka', 'SQS', 'Pub/Sub', 'RabbitMQ'], helpText: 'Broker for asynchronous event-driven messaging.' },
          { id: 'eventSchemaNote', label: 'Event Schema', type: 'text', default: 'versioned; include event_type, timestamp, payload, trace_id', helpText: 'Describe event schema conventions. Use semicolons to separate rules.' },
        ],
      },
      {
        title: 'Folder Structure',
        helpText: 'Project directory layout and scaffolding preferences.',
        fields: [
          { id: 'scaffoldStyle', label: 'Scaffold Style', type: 'select', options: ['opinionated', 'minimal', 'custom'], helpText: 'Choose how much structure to generate in the project scaffold.' },
        ],
      },
      {
        title: 'Environment Variables',
        helpText: 'Configuration values injected at runtime. Never commit real secrets.',
        description: 'Use placeholders; store real secrets in secrets manager.',
        fields: [
          { id: 'appEnv', label: 'APP_ENV', type: 'select', options: ['development', 'staging', 'production'], helpText: 'Target deployment environment for this configuration.' },
          { id: 'appPort', label: 'APP_PORT', type: 'text', default: '8000', helpText: 'Port the application server listens on.' },
          { id: 'dbPort', label: 'DB_PORT', type: 'text', placeholder: '<db-port>', helpText: 'Database connection port. Use a placeholder for secrets.' },
          { id: 'dbName', label: 'DB_NAME', type: 'text', placeholder: '<db-name>', helpText: 'Name of the database to connect to.' },
          { id: 'dbUser', label: 'DB_USER', type: 'text', placeholder: '<db-user>', helpText: 'Database username. Use a placeholder for secrets.' },
        ],
      },
      {
        title: 'Database and Migrations',
        helpText: 'Database migration tooling, seeding, and connection settings.',
        fields: [
          { id: 'migrationTool', label: 'Migration Tool', type: 'select', options: ['Alembic', 'Django Migrations', 'Prisma Migrate'], helpText: 'Tool used to manage database schema migrations.' },
          { id: 'seedData', label: 'Seed Data', type: 'select', options: ['yes', 'no'], helpText: 'Whether to generate seed data for local development.' },
          { id: 'connectionPooling', label: 'Connection Pooling Max', type: 'number', default: '20', placeholder: 'max connections', helpText: 'Maximum number of concurrent database connections in the pool.' },
        ],
      },
      {
        title: 'Observability',
        helpText: 'Logging, tracing, monitoring, and error tracking configuration.',
        fields: [
          { id: 'loggingFormat', label: 'Logging Format', type: 'text', default: 'structured JSON', helpText: 'Log output format, e.g. structured JSON or plaintext.' },
          { id: 'tracing', label: 'Tracing', type: 'text', default: 'OpenTelemetry', helpText: 'Distributed tracing framework for request tracking.' },
          { id: 'monitoring', label: 'Monitoring', type: 'select', options: ['Prometheus', 'Datadog'], helpText: 'Metrics and monitoring platform for dashboards and alerts.' },
          { id: 'errorTracking', label: 'Error Tracking', type: 'text', default: 'Sentry', helpText: 'Service for capturing and alerting on runtime errors.' },
        ],
      },
      {
        title: 'Security',
        helpText: 'Security policies for input handling, encryption, and secrets.',
        fields: [
          { id: 'inputValidation', label: 'Input Validation', type: 'text', default: 'strict schema validation', helpText: 'Strategy for validating user input at the API boundary.' },
          { id: 'encryption', label: 'Encryption', type: 'text', default: 'TLS for all external traffic; at-rest encryption for DB', helpText: 'Encryption policy for data in transit and at rest.' },
        ],
      },
      {
        title: 'DevOps and CI / CD',
        helpText: 'Build pipeline and deployment artifact configuration.',
        fields: [
          { id: 'buildArtifact', label: 'Build Artifact', type: 'text', default: 'docker image', helpText: 'Type of artifact produced by the CI build, e.g. docker image.' },
        ],
      },
      {
        title: 'Containerization',
        helpText: 'Docker and Kubernetes containerization settings.',
        fields: [
          { id: 'dockerfileLoc', label: 'Dockerfile Location', type: 'text', default: '/apps/backend/services/<service>/Dockerfile', helpText: 'Path to the Dockerfile. Use <service> as a placeholder.' },
          { id: 'dockerCompose', label: 'Include docker-compose', type: 'checkbox', default: true, checkboxLabel: 'Include docker-compose.dev.yml', helpText: 'Generate a docker-compose file for local development.' },
          { id: 'kubernetes', label: 'Kubernetes Manifests', type: 'checkbox', default: false, checkboxLabel: 'Include /infra/k8s manifests', helpText: 'Generate Kubernetes deployment and service manifests.' },
        ],
      },
      {
        title: 'Development Commands',
        helpText: 'Shell commands for common development tasks.',
        fields: [
          { id: 'cmdInstall', label: 'Install', type: 'text', default: 'pip install -r requirements.txt', helpText: 'Command to install project dependencies.' },
          { id: 'cmdDevStart', label: 'Dev Start', type: 'text', default: 'uvicorn app.main:app --reload', helpText: 'Command to start the development server with hot reload.' },
          { id: 'cmdMigrations', label: 'Run Migrations', type: 'text', default: 'alembic upgrade head', helpText: 'Command to apply pending database migrations.' },
          { id: 'cmdSeed', label: 'Seed DB', type: 'text', default: 'python scripts/seed.py', helpText: 'Command to populate the database with seed data.' },
          { id: 'cmdTest', label: 'Test', type: 'text', default: 'pytest -q', helpText: 'Command to run the test suite.' },
          { id: 'cmdLint', label: 'Lint', type: 'text', default: 'flake8', helpText: 'Command to run the linter for code quality checks.' },
          { id: 'cmdFormat', label: 'Format', type: 'text', default: 'black', helpText: 'Command to auto-format source code.' },
        ],
      },
    ],
  },

  generateMarkdown(v) {
    const BLANK = '\x00BLANK\x00'
    const or = (val) => (val !== undefined && val !== null && val !== '') ? val : BLANK
    const bool = (val) => val === undefined ? BLANK : (val ? 'true' : 'false')
    const boolText = (val, t, f) => val === undefined ? BLANK : (val ? t : f)
    const arr = (val, sep = '; ') => (!val || !Array.isArray(val) || val.length === 0) ? BLANK : val.join(sep)
    const commentLines = (raw) => raw.split('\n').map(l => l.includes(BLANK) ? `<!-- ${l.replaceAll(BLANK, '')} -->` : l).join('\n')
    const services = v.microservices || []

    /* Build microservices sections */
    const svcSections = []

    if (services.includes('API Gateway')) {
      svcSections.push(`### API Gateway
- **Purpose:** single entry point; routing; auth; rate limiting; request aggregation
- **Tech:** ${or(v.gatewayTech)}
- **Endpoints:** proxy to microservices; health; metrics
- **Auth Integration:** JWT validation; OIDC introspection
- **Rate Limiting:** per-user and per-IP`)
    }

    if (services.includes('Auth Service')) {
      svcSections.push(`### Auth Service
- **Purpose:** user authentication, registration, password reset, MFA
- **Tech:** ${or(v.authServiceTech)}
- **Data Model:** Users; Sessions; MFA devices; Password reset tokens
- **Endpoints:** \`/auth/login\`; \`/auth/register\`; \`/auth/refresh\`; \`/auth/logout\`
- **Secrets:** JWT_SECRET TODO; OAuth client secrets TODO
- **Scaling:** stateless; token revocation via blacklist in Redis`)
    }

    if (services.includes('User Service')) {
      svcSections.push(`### User Service
- **Purpose:** user profile, preferences, roles
- **Data Model:** UserProfile; Preferences; Roles
- **Endpoints:** \`/users/{id}\`; \`/users/{id}/preferences\`
- **Events:** emits \`user.updated\` on profile change`)
    }

    if (services.includes('Product Service')) {
      svcSections.push(`### Product Service
- **Purpose:** product catalog, categories, pricing
- **Data Model:** Product; Category; PriceHistory
- **Endpoints:** \`/products\`; \`/products/{id}\`
- **Search Integration:** publish product data to Search Service`)
    }

    if (services.includes('Order and Billing Service')) {
      svcSections.push(`### Order and Billing Service
- **Purpose:** order lifecycle, payments, invoices
- **Data Model:** Order; LineItem; Payment; Invoice
- **Payment Providers:** ${arr(v.paymentProviders, ' | ')}
- **Endpoints:** \`/orders\`; \`/orders/{id}/pay\`
- **Compliance:** PCI scope minimization; tokenized payments`)
    }

    if (services.includes('Notifications Service')) {
      svcSections.push(`### Notifications Service
- **Purpose:** email, SMS, push notifications
- **Providers:** ${arr(v.notificationProviders)}
- **Endpoints:** internal queue consumer; \`/notifications/send\` (internal)
- **Templates:** store templates in DB or S3`)
    }

    if (services.includes('Search Service')) {
      svcSections.push(`### Search Service
- **Purpose:** full-text search and faceting
- **Tech:** ${or(v.searchTech)}
- **Indexing:** real-time via events or periodic sync
- **Endpoints:** \`/search\``)
    }

    if (services.includes('Analytics and Events Service')) {
      svcSections.push(`### Analytics and Events Service
- **Purpose:** event ingestion, metrics, analytics pipeline
- **Tech:** ${or(v.analyticsTech)}
- **Events:** standardized event schema; retention policy`)
    }

    if (services.includes('Worker Service')) {
      svcSections.push(`### Worker Service
- **Purpose:** background jobs, batch processing, scheduled tasks
- **Tech:** ${or(v.workerTech)}
- **Examples:** email sending, report generation, data sync`)
    }

    const raw = `# Backend Specification Template

## Project Metadata
- **Module:** ${or(v.module)}
- **Primary Contact:** ${or(v.primaryContact)}

## Tech Stack
- **Language:** ${or(v.language)}
- **Framework:** ${or(v.framework)}
- **Database:** ${or(v.database)}
- **ORM:** ${or(v.orm)}
- **Caching:** ${or(v.caching)}
- **Message Queue:** ${or(v.messageQueue)}
- **Auth:** ${or(v.auth)}
- **API Style:** ${or(v.apiStyle)}
- **Testing:** ${or(v.testing)}

## Microservices Overview

${svcSections.join('\n\n')}

## Service Communication
- **Sync:** ${or(v.syncComm)} for request/response
- **Async:** ${or(v.asyncComm)} for events
- **Event Schema:** ${or(v.eventSchemaNote)}

## Folder Structure Preference
- **Scaffold Style:** ${or(v.scaffoldStyle)}
- **Suggested Structure Example**
  - \`/apps/backend/services/gateway\`
  - \`/apps/backend/services/auth\`
  - \`/apps/backend/services/users\`
  - \`/apps/backend/services/products\`
  - \`/apps/backend/services/orders\`
  - \`/apps/backend/services/notifications\`
  - \`/apps/backend/services/search\`
  - \`/apps/backend/services/workers\`
  - \`/apps/backend/libs\` (shared code)
  - \`/apps/backend/tests\`

## Environment Variables for .env
- **APP_ENV:** ${or(v.appEnv)}
- **APP_PORT:** ${or(v.appPort)}
- **DB_PORT:** ${or(v.dbPort)}
- **DB_NAME:** ${or(v.dbName)}
- **DB_USER:** ${or(v.dbUser)}
- **DB_PASSWORD:** TODO
- **JWT_SECRET:** TODO
- **SENTRY_DSN:** TODO

## Database and Migrations
- **Migration Tool:** ${or(v.migrationTool)}
- **Seed Data:** ${or(v.seedData)}
- **Connection Pooling:** enabled; max connections ${or(v.connectionPooling)}

## Observability
- **Logging Format:** ${or(v.loggingFormat)}
- **Tracing:** ${or(v.tracing)}
- **Monitoring:** ${or(v.monitoring)}
- **Error Tracking:** ${or(v.errorTracking)}

## Security
- **Secrets Management:** reference secrets manager; never commit secrets
- **Input Validation:** ${or(v.inputValidation)}
- **Encryption:** ${or(v.encryption)}

## DevOps and CI CD
- **Build Artifact:** ${or(v.buildArtifact)}

## Containerization
- **Dockerfile Location:** \`${or(v.dockerfileLoc)}\`
- **docker-compose:** ${boolText(v.dockerCompose, 'include \`docker-compose.dev.yml\`', 'not included')}
- **Kubernetes Manifests:** ${boolText(v.kubernetes, 'include \`/infra/k8s\`', 'not included')}

## Development Commands
- **Install:** \`${or(v.cmdInstall)}\`
- **Dev Start:** \`${or(v.cmdDevStart)}\`
- **Run Migrations:** \`${or(v.cmdMigrations)}\`
- **Seed DB:** \`${or(v.cmdSeed)}\`
- **Test:** \`${or(v.cmdTest)}\`
- **Lint:** \`${or(v.cmdLint)}\`
- **Format:** \`${or(v.cmdFormat)}\`

## Deliverables
- **Service Contracts:** OpenAPI / gRPC proto files for each service
- **Event Catalog:** list of events and payload schemas
- **README:** setup; migrations; seeding; environment variables
- **Health Checks:** \`/health\` endpoint for each service

## Agent Instructions for Copilot
- **Persona:** backend engineer and infra-aware developer
- **Primary Commands Allowed:** \`pytest -q\`; \`alembic upgrade head\`; \`docker build\`
- **Boundaries:** never commit secrets; do not push to main without PR; do not modify protected files
`
    return commentLines(raw)
  },
}
