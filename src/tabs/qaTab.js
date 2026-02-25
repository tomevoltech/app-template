/* ──────────────────────────────────────────────────────
   qa.md – schema + markdown generator
   ────────────────────────────────────────────────────── */

export const qaTab = {
  schema: {
    contentMarkers: ['## Testing and QA', '## Frontend Testing', '## Backend Testing', '## QA Checklist Before Release'],
    advancedFields: [
      'integrationCoverage', 'e2eCoverage',
      'feComponentLib', 'feAccessibility', 'feVisualRegression', 'fePerformance', 'feTestData', 'feCiReq',
      'beContractTests', 'beE2e', 'beLoadTesting', 'beSecurityTests', 'beTestData',
      'serviceIsolation', 'consumerContracts', 'eventValidation', 'chaosTesting',
      'envStaging', 'envProduction',
      'ciArtifacts', 'ciNotifications',
      'coverageReports', 'testResults', 'visualDiffs',
      'qaA11y', 'qaPerf', 'qaSecurity', 'qaRelease',
      'toolsReporting',
    ],
    sections: [
      {
        title: 'QA Summary',
        helpText: 'Overview of QA scope, contacts, and coverage goals.',
        fields: [
          { id: 'scope', label: 'Scope', type: 'text', default: 'frontend and backend testing and QA', helpText: 'General scope of QA efforts covered by this document.' },
          { id: 'primaryContact', label: 'Primary Contact', type: 'text', placeholder: 'QA lead name, email', helpText: 'Name and email of the QA lead or primary contact.' },
          { id: 'unitCoverage', label: 'Unit Coverage Target (%)', type: 'number', default: '80', min: 0, max: 100, helpText: 'Minimum unit test coverage percentage target (0–100).' },
          { id: 'integrationCoverage', label: 'Integration Coverage Target (%)', type: 'number', default: '70', min: 0, max: 100, helpText: 'Minimum integration test coverage percentage target (0–100).' },
          { id: 'e2eCoverage', label: 'E2E Coverage Target (%)', type: 'number', default: '60', min: 0, max: 100, helpText: 'Minimum end-to-end test coverage percentage target (0–100).' },
        ],
      },
      {
        title: 'Frontend Testing',
        helpText: 'Testing tools and strategies for frontend components and pages.',
        fields: [
          { id: 'feUnitFramework', label: 'Unit Test Framework', type: 'select', options: ['Jest', 'Vitest'], helpText: 'JavaScript testing framework for frontend unit tests.' },
          { id: 'feComponentLib', label: 'Component Test Library', type: 'select', options: ['React Testing Library', 'Vue Test Utils'], helpText: 'Library used to render and test UI components in isolation.' },
          { id: 'feE2eFramework', label: 'E2E Framework', type: 'select', options: ['Cypress', 'Playwright'], helpText: 'Framework for running end-to-end browser tests.' },
          { id: 'feAccessibility', label: 'Accessibility Tests', type: 'text', default: 'axe-core; pa11y', helpText: 'Tools for automated accessibility testing. Semicolon-separated list.' },
          { id: 'feVisualRegression', label: 'Visual Regression', type: 'select', options: ['Chromatic', 'Percy', 'Playwright snapshot'], helpText: 'Tool for detecting unintended visual changes via screenshots.' },
          { id: 'fePerformance', label: 'Performance Tests', type: 'text', default: 'Lighthouse CI for key pages', helpText: 'Tools or services for frontend performance testing.' },
          { id: 'feTestData', label: 'Test Data Strategy', type: 'select', options: ['fixtures', 'mock server', 'MSW'], helpText: 'Strategy for providing test data to frontend tests.' },
          { id: 'feCiReq', label: 'CI Requirements', type: 'text', default: 'run unit and e2e on PR; block merge on failing tests', wide: true, helpText: 'CI rules for running frontend tests and blocking merges on failure.' },
        ],
      },
      {
        title: 'Backend Testing',
        helpText: 'Testing tools and strategies for backend services and APIs.',
        fields: [
          { id: 'beUnitTests', label: 'Unit Tests', type: 'select', options: ['Pytest', 'Jest'], helpText: 'Framework used for backend unit tests.' },
          { id: 'beIntegration', label: 'Integration Tests', type: 'text', default: 'run against ephemeral test DB (Docker) or test schema', helpText: 'How integration tests are run, e.g. against a test DB.' },
          { id: 'beContractTests', label: 'Contract Tests', type: 'select', options: ['Pact', 'OpenAPI contract validation'], helpText: 'Tool for verifying API contracts between services.' },
          { id: 'beE2e', label: 'E2E Tests', type: 'text', default: 'run full-stack flows using staging environment', helpText: 'Strategy for running full-stack end-to-end backend tests.' },
          { id: 'beLoadTesting', label: 'Load Testing', type: 'select', options: ['k6', 'Locust'], helpText: 'Tool for simulating load and stress on backend services.' },
          { id: 'beSecurityTests', label: 'Security Tests', type: 'text', default: 'SAST (static analysis) and DAST (dynamic scanning)', helpText: 'Approach to static and dynamic security testing.' },
          { id: 'beTestData', label: 'Test Data Strategy', type: 'select', options: ['factories', 'fixtures', 'synthetic data'], helpText: 'Strategy for generating or managing backend test data.' },
        ],
      },
      {
        title: 'Microservices QA Considerations',
        helpText: 'QA practices specific to microservices architecture.',
        fields: [
          { id: 'serviceIsolation', label: 'Service Isolation', type: 'checkbox', default: true, checkboxLabel: 'Mock external services for unit tests', helpText: 'Enable mocking of external services during unit tests.' },
          { id: 'consumerContracts', label: 'Consumer Driven Contracts', type: 'checkbox', default: true, checkboxLabel: 'Ensure backward-compatible changes', helpText: 'Enforce backward-compatible API changes across services.' },
          { id: 'eventValidation', label: 'Event Schema Validation', type: 'checkbox', default: true, checkboxLabel: 'Validate events in integration tests', helpText: 'Validate event schemas during integration testing.' },
          { id: 'chaosTesting', label: 'Chaos Testing', type: 'checkbox', default: false, checkboxLabel: 'Optional for critical services', helpText: 'Enable chaos engineering tests for critical services.' },
        ],
      },
      {
        title: 'Test Environments',
        helpText: 'Configuration for each environment where tests are executed.',
        fields: [
          { id: 'envLocal', label: 'Local', type: 'text', default: 'docker-compose.dev.yml', helpText: 'Local development test environment setup, e.g. Docker Compose file.' },
          { id: 'envCI', label: 'CI', type: 'text', default: 'ephemeral containers; test DB; mocked external services', helpText: 'CI environment config for running tests in ephemeral containers.' },
          { id: 'envStaging', label: 'Staging', type: 'text', default: 'mirrors production infra; run smoke tests and e2e', helpText: 'Staging environment details for smoke and E2E tests.' },
          { id: 'envProduction', label: 'Production', type: 'text', default: 'run synthetic monitoring and health checks', helpText: 'Production monitoring and synthetic test setup.' },
        ],
      },
      {
        title: 'CI Integration',
        helpText: 'How tests are integrated into the CI/CD pipeline.',
        fields: [
          { id: 'runTestsOnPR', label: 'Run Tests On PR', type: 'checkbox', default: true, helpText: 'Automatically run the test suite on every pull request.' },
          { id: 'failPROnFailure', label: 'Fail PR on Test Failure', type: 'checkbox', default: true, helpText: 'Block PR merge when any test fails.' },
          { id: 'ciArtifacts', label: 'Artifacts', type: 'text', default: 'test reports; coverage reports; screenshots for e2e failures', wide: true, helpText: 'Artifacts to store after CI runs, e.g. reports and screenshots.' },
          { id: 'ciNotifications', label: 'Notifications', type: 'text', default: 'Slack; Email on failures', helpText: 'Notification channels for test failures, e.g. Slack or email.' },
        ],
      },
      {
        title: 'Test Reporting',
        helpText: 'Tools and formats for test coverage and results reporting.',
        fields: [
          { id: 'coverageReports', label: 'Coverage Reports', type: 'text', default: 'publish to codecov or coverage badge', helpText: 'Where and how code coverage reports are published.' },
          { id: 'testResults', label: 'Test Results Format', type: 'text', default: 'JUnit XML; HTML reports', helpText: 'Format for test result output, e.g. JUnit XML.' },
          { id: 'visualDiffs', label: 'Visual Diffs', type: 'text', default: 'store snapshots for review', helpText: 'How visual regression snapshots are stored and reviewed.' },
        ],
      },
      {
        title: 'QA Checklist Before Release',
        helpText: 'Pre-release checklist to ensure quality gates are met.',
        fields: [
          { id: 'qaUnitPassing', label: 'Unit tests passing & coverage met', type: 'checkbox', default: true, helpText: 'Confirm all unit tests pass and coverage target is met.' },
          { id: 'qaIntPassing', label: 'Integration tests passing', type: 'checkbox', default: true, helpText: 'Confirm all integration tests pass.' },
          { id: 'qaE2ePassing', label: 'E2E critical flows passing', type: 'checkbox', default: true, helpText: 'Confirm critical E2E flows pass before release.' },
          { id: 'qaA11y', label: 'Accessibility checks passed', type: 'checkbox', default: true, helpText: 'Confirm accessibility checks pass for key pages.' },
          { id: 'qaPerf', label: 'Performance baseline within targets', type: 'checkbox', default: true, helpText: 'Confirm performance metrics are within acceptable thresholds.' },
          { id: 'qaSecurity', label: 'Security scans – no critical vulns', type: 'checkbox', default: true, helpText: 'Confirm no critical vulnerabilities found in security scans.' },
          { id: 'qaRelease', label: 'Release notes & rollback plan ready', type: 'checkbox', default: true, helpText: 'Confirm release notes and rollback plan are prepared.' },
        ],
      },
      {
        title: 'Tools and Libraries',
        helpText: 'Recommended testing tools and libraries for the project.',
        fields: [
          { id: 'toolsFrontend', label: 'Frontend Tools', type: 'multiselect', options: ['Jest', 'Vitest', 'React Testing Library', 'Cypress', 'Playwright', 'axe-core', 'Storybook'], default: ['Jest', 'React Testing Library', 'Cypress', 'axe-core', 'Storybook'], helpText: 'Select the frontend testing tools used in this project.' },
          { id: 'toolsBackend', label: 'Backend Tools', type: 'multiselect', options: ['Pytest', 'Postgres testcontainers', 'Pact', 'k6', 'Jest', 'Supertest', 'Locust'], default: ['Pytest', 'Postgres testcontainers', 'Pact', 'k6'], helpText: 'Select the backend testing tools used in this project.' },
          { id: 'toolsReporting', label: 'Reporting Tools', type: 'multiselect', options: ['Codecov', 'Allure', 'TestRail'], default: ['Codecov', 'Allure'], helpText: 'Select the test reporting tools used in this project.' },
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
    const check = (val) => val === undefined ? BLANK : (val ? '✅' : '⬜')
    const commentLines = (raw) => raw.split('\n').map(l => l.includes(BLANK) ? `<!-- ${l.replaceAll(BLANK, '')} -->` : l).join('\n')

    const raw = `# Testing and QA Specification Template

## QA Summary
- **Scope:** ${or(v.scope)}
- **Primary Contact:** ${or(v.primaryContact)}
- **Coverage Targets:** unit ${or(v.unitCoverage)}% | integration ${or(v.integrationCoverage)}% | e2e ${or(v.e2eCoverage)}%

## Frontend Testing
- **Unit Test Framework:** ${or(v.feUnitFramework)}
- **Component Test Library:** ${or(v.feComponentLib)}
- **E2E Framework:** ${or(v.feE2eFramework)}
- **Accessibility Tests:** ${or(v.feAccessibility)}
- **Visual Regression:** ${or(v.feVisualRegression)}
- **Performance Tests:** ${or(v.fePerformance)}
- **Test Data Strategy:** ${or(v.feTestData)}
- **CI Requirements:** ${or(v.feCiReq)}

## Backend Testing
- **Unit Tests:** ${or(v.beUnitTests)}
- **Integration Tests:** ${or(v.beIntegration)}
- **Contract Tests:** ${or(v.beContractTests)}
- **E2E Tests:** ${or(v.beE2e)}
- **Load Testing:** ${or(v.beLoadTesting)}
- **Security Tests:** ${or(v.beSecurityTests)}
- **Test Data Strategy:** ${or(v.beTestData)}

## Microservices QA Considerations
- **Service Isolation:** ${boolText(v.serviceIsolation, 'mock external services for unit tests', 'not configured')}
- **Consumer Driven Contracts:** ${boolText(v.consumerContracts, 'ensure backward-compatible changes', 'not configured')}
- **Event Schema Validation:** ${boolText(v.eventValidation, 'validate events in integration tests', 'not configured')}
- **Chaos Testing:** ${boolText(v.chaosTesting, 'optional for critical services', 'not enabled')}

## Test Environments
- **Local:** ${or(v.envLocal)}
- **CI:** ${or(v.envCI)}
- **Staging:** ${or(v.envStaging)}
- **Production:** ${or(v.envProduction)}

## Test Automation Matrix
| Test Type | Frontend | Backend | Run Frequency |
|---|---|---|---|
| Unit | yes | yes | on PR |
| Integration | partial | yes | nightly or on PR |
| E2E | yes | yes | on PR for critical flows; nightly |
| Load | no | yes | scheduled |
| Security Scan | yes | yes | on PR and nightly |

## CI Integration
- **Run Tests On PR:** ${bool(v.runTestsOnPR)}
- **Fail PR on Test Failure:** ${bool(v.failPROnFailure)}
- **Artifacts:** ${or(v.ciArtifacts)}
- **Notifications:** ${or(v.ciNotifications)}

## Test Reporting
- **Coverage Reports:** ${or(v.coverageReports)}
- **Test Results:** ${or(v.testResults)}
- **Visual Diffs:** ${or(v.visualDiffs)}

## QA Checklist Before Release
- Unit tests passing and coverage target met: ${check(v.qaUnitPassing)}
- Integration tests passing: ${check(v.qaIntPassing)}
- E2E critical flows passing: ${check(v.qaE2ePassing)}
- Accessibility checks passed for key pages: ${check(v.qaA11y)}
- Performance baseline within targets: ${check(v.qaPerf)}
- Security scans show no critical vulnerabilities: ${check(v.qaSecurity)}
- Release notes and rollback plan prepared: ${check(v.qaRelease)}

## Tools and Libraries Suggested
- **Frontend:** ${arr(v.toolsFrontend)}
- **Backend:** ${arr(v.toolsBackend)}
- **Reporting:** ${arr(v.toolsReporting)}

## Agent Instructions for Copilot
- **Persona:** QA engineer and test automation specialist
- **Primary Commands Allowed:** \`npm test\`; \`pytest -q\`; \`cypress run\`
- **Boundaries:** do not run destructive tests against production; do not expose secrets in test logs
`
    return commentLines(raw)
  },
}
