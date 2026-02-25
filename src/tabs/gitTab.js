/* ──────────────────────────────────────────────────────
   git.md – schema + markdown generator
   ────────────────────────────────────────────────────── */

export const gitTab = {
  schema: {
    contentMarkers: ['## Repository Mapping', '## Branching and Workflow', '## Pull Request and Review Rules', '## CODEOWNERS'],
    advancedFields: [
      'infraRepo', 'designRepo', 'sharedRepo',
      'storyRequiredFields', 'labelConvention', 'aiReadTrigger',
      'backlogRepo', 'backlogPath', 'jiraProjectKey', 'jiraBoard', 'jiraQuery', 'notionEndpoint',
      'developBranch', 'aiBranchPattern', 'hotfixPattern', 'releasePattern', 'prTarget', 'prTitleConvention',
      'prTemplatePath', 'reviewers', 'prLabels',
      'issueTemplatePath', 'aiLabels',
      'agentIdentity', 'auditLogging', 'commitSigning',
      'protectedFiles',
      'ciWorkflow', 'autoMerge',
      'codeownersPath', 'codeownersEntries', 'aiPrReviewers',
      'changelogGeneration', 'releaseAutomation',
      'thirdParty',
    ],
    sections: [
      {
        title: 'Repository Mapping',
        helpText: 'Define repository structure, provider, and organization details.',
        fields: [
          { id: 'projectName', label: 'Project Name', type: 'text', placeholder: 'your-project-name', helpText: 'The name of your project, used for identification across configs.' },
          { id: 'repoType', label: 'Monorepo or Multi-repo', type: 'select', options: ['monorepo', 'multi-repo'], helpText: 'Whether all code lives in one repo or is split across multiple repositories.' },
          { id: 'gitProvider', label: 'Primary Git Provider', type: 'select', options: ['GitHub', 'GitLab', 'Bitbucket'], helpText: 'The platform hosting your Git repositories.' },
          { id: 'orgOwner', label: 'Organization / Owner', type: 'text', placeholder: 'github-org-or-user', helpText: 'The GitHub/GitLab organization or user that owns the repositories.' },
          { id: 'license', label: 'License', type: 'select', options: ['MIT', 'Apache-2.0', 'Proprietary'], helpText: 'The open-source or proprietary license applied to the project.' },
        ],
      },
      {
        title: 'Repositories and Paths',
        helpText: 'Specify the repositories for each part of your project.',
        fields: [
          { id: 'frontendRepo', label: 'Frontend Repository', type: 'text', placeholder: 'org/frontend-repo', helpText: 'Repository containing frontend application code. Format: org/repo-name.' },
          { id: 'backendRepo', label: 'Backend Repository', type: 'text', placeholder: 'org/backend-repo', helpText: 'Repository containing backend/API code. Format: org/repo-name.' },
          { id: 'infraRepo', label: 'Infra Repository', type: 'text', placeholder: 'org/infra-repo (optional)', helpText: 'Optional repo for infrastructure-as-code (Terraform, etc.). Format: org/repo-name.' },
          { id: 'designRepo', label: 'Design / Figma Artifacts Repo', type: 'text', placeholder: 'org/design-repo (optional)', helpText: 'Optional repo for design tokens or Figma artifact exports. Format: org/repo-name.' },
          { id: 'sharedRepo', label: 'Shared Packages / UI Library Repo', type: 'text', placeholder: 'org/ui-repo (optional)', helpText: 'Optional repo for shared packages or UI component libraries. Format: org/repo-name.' },
        ],
      },
      {
        title: 'User Stories Source',
        helpText: 'Configure where the AI agent reads user stories and requirements from.',
        fields: [
          { id: 'storiesRepo', label: 'Primary User Stories Repo', type: 'text', placeholder: 'org/user-stories-repo', helpText: 'The primary repository containing user stories. Format: org/repo-name.' },
          { id: 'storiesBranch', label: 'Branch to Read From', type: 'select', options: ['main', 'develop'], default: 'main', helpText: 'The branch the AI agent should read stories from.' },
          { id: 'storiesPath', label: 'Stories Path / Folder', type: 'text', default: '/stories', helpText: 'Folder path within the repo where story files are located.' },
          { id: 'storyFormat', label: 'Story Format', type: 'select', options: ['Markdown (.md)', 'YAML (.yml)', 'JSON (.json)', 'Jira export'], helpText: 'The file format used for user story definitions.' },
          { id: 'storyRequiredFields', label: 'Required Fields in Story', type: 'text', default: 'id, title, description, acceptance_criteria, priority, estimate, design_link', helpText: 'Comma-separated list of fields each story must contain.' },
          { id: 'labelConvention', label: 'Labeling Convention for Ready Stories', type: 'select', options: ['ready/ai', 'ready/dev'], helpText: 'The label applied to stories that are ready for AI processing.' },
          { id: 'aiReadTrigger', label: 'AI Read Trigger', type: 'select', options: ['new PR to ai-scan branch', 'label ready/ai applied', 'scheduled scan (daily)'], helpText: 'The event that triggers the AI agent to scan for new stories.' },
        ],
      },
      {
        title: 'Secondary Story Sources (Optional)',
        helpText: 'Optional integrations for additional story sources like Jira or Notion.',
        fields: [
          { id: 'backlogRepo', label: 'Product Backlog Repo', type: 'text', placeholder: 'org/product-backlog', helpText: 'Repository for the product backlog, if separate from primary stories.' },
          { id: 'backlogPath', label: 'Backlog Path', type: 'text', default: '/backlog', helpText: 'Folder path within the backlog repo where items are stored.' },
          { id: 'jiraProjectKey', label: 'Jira Project Key', type: 'text', placeholder: 'PROJ', helpText: 'The Jira project key used to query issues. Format: PROJ.' },
          { id: 'jiraBoard', label: 'Jira Board Name', type: 'text', placeholder: 'board-name', helpText: 'Name of the Jira board to pull stories from.' },
          { id: 'jiraQuery', label: 'Jira Filter Query', type: 'text', placeholder: 'status = "Ready for Dev" AND labels = ai', helpText: 'JQL filter query to select relevant Jira issues for the AI agent.' },
          { id: 'notionEndpoint', label: 'Notion / Confluence API Endpoint', type: 'text', placeholder: 'https://...', helpText: 'API endpoint URL for Notion or Confluence integration.' },
        ],
      },
      {
        title: 'Branching and Workflow',
        helpText: 'Define branch naming conventions and Git workflow rules.',
        fields: [
          { id: 'mainBranch', label: 'Main Branch', type: 'text', default: 'main', helpText: 'The primary protected branch (e.g., main or master).' },
          { id: 'developBranch', label: 'Development Branch', type: 'text', placeholder: 'develop (optional)', helpText: 'Optional integration branch for feature merges before release.' },
          { id: 'featureBranchPattern', label: 'Feature Branch Pattern', type: 'text', default: 'feature/<story-id>-<short-title>', helpText: 'Naming pattern for human-created feature branches.' },
          { id: 'aiBranchPattern', label: 'AI Feature Branch Pattern', type: 'text', default: 'ai/<story-id>-<short-title>', helpText: 'Naming pattern for AI-created feature branches.' },
          { id: 'hotfixPattern', label: 'Hotfix Branch Pattern', type: 'text', default: 'hotfix/<issue-id>-<short-desc>', helpText: 'Naming pattern for urgent hotfix branches.' },
          { id: 'releasePattern', label: 'Release Branch Pattern', type: 'text', default: 'release/vX.Y.Z', helpText: 'Naming pattern for release branches. Use vX.Y.Z as version placeholder.' },
          { id: 'prTarget', label: 'PR Target Branch', type: 'text', default: 'develop', helpText: 'The default branch that pull requests should target.' },
          { id: 'prTitleConvention', label: 'PR Title Convention', type: 'text', default: '<type>(<scope>): <short description> — <story-id>', helpText: 'Format for PR titles. Use placeholders like <type>, <scope>, <story-id>.' },
          { id: 'commitStyle', label: 'Commit Message Style', type: 'select', options: ['Conventional Commits', 'Angular', 'Custom'], helpText: 'The commit message convention the project follows.' },
        ],
      },
      {
        title: 'Pull Request and Review Rules',
        helpText: 'Set PR requirements, review policies, and merge strategies.',
        fields: [
          { id: 'prTemplatePath', label: 'PR Template Path', type: 'text', default: '.github/PULL_REQUEST_TEMPLATE.md', helpText: 'Path to the PR template file relative to the repo root.' },
          { id: 'requiredChecks', label: 'Required Checks Before Merge', type: 'multiselect', options: ['unit tests', 'lint', 'security scan', 'code coverage threshold'], default: ['unit tests', 'lint', 'security scan', 'code coverage threshold'], helpText: 'CI checks that must pass before a PR can be merged.' },
          { id: 'reviewers', label: 'Reviewers Setup', type: 'text', default: 'auto-assign via CODEOWNERS; minimum 1 reviewer for AI PRs', helpText: 'Rules for assigning reviewers to pull requests.' },
          { id: 'prLabels', label: 'PR Labels', type: 'multiselect', options: ['ai-generated', 'needs-human-review', 'security-sensitive', 'infra-change'], default: ['ai-generated', 'needs-human-review'], helpText: 'Labels automatically applied to AI-generated pull requests.' },
          { id: 'mergeStrategy', label: 'Merge Strategy', type: 'select', options: ['squash and merge', 'rebase and merge'], helpText: 'How PRs are merged into the target branch.' },
        ],
      },
      {
        title: 'Issue and Story Conventions',
        helpText: 'Define issue templates, story ID formats, and AI signaling labels.',
        fields: [
          { id: 'issueTemplatePath', label: 'Issue Template Path', type: 'text', default: '.github/ISSUE_TEMPLATE/feature_request.md', helpText: 'Path to the issue template file relative to the repo root.' },
          { id: 'storyIdFormat', label: 'Story ID Format', type: 'select', options: ['STORY-123', 'US-123'], default: 'STORY-123', helpText: 'The format used for story identifiers (e.g., STORY-123 or US-123).' },
          { id: 'aiLabels', label: 'Labels to Signal AI', type: 'text', default: 'ready/ai; ai-skip (do not process)', helpText: 'Labels that signal whether AI should or should not process an issue.' },
        ],
      },
      {
        title: 'AI Agent Access and Security',
        helpText: 'Configure the AI agent identity, token scope, and security settings.',
        fields: [
          { id: 'tokenScope', label: 'Agent Git Token Scope', type: 'text', default: 'repo:status; repo_deployment; public_repo; read:org', helpText: 'Git API token permissions granted to the AI agent.' },
          { id: 'tokenStorage', label: 'Token Storage', type: 'select', options: ['GitHub Secrets', 'Vault', 'AWS Secrets Manager'], helpText: 'Where the agent token is securely stored. Never commit tokens to repo.' },
          { id: 'agentIdentity', label: 'Agent / Bot Identity', type: 'text', placeholder: 'org-ai-bot', helpText: 'The bot username or identity the AI agent uses for Git operations.' },
          { id: 'auditLogging', label: 'Audit Logging', type: 'checkbox', default: true, checkboxLabel: 'Enable audit logs for bot actions', helpText: 'Whether to log all AI agent actions for auditing and traceability.' },
          { id: 'commitSigning', label: 'Commit Signing', type: 'checkbox', default: false, checkboxLabel: 'Require commit signing', helpText: 'Whether commits by the AI agent must be cryptographically signed.' },
        ],
      },
      {
        title: 'Files and Paths',
        helpText: 'Define which files the AI agent can read, modify, or must not touch.',
        fields: [
          { id: 'readablePaths', label: 'Files / Paths AI May Read', type: 'textarea', default: '/stories\n/docs/user-stories\n/contracts/openapi.yaml\n/packages/*\n/infra/* (read-only)', rows: 4, helpText: 'File paths or glob patterns the AI agent is allowed to read. One per line.' },
          { id: 'modifiablePaths', label: 'Files / Paths AI May Modify', type: 'textarea', default: '/apps/frontend/* (feature branch)\n/apps/backend/services/<service>/* (feature branch)\n/tests/*\n/docs/* (feature branch)', rows: 4, helpText: 'File paths or glob patterns the AI agent may modify. One per line.' },
          { id: 'protectedFiles', label: 'Protected Files (do not modify)', type: 'textarea', default: '.github/workflows/production.yml\ninfra/prod.tf\nREADME.md (unless PR requested)', rows: 3, helpText: 'Files the AI agent must never modify. One per line.' },
        ],
      },
      {
        title: 'CI Triggers and Automation',
        helpText: 'Configure when AI scans run and how CI handles AI-generated PRs.',
        fields: [
          { id: 'scanTriggers', label: 'AI Scan Triggers', type: 'multiselect', options: ['on label ready/ai applied', 'scheduled nightly', 'manual dispatch workflow'], default: ['on label ready/ai applied'], helpText: 'Events that trigger the AI agent to scan for new work.' },
          { id: 'ciWorkflow', label: 'CI Workflow for AI PRs', type: 'text', default: 'run lint; unit tests; static analysis; security scans; build artifacts', helpText: 'CI pipeline steps to run on AI-generated pull requests.' },
          { id: 'autoMerge', label: 'Auto-merge AI PRs', type: 'checkbox', default: false, checkboxLabel: 'Do not auto-merge (require human approval)', helpText: 'Whether AI PRs can be merged automatically without human approval.' },
        ],
      },
      {
        title: 'CODEOWNERS',
        helpText: 'Define code ownership rules and reviewer assignments for AI PRs.',
        fields: [
          { id: 'codeownersPath', label: 'CODEOWNERS Path', type: 'text', default: '.github/CODEOWNERS', helpText: 'Path to the CODEOWNERS file relative to the repo root.' },
          { id: 'codeownersEntries', label: 'CODEOWNERS Entries', type: 'textarea', default: '/apps/frontend/ @frontend-team\n/apps/backend/services/auth/ @backend-auth-team', rows: 4, helpText: 'CODEOWNERS rules mapping paths to responsible teams. One entry per line.' },
          { id: 'aiPrReviewers', label: 'AI PR Reviewer Assignment', type: 'text', default: 'assign @team-lead and @qa-lead for ai-generated PRs', helpText: 'Who should be assigned to review AI-generated pull requests.' },
        ],
      },
      {
        title: 'Release and Tagging',
        helpText: 'Configure versioning, changelog generation, and release automation.',
        fields: [
          { id: 'versionScheme', label: 'Versioning Scheme', type: 'select', options: ['Semantic Versioning (vMAJOR.MINOR.PATCH)', 'CalVer', 'Custom'], helpText: 'The versioning strategy used for releases and tags.' },
          { id: 'changelogGeneration', label: 'Auto-generate Changelog', type: 'checkbox', default: true, checkboxLabel: 'Use conventional commits to auto-generate changelog', helpText: 'Whether to auto-generate changelogs from commit messages.' },
          { id: 'releaseAutomation', label: 'Release Automation', type: 'text', default: 'create draft release on tag; require human publish', helpText: 'How releases are created and published (e.g., draft vs. auto-publish).' },
        ],
      },
      {
        title: 'Webhooks and Integrations',
        helpText: 'Configure webhooks and third-party tool integrations.',
        fields: [
          { id: 'webhooks', label: 'Required Webhooks', type: 'multiselect', options: ['CI (GitHub Actions)', 'Slack notifications', 'Jira sync', 'deployment triggers'], default: ['CI (GitHub Actions)', 'Slack notifications'], helpText: 'Webhook integrations triggered by repository events.' },
          { id: 'thirdParty', label: 'Third-party Integrations', type: 'multiselect', options: ['Dependabot', 'Snyk', 'CodeQL'], default: ['Dependabot', 'CodeQL'], helpText: 'Third-party security and dependency tools integrated with the repo.' },
        ],
      },
    ],
  },

  generateMarkdown(v) {
    const BLANK = '\x00BLANK\x00'
    const or = (val) => (val !== undefined && val !== null && val !== '') ? val : BLANK
    const boolText = (val, t, f) => val === undefined ? BLANK : (val ? t : f)
    const arr = (val, sep = '; ') => (!val || !Array.isArray(val) || val.length === 0) ? BLANK : val.join(sep)
    const commentLines = (raw) => raw.split('\n').map(l => l.includes(BLANK) ? `<!-- ${l.replaceAll(BLANK, '')} -->` : l).join('\n')
    const toList = (text, prefix = '- ') => {
      if (!text) return `${prefix}(none specified)`
      const lines = text.split('\n').filter(l => l.trim())
      return lines.length === 0 ? `${prefix}(none specified)` : lines.map((p) => prefix + '`' + p.trim() + '`').join('\n')
    }

    const readablePaths = toList(v.readablePaths)
    const modifiablePaths = toList(v.modifiablePaths)
    const protectedFilesList = toList(v.protectedFiles)
    const codeownersEntries = toList(v.codeownersEntries, '  - ')

    const raw = `# Git and Repository Specification Template

## Repository Mapping
- **Project Name:** ${or(v.projectName)}
- **Monorepo or Multi-repo:** ${or(v.repoType)}
- **Primary Git Provider:** ${or(v.gitProvider)}
- **Organization / Owner:** ${or(v.orgOwner)}
- **License:** ${or(v.license)}

### Repositories and Paths
- **Frontend Repository:** \`${or(v.frontendRepo)}\`
- **Backend Repository:** \`${or(v.backendRepo)}\`
- **Infra Repository:** \`${or(v.infraRepo)}\` (optional)
- **Design / Figma Artifacts Repo:** \`${or(v.designRepo)}\` (optional)
- **Shared Packages / UI Library Repo:** \`${or(v.sharedRepo)}\` (optional)

## Git Project Sources for User Stories and Requirements

- **Primary User Stories Repo:** \`${or(v.storiesRepo)}\`
  - **Branch to read from:** \`${or(v.storiesBranch)}\`
  - **Stories Path / Folder:** \`${or(v.storiesPath)}\`
  - **Story Format:** ${or(v.storyFormat)}
  - **Required Fields in Story:** ${or(v.storyRequiredFields)}
  - **Labeling Convention for Ready Stories:** \`${or(v.labelConvention)}\`
  - **AI Read Trigger:** ${or(v.aiReadTrigger)}

- **Secondary Sources (optional):**
  - **Product Backlog Repo:** \`${or(v.backlogRepo)}\` — path \`${or(v.backlogPath)}\`
  - **Jira Integration:** project key \`${or(v.jiraProjectKey)}\`; board \`${or(v.jiraBoard)}\`; query \`${or(v.jiraQuery)}\`
  - **Notion / Confluence:** \`${or(v.notionEndpoint)}\`

## AI Agent Story-to-Code Mapping Rules
- **Story Identification:** AI must only act on stories with label \`ready/ai\` or in folder \`/ready\`.
- **Acceptance Criteria Mapping:** map each acceptance criterion to one or more test cases.
- **Design Link Usage:** if \`design_link\` points to Figma, use \`figma.md\` mapping rules.
- **Estimate Respect:** do not create features exceeding \`estimate\` without creating a draft PR.
- **Protected Files:** do not modify files listed in protected files section.

## Branching and Workflow
- **Main Branch:** \`${or(v.mainBranch)}\` (protected)
- **Development Branch:** \`${or(v.developBranch)}\` (optional)
- **Feature Branch Pattern:** \`${or(v.featureBranchPattern)}\`
- **AI Feature Branch Pattern:** \`${or(v.aiBranchPattern)}\`
- **Hotfix Branch Pattern:** \`${or(v.hotfixPattern)}\`
- **Release Branch Pattern:** \`${or(v.releasePattern)}\`
- **PR Target:** open PRs against \`${or(v.prTarget)}\`
- **PR Title Convention:** \`${or(v.prTitleConvention)}\`
- **Commit Message Style:** ${or(v.commitStyle)}

## Pull Request and Review Rules
- **PR Template Path:** \`${or(v.prTemplatePath)}\`
- **Required Checks Before Merge:** ${arr(v.requiredChecks)}
- **Reviewers:** ${or(v.reviewers)}
- **PR Labels:** ${arr(v.prLabels)}
- **Merge Strategy:** ${or(v.mergeStrategy)}
- **Protected Branch Rules:** require PR, passing checks, required reviews, no direct pushes

## Issue and Story Conventions
- **Issue Template Path:** \`${or(v.issueTemplatePath)}\`
- **Story ID Format:** \`${or(v.storyIdFormat)}\`
- **Labels to Signal AI:** ${or(v.aiLabels)}
- **Linking:** PRs must reference story ID in description and close the issue with \`Closes STORY-123\` when complete

## AI Agent Access and Security
- **Agent Git Token Scope:** \`${or(v.tokenScope)}\`
- **Token Storage:** ${or(v.tokenStorage)} — **do not store token in repo**
- **Agent Identity:** \`${or(v.agentIdentity)}\`
- **Audit Logging:** ${boolText(v.auditLogging, 'enabled', 'disabled')}
- **Commit Signing:** ${boolText(v.commitSigning, 'required', 'optional')}
- **Rate Limits and Throttling:** configure agent to respect API rate limits and backoff on 429

## Files and Paths the AI Agent May Read
${readablePaths}

## Files and Paths the AI Agent May Modify
${modifiablePaths}

## Protected Files (do not modify)
${protectedFilesList}

## CI Triggers and Automation
- **Trigger AI Scans:** ${arr(v.scanTriggers)}
- **CI Workflow for AI PRs:** ${or(v.ciWorkflow)}
- **Auto-merge Policy:** ${boolText(v.autoMerge, 'enabled', 'do not auto-merge AI PRs; require human approval')}

## CODEOWNERS and Review Assignment
- **CODEOWNERS Path:** \`${or(v.codeownersPath)}\`
- **Example Entries:**
${codeownersEntries}
- **AI PR Reviewer Assignment:** ${or(v.aiPrReviewers)}

## Release and Tagging
- **Versioning Scheme:** ${or(v.versionScheme)}
- **Changelog Generation:** ${boolText(v.changelogGeneration, 'use conventional commits to auto-generate changelog', 'manual')}
- **Release Automation:** ${or(v.releaseAutomation)}

## Webhooks and Integrations
- **Required Webhooks:** ${arr(v.webhooks)}
- **Third-party Integrations:** ${arr(v.thirdParty)}

## AI Agent Operational Rules
- **Read-only by Default:** AI must operate in read-only mode until a feature branch is created.
- **Human-in-the-loop:** always open PR and request human review for production-impacting changes.
- **Secrets Handling:** never write secrets to repo; reference secret names and secret manager paths.
- **PR Description Requirements:** include mapping of story acceptance criteria to implemented code and tests; list manual QA steps.
`
    return commentLines(raw)
  },
}
