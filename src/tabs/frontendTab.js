/* ──────────────────────────────────────────────────────
   frontend.md – schema + markdown generator
   ────────────────────────────────────────────────────── */

export const frontendTab = {
  schema: {
    contentMarkers: ['## Frontend Specification', '## Target Platform', '## Design Integration', '## Project Scaffolding'],
    advancedFields: [
      'deviceResponsive', 'minBrowsers', 'mobileTargets',
      'stateManagement', 'routing', 'forms', 'apiClient', 'i18n', 'accessibility',
      'tokenSource', 'uiPackageLocation',
      'monorepoSupport',
      'envCdnUrl', 'envSentryDsn', 'envFeatureFlags',
      'exampleComponents', 'includeStorybook', 'includeDesignSystem', 'deviceMockups',
      'cmdPreview', 'cmdTest', 'cmdE2e', 'cmdLint', 'cmdFormat',
      'artifact',
      'xssProtection',
    ],
    sections: [
      {
        title: 'Project Metadata',
        helpText: 'Basic identifiers and ownership info for this frontend module.',
        fields: [
          { id: 'module', label: 'Module', type: 'text', default: 'frontend', helpText: 'A short identifier for this module, e.g. "frontend" or "dashboard".' },
          { id: 'primaryContact', label: 'Primary Contact', type: 'text', placeholder: 'name, email, role', helpText: 'Person responsible for this module. Format: name, email, role.' },
        ],
      },
      {
        title: 'Target Platform',
        helpText: 'Define the deployment target, supported devices, and browser requirements.',
        fields: [
          { id: 'appType', label: 'App Type', type: 'select', options: ['web', 'mobile'], helpText: 'Whether this project targets a web browser or a mobile device.' },
          { id: 'formFactor', label: 'Primary Form Factor', type: 'select', options: ['responsive', 'fixed-width'], helpText: 'Choose responsive for multi-device layouts or fixed-width for a set viewport.' },
          { id: 'deviceResponsive', label: 'Device Responsiveness', type: 'checkbox', default: true, checkboxLabel: 'Enable responsive design', helpText: 'Enable to ensure the UI adapts to different screen sizes.' },
          { id: 'minBrowsers', label: 'Minimum Supported Browsers', type: 'text', default: 'Chrome >= 100; Firefox >= 100; Safari >= 15', helpText: 'Semicolon-separated list of minimum browser versions to support.' },
          { id: 'mobileTargets', label: 'Mobile Targets', type: 'text', default: 'iOS 15+; Android 12+', helpText: 'Semicolon-separated list of minimum mobile OS versions to support.' },
        ],
      },
      {
        title: 'Tech Stack',
        helpText: 'Core libraries and frameworks used for frontend development.',
        fields: [
          { id: 'framework', label: 'Framework', type: 'select', options: ['React 18 + TypeScript', 'Vue 3 + TypeScript', 'Svelte'], helpText: 'The primary frontend framework and language for the project.' },
          { id: 'bundler', label: 'Bundler / Dev Tooling', type: 'select', options: ['Vite', 'Webpack', 'Next.js', 'Create React App'], helpText: 'Build tool or meta-framework used for bundling and dev server.' },
          { id: 'styling', label: 'Styling', type: 'select', options: ['Tailwind CSS', 'Styled Components', 'CSS Modules'], helpText: 'CSS approach or library used for component styling.' },
          { id: 'stateManagement', label: 'State Management', type: 'select', options: ['Redux Toolkit', 'Zustand', 'Context API', 'Pinia'], helpText: 'Library for managing global or shared application state.' },
          { id: 'routing', label: 'Routing', type: 'select', options: ['React Router', 'Next.js App Router', 'Vue Router'], helpText: 'Client-side routing library for page navigation.' },
          { id: 'forms', label: 'Forms', type: 'select', options: ['React Hook Form', 'Formik', 'VeeValidate'], helpText: 'Library for form state, validation, and submission handling.' },
          { id: 'apiClient', label: 'API Client', type: 'select', options: ['fetch', 'Axios', 'React Query', 'SWR'], helpText: 'HTTP client or data-fetching library for API communication.' },
          { id: 'i18n', label: 'i18n', type: 'select', options: ['react-i18next', 'vue-i18n', 'none'], helpText: 'Internationalization library for multi-language support, or none.' },
          { id: 'accessibility', label: 'Accessibility', type: 'text', default: 'axe-core integration; a11y lint rules', helpText: 'Accessibility tooling and rules. Semicolon-separated list.' },
        ],
      },
      {
        title: 'Design Integration',
        helpText: 'How design tokens and component libraries connect to your codebase.',
        fields: [
          { id: 'tokenSource', label: 'Design Tokens Source', type: 'text', placeholder: 'figma-tokens-export.json | tokens.scss', helpText: 'File path or URL to exported design tokens (JSON or SCSS).' },
          { id: 'componentLibrary', label: 'Component Library', type: 'select', options: ['Material UI', 'Chakra UI', 'custom'], helpText: 'UI component library to use, or "custom" for a bespoke system.' },
          { id: 'uiPackageLocation', label: 'UI Package Location', type: 'text', default: '/apps/frontend/src/components', helpText: 'Filesystem path where shared UI components live in the repo.' },
        ],
      },
      {
        title: 'Folder Structure',
        helpText: 'Configure the project directory layout and monorepo settings.',
        fields: [
          { id: 'scaffoldStyle', label: 'Scaffold Style', type: 'select', options: ['opinionated', 'minimal', 'custom'], helpText: 'How much default folder structure to generate for the project.' },
          { id: 'monorepoSupport', label: 'Monorepo Support', type: 'checkbox', default: false, checkboxLabel: 'Enable monorepo support', helpText: 'Enable if the frontend lives inside a monorepo workspace.' },
        ],
      },
      {
        title: 'Environment Variables',
        helpText: 'Runtime configuration injected via env vars. Never commit secrets.',
        description: 'Mark secrets as TODO and reference secret manager in CI.',
        fields: [
          { id: 'envAppEnv', label: 'VITE_APP_ENV', type: 'select', options: ['development', 'staging', 'production'], helpText: 'Current deployment environment. Controls feature flags and API URLs.' },
          { id: 'envApiBaseUrl', label: 'VITE_API_BASE_URL', type: 'text', placeholder: 'https://api.example.com', helpText: 'Base URL for all backend API calls. Include protocol.' },
          { id: 'envCdnUrl', label: 'VITE_CDN_URL', type: 'text', placeholder: 'https://cdn.example.com', helpText: 'CDN origin for static assets. Leave blank if not using a CDN.' },
          { id: 'envSentryDsn', label: 'VITE_SENTRY_DSN', type: 'text', default: 'TODO', helpText: 'Sentry DSN for error tracking. Mark TODO until secret is provisioned.' },
          { id: 'envFeatureFlags', label: 'VITE_FEATURE_FLAGS', type: 'text', placeholder: 'json-string or comma-separated', helpText: 'Feature flag values as JSON string or comma-separated keys.' },
        ],
      },
      {
        title: 'Project Scaffolding Preferences',
        helpText: 'Choose which example pages, components, and tooling to scaffold.',
        fields: [
          { id: 'examplePages', label: 'Generate Example Pages', type: 'multiselect', options: ['home', 'auth', 'dashboard', 'settings'], default: ['home', 'auth', 'dashboard', 'settings'], helpText: 'Select starter pages to generate. Deselect any you don\'t need.' },
          { id: 'exampleComponents', label: 'Include Example Components', type: 'multiselect', options: ['header', 'footer', 'auth-form', 'data-table'], default: ['header', 'footer', 'auth-form', 'data-table'], helpText: 'Reusable UI components to include as starter examples.' },
          { id: 'includeStorybook', label: 'Include Storybook', type: 'checkbox', default: true, checkboxLabel: 'Yes', helpText: 'Include Storybook for isolated component development and docs.' },
          { id: 'includeDesignSystem', label: 'Include Design System', type: 'checkbox', default: true, checkboxLabel: 'Yes', helpText: 'Scaffold a design system with tokens, typography, and colors.' },
          { id: 'deviceMockups', label: 'Device Mockups for Testing', type: 'multiselect', options: ['phone', 'tablet', 'desktop'], default: ['phone', 'tablet', 'desktop'], helpText: 'Device viewports to include in responsive testing setup.' },
        ],
      },
      {
        title: 'Development Commands',
        helpText: 'Shell commands for common development workflows.',
        fields: [
          { id: 'cmdInstall', label: 'Install', type: 'select', options: ['npm install', 'pnpm install', 'yarn'], helpText: 'Package manager command to install dependencies.' },
          { id: 'cmdDevStart', label: 'Dev Start', type: 'text', default: 'npm run dev', helpText: 'Command to start the local development server.' },
          { id: 'cmdBuild', label: 'Build', type: 'text', default: 'npm run build', helpText: 'Command to create a production build.' },
          { id: 'cmdPreview', label: 'Preview', type: 'text', default: 'npm run preview', helpText: 'Command to preview the production build locally.' },
          { id: 'cmdTest', label: 'Test', type: 'text', default: 'npm test', helpText: 'Command to run unit and integration tests.' },
          { id: 'cmdE2e', label: 'E2E Test', type: 'text', default: 'npm run e2e', helpText: 'Command to run end-to-end tests (e.g. Cypress, Playwright).' },
          { id: 'cmdLint', label: 'Lint', type: 'text', default: 'npm run lint', helpText: 'Command to run the linter across the codebase.' },
          { id: 'cmdFormat', label: 'Format', type: 'text', default: 'npm run format', helpText: 'Command to auto-format code (e.g. Prettier).' },
        ],
      },
      {
        title: 'CI / CD Requirements',
        helpText: 'Continuous integration and deployment configuration for the frontend.',
        fields: [
          { id: 'buildPreviewDeploy', label: 'Build Preview Deploy', type: 'select', options: ['Vercel', 'Netlify', 'GitHub Pages'], helpText: 'Platform used for preview and production deployments.' },
          { id: 'artifact', label: 'Artifact', type: 'select', options: ['static bundle', 'docker image'], helpText: 'Output format of the build: a static bundle or a Docker image.' },
        ],
      },
      {
        title: 'Security and Best Practices',
        helpText: 'Security headers and protections to enable for the frontend app.',
        fields: [
          { id: 'cspHeaders', label: 'CSP Headers', type: 'checkbox', default: true, checkboxLabel: 'Enable Content Security Policy', helpText: 'Enable Content-Security-Policy headers to mitigate injection attacks.' },
          { id: 'xssProtection', label: 'XSS Protections', type: 'checkbox', default: true, checkboxLabel: 'Sanitize user input; use safe APIs', helpText: 'Sanitize user input and avoid innerHTML to prevent XSS vulnerabilities.' },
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
    const raw = `# Frontend Specification Template

## Project Metadata
- **Module:** ${or(v.module)}
- **Primary Contact:** ${or(v.primaryContact)}

## Target Platform
- **App Type:** ${or(v.appType)}
- **Primary Form Factor:** ${or(v.formFactor)}
- **Device Responsiveness Flag:** ${bool(v.deviceResponsive)}
- **Minimum Supported Browsers:** ${or(v.minBrowsers)}
- **Mobile Targets:** ${or(v.mobileTargets)}

## Tech Stack
- **Framework:** ${or(v.framework)}
- **Bundler / Dev Tooling:** ${or(v.bundler)}
- **Styling:** ${or(v.styling)}
- **State Management:** ${or(v.stateManagement)}
- **Routing:** ${or(v.routing)}
- **Forms:** ${or(v.forms)}
- **API Client:** ${or(v.apiClient)}
- **i18n:** ${or(v.i18n)}
- **Accessibility:** ${or(v.accessibility)}

## Design Integration
- **Design Tokens Source:** ${or(v.tokenSource)}
- **Component Library:** ${or(v.componentLibrary)}
- **UI Package Location:** \`${or(v.uiPackageLocation)}\`

## Folder Structure Preference
- **Scaffold Style:** ${or(v.scaffoldStyle)}
- **Suggested Structure Example**
  - \`/apps/frontend\`
  - \`/apps/frontend/src\`
  - \`/apps/frontend/src/pages\`
  - \`/apps/frontend/src/components\`
  - \`/apps/frontend/src/styles\`
  - \`/apps/frontend/public\`
  - \`/apps/frontend/tests\`
- **Monorepo Support:** ${boolText(v.monorepoSupport, 'yes', 'no')}

## Environment Variables for Frontend
- **VITE_APP_ENV:** ${or(v.envAppEnv)}
- **VITE_API_BASE_URL:** ${or(v.envApiBaseUrl)}
- **VITE_CDN_URL:** ${or(v.envCdnUrl)}
- **VITE_SENTRY_DSN:** ${or(v.envSentryDsn)}
- **VITE_FEATURE_FLAGS:** ${or(v.envFeatureFlags)}

## Project Scaffolding Preferences
- **Generate Example Pages:** ${arr(v.examplePages)}
- **Include Example Components:** ${arr(v.exampleComponents)}
- **Include Storybook:** ${boolText(v.includeStorybook, 'yes', 'no')}
- **Include Design System:** ${boolText(v.includeDesignSystem, 'yes', 'no')}
- **Device Mockups for Responsive Testing:** ${arr(v.deviceMockups)}

## Development Commands
- **Install:** \`${or(v.cmdInstall)}\`
- **Dev Start:** \`${or(v.cmdDevStart)}\`
- **Build:** \`${or(v.cmdBuild)}\`
- **Preview:** \`${or(v.cmdPreview)}\`
- **Test:** \`${or(v.cmdTest)}\`
- **E2E Test:** \`${or(v.cmdE2e)}\`
- **Lint:** \`${or(v.cmdLint)}\`
- **Format:** \`${or(v.cmdFormat)}\`

## CI CD Requirements for Frontend
- **Build Preview Deploy:** ${or(v.buildPreviewDeploy)}
- **Artifact:** ${or(v.artifact)}
- **Secrets Handling:** reference GitHub Secrets; do not store in repo

## Security and Best Practices
- **Never commit secrets to repo:** true
- **CSP Headers:** ${boolText(v.cspHeaders, 'recommended', 'not configured')}
- **XSS Protections:** ${boolText(v.xssProtection, 'sanitize user input; use safe APIs', 'not configured')}

## Deliverables
- **Initial Pages:** ${arr(v.examplePages)}
- **Component Library:** documented with Storybook
- **README:** setup; dev commands; environment variables
- **Design Handoff:** link to Figma and tokens

## Agent Instructions for Copilot
- **Persona:** frontend engineer and UI designer
- **Primary Commands Allowed:** \`npm run dev\`; \`npm test\`; \`npm run build\`
- **Boundaries:** never commit secrets; do not push to main without PR; do not modify protected files
`
    return commentLines(raw)
  },
}
