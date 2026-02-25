/* ──────────────────────────────────────────────────────
   cloud.md – schema + markdown generator
   ────────────────────────────────────────────────────── */

export const cloudTab = {
  schema: {
    contentMarkers: ['## Cloud Summary', '## Provider Specific Inputs', '## Infrastructure as Code', '## Operational Runbook'],
    advancedFields: [
      'iacTool', 'deploymentModel',
      'awsSubnets', 's3Buckets', 'rdsEngine', 'rdsInstanceClass', 'awsSecretsPath', 'ecrRepoName', 'kmsKeyId', 'cloudfrontEnabled',
      'gcpVpcName', 'gcsBuckets', 'cloudSqlEngine', 'gcpServiceAccounts', 'gcpKmsKeyRing',
      'azureVnetName', 'azureStorageAccounts', 'azureDbSku', 'azureKeyVault',
      'redisEndpoint', 'mqNames', 'cdnDomain', 'tlsCertSource', 'containerRegistry', 'k8sClusterName',
      'ddosProtection', 'securityHeaders', 'compliance', 'dataResidency',
      'iacRepoPath', 'stateLocking', 'policyAsCode',
      'runIacPlanOnPR', 'deployStrategy', 'secretsManagement',
      'billingAccountId', 'costCenterTagKey', 'taggingPolicy',
      'oncallRotation', 'rto', 'rpo', 'backupSchedule', 'drRegion', 'runbooksLocation',
      'leastPrivilegeIAM', 'sastDast', 'imageVulnScan',
      'envAwsAccountId', 'envGcpProjectId', 'envAzureSubId', 'envStorageBucket', 'envSecretsPath',
    ],
    sections: [
      {
        title: 'Cloud Summary',
        helpText: 'High-level cloud provider and deployment overview.',
        fields: [
          { id: 'cloudProvider', label: 'Primary Cloud Provider', type: 'select', options: ['AWS', 'GCP', 'Azure', 'Multi-Cloud'], helpText: 'The main cloud platform hosting your infrastructure.' },
          { id: 'primaryRegion', label: 'Primary Region', type: 'text', placeholder: 'us-east-1 | us-central1 | eastus', helpText: 'Default region for deploying resources. Use provider-specific format.' },
          { id: 'iacTool', label: 'IaC Tool', type: 'select', options: ['Terraform', 'CloudFormation', 'CDK', 'Bicep'], helpText: 'Infrastructure as Code tool used to manage cloud resources.' },
          { id: 'deploymentModel', label: 'Deployment Model', type: 'select', options: ['GitOps', 'CI pipeline'], helpText: 'How infrastructure changes are applied — via GitOps or CI pipeline.' },
        ],
      },
      /* ── AWS ────────────────────────────────────── */
      {
        title: 'AWS Specific Inputs',
        helpText: 'AWS-specific resource configuration. Shown when AWS or Multi-Cloud is selected.',
        condition: { field: 'cloudProvider', values: ['AWS', 'Multi-Cloud'] },
        fields: [
          { id: 'awsAccountId', label: 'AWS Account ID', type: 'text', placeholder: 'AWS_ACCOUNT_ID', helpText: 'Your 12-digit AWS account identifier.' },
          { id: 'awsRegion', label: 'AWS Region', type: 'text', default: 'us-east-1', helpText: 'AWS region for resource deployment, e.g. us-east-1.' },
          { id: 'vpcCidr', label: 'VPC CIDR', type: 'text', default: '10.0.0.0/16', helpText: 'CIDR block for the VPC, e.g. 10.0.0.0/16.' },
          { id: 'awsSubnets', label: 'Subnets', type: 'text', placeholder: 'public-subnet-ids; private-subnet-ids', helpText: 'Public and private subnet IDs, separated by semicolons.' },
          { id: 's3Buckets', label: 'S3 Buckets', type: 'text', placeholder: 'assets-bucket; backups-bucket', helpText: 'S3 bucket names used by the project, separated by semicolons.' },
          { id: 'rdsEngine', label: 'RDS Engine & Version', type: 'text', default: 'postgres:15', helpText: 'RDS database engine and version, e.g. postgres:15.' },
          { id: 'rdsInstanceClass', label: 'RDS Instance Class', type: 'text', default: 'db.t3.medium', helpText: 'RDS instance size, e.g. db.t3.medium.' },
          { id: 'awsSecretsPath', label: 'Secrets Manager Path', type: 'text', placeholder: 'aws-secretsmanager-path', helpText: 'Path prefix in AWS Secrets Manager for this project.' },
          { id: 'ecrRepoName', label: 'ECR Repo Name', type: 'text', placeholder: 'ecr-repo', helpText: 'Elastic Container Registry repository name for Docker images.' },
          { id: 'kmsKeyId', label: 'KMS Key ID', type: 'text', placeholder: 'kms-key-id', helpText: 'AWS KMS key ID used for encryption.' },
          { id: 'cloudfrontEnabled', label: 'CloudFront Enabled', type: 'checkbox', default: false, helpText: 'Whether CloudFront CDN is enabled for content delivery.' },
        ],
      },
      /* ── GCP ────────────────────────────────────── */
      {
        title: 'GCP Specific Inputs',
        helpText: 'GCP-specific resource configuration. Shown when GCP or Multi-Cloud is selected.',
        condition: { field: 'cloudProvider', values: ['GCP', 'Multi-Cloud'] },
        fields: [
          { id: 'gcpProjectId', label: 'GCP Project ID', type: 'text', placeholder: 'gcp-project-id', helpText: 'The GCP project ID where resources are provisioned.' },
          { id: 'gcpRegion', label: 'GCP Region', type: 'text', default: 'us-central1', helpText: 'GCP region for resource deployment, e.g. us-central1.' },
          { id: 'gcpVpcName', label: 'VPC Name', type: 'text', placeholder: 'vpc-name', helpText: 'Name of the VPC network in GCP.' },
          { id: 'gcsBuckets', label: 'GCS Buckets', type: 'text', placeholder: 'assets-bucket', helpText: 'Google Cloud Storage bucket names, separated by semicolons.' },
          { id: 'cloudSqlEngine', label: 'Cloud SQL Engine', type: 'text', default: 'postgres:15', helpText: 'Cloud SQL database engine and version, e.g. postgres:15.' },
          { id: 'gcpServiceAccounts', label: 'Service Accounts', type: 'text', placeholder: 'sa@project.iam.gserviceaccount.com', helpText: 'Service account emails used by the application.' },
          { id: 'gcpKmsKeyRing', label: 'KMS Key Ring', type: 'text', placeholder: 'key-ring/key', helpText: 'KMS key ring and key name for encryption, e.g. key-ring/key.' },
        ],
      },
      /* ── Azure ──────────────────────────────────── */
      {
        title: 'Azure Specific Inputs',
        helpText: 'Azure-specific resource configuration. Shown when Azure or Multi-Cloud is selected.',
        condition: { field: 'cloudProvider', values: ['Azure', 'Multi-Cloud'] },
        fields: [
          { id: 'azureSubscriptionId', label: 'Azure Subscription ID', type: 'text', placeholder: 'subscription-id', helpText: 'Your Azure subscription identifier (UUID format).' },
          { id: 'azureResourceGroup', label: 'Resource Group', type: 'text', placeholder: 'rg-name', helpText: 'Azure resource group name containing project resources.' },
          { id: 'azureVnetName', label: 'VNet Name', type: 'text', placeholder: 'vnet-name', helpText: 'Name of the Azure Virtual Network.' },
          { id: 'azureStorageAccounts', label: 'Storage Accounts', type: 'text', placeholder: 'assets; backups', helpText: 'Azure storage account names, separated by semicolons.' },
          { id: 'azureDbSku', label: 'Azure DB SKU', type: 'text', default: 'GP_Gen5_2', helpText: 'Azure Database SKU tier and generation, e.g. GP_Gen5_2.' },
          { id: 'azureKeyVault', label: 'Key Vault Name', type: 'text', placeholder: 'key-vault-name', helpText: 'Name of the Azure Key Vault for secrets management.' },
        ],
      },
      /* ── Common ─────────────────────────────────── */
      {
        title: 'Common Managed Services',
        helpText: 'Shared managed services used across cloud providers.',
        fields: [
          { id: 'storageBucketNames', label: 'Object Storage Bucket Names', type: 'text', placeholder: 'assets-bucket; uploads-bucket', helpText: 'Object storage bucket names, separated by semicolons.' },
          { id: 'dbConnectionInfo', label: 'DB Host / Connection Info', type: 'text', placeholder: 'db-host:port', helpText: 'Database host and port in host:port format.' },
          { id: 'redisEndpoint', label: 'Redis Endpoint', type: 'text', placeholder: 'redis-host:port', helpText: 'Redis cache endpoint in host:port format.' },
          { id: 'mqNames', label: 'Message Queue Names', type: 'text', placeholder: 'queue-name', helpText: 'Message queue or topic names used by the application.' },
          { id: 'cdnDomain', label: 'CDN Domain', type: 'text', placeholder: 'cdn.example.com', helpText: 'CDN domain name for static asset delivery.' },
          { id: 'tlsCertSource', label: 'TLS Certificate Source', type: 'select', options: ['ACM', 'Managed', "Let's Encrypt"], helpText: 'Source of TLS certificates for HTTPS termination.' },
          { id: 'containerRegistry', label: 'Container Registry', type: 'text', placeholder: 'ecr/gcr/acr-repo', helpText: 'Container image registry URL or name (ECR, GCR, or ACR).' },
          { id: 'k8sClusterName', label: 'Kubernetes Cluster Name', type: 'text', placeholder: 'cluster-name', helpText: 'Name of the Kubernetes cluster for container orchestration.' },
        ],
      },
      {
        title: 'Networking, Security and Compliance',
        helpText: 'Network security controls and regulatory compliance settings.',
        fields: [
          { id: 'wafRequired', label: 'WAF Required', type: 'checkbox', default: false, helpText: 'Whether a Web Application Firewall is required.' },
          { id: 'ddosProtection', label: 'DDoS Protection', type: 'select', options: ['AWS Shield', 'Cloud Armor', 'Azure DDoS'], helpText: 'DDoS protection service matching your cloud provider.' },
          { id: 'tlsMinVersion', label: 'TLS Minimum Version', type: 'text', default: 'TLS 1.2', helpText: 'Minimum TLS version enforced, e.g. TLS 1.2.' },
          { id: 'securityHeaders', label: 'CSP and Security Headers', type: 'checkbox', default: true, checkboxLabel: 'Enabled', helpText: 'Enable CSP and other HTTP security headers.' },
          { id: 'compliance', label: 'Compliance Requirements', type: 'multiselect', options: ['SOC2', 'HIPAA', 'GDPR'], default: [], helpText: 'Regulatory frameworks the project must comply with.' },
          { id: 'dataResidency', label: 'Data Residency', type: 'text', placeholder: 'country or region', helpText: 'Country or region where data must be stored.' },
        ],
      },
      {
        title: 'Infrastructure as Code',
        helpText: 'Configuration for IaC tooling, state management, and policies.',
        fields: [
          { id: 'iacRepoPath', label: 'Repo Path for IaC', type: 'text', default: '/infra/terraform', helpText: 'Repository path where IaC files are stored, e.g. /infra/terraform.' },
          { id: 'stateBackend', label: 'State Backend', type: 'select', options: ['S3 + DynamoDB', 'GCS', 'Azure Storage'], helpText: 'Remote backend used for storing IaC state files.' },
          { id: 'stateLocking', label: 'State Locking', type: 'checkbox', default: true, helpText: 'Enable state locking to prevent concurrent modifications.' },
          { id: 'policyAsCode', label: 'Policy as Code', type: 'select', options: ['OPA', 'Sentinel', 'none'], helpText: 'Policy engine for enforcing infrastructure guardrails.' },
        ],
      },
      {
        title: 'CI / CD and Deployment',
        helpText: 'Continuous integration, delivery, and deployment configuration.',
        fields: [
          { id: 'ciTool', label: 'CI Tool', type: 'select', options: ['GitHub Actions', 'CircleCI'], helpText: 'CI platform used for build and test pipelines.' },
          { id: 'runIacPlanOnPR', label: 'Run IaC Plan on PR', type: 'checkbox', default: true, helpText: 'Automatically run IaC plan on pull requests for review.' },
          { id: 'deployTargets', label: 'Deploy Targets', type: 'multiselect', options: ['ECS', 'EKS', 'Cloud Run', 'App Service', 'Vercel'], default: ['ECS'], helpText: 'Target compute services for application deployment.' },
          { id: 'deployStrategy', label: 'Deployment Strategy', type: 'select', options: ['rolling', 'blue-green', 'canary'], helpText: 'Strategy for rolling out new deployments.' },
          { id: 'secretsManagement', label: 'Secrets Management', type: 'select', options: ['AWS Secrets Manager', 'GCP Secret Manager', 'Azure Key Vault'], helpText: 'Cloud service used to store and retrieve secrets.' },
        ],
      },
      {
        title: 'Cost Management and Governance',
        helpText: 'Budget tracking, tagging policies, and cost governance settings.',
        fields: [
          { id: 'billingAccountId', label: 'Billing Account ID', type: 'text', placeholder: 'billing-account-id', helpText: 'Cloud billing account identifier for cost tracking.' },
          { id: 'costCenterTagKey', label: 'Cost Center Tag Key', type: 'text', default: 'cost-center', helpText: 'Tag key used to assign resources to a cost center.' },
          { id: 'budgetThreshold', label: 'Budget Threshold', type: 'text', default: 'USD 500/month', helpText: 'Monthly budget alert threshold, e.g. USD 500/month.' },
          { id: 'taggingPolicy', label: 'Tagging Policy', type: 'text', default: 'owner; environment; project; cost-center', helpText: 'Required resource tags, separated by semicolons.' },
        ],
      },
      {
        title: 'Operational Runbook',
        helpText: 'Incident response, SLA targets, backup, and disaster recovery settings.',
        fields: [
          { id: 'oncallRotation', label: 'Oncall Rotation', type: 'text', placeholder: 'team-name; schedule', helpText: 'On-call team and schedule, e.g. team-name; schedule.' },
          { id: 'slaTarget', label: 'SLA Target', type: 'text', default: '99.9%', helpText: 'Service level availability target, e.g. 99.9%.' },
          { id: 'rto', label: 'RTO', type: 'text', default: '1h', helpText: 'Recovery Time Objective — max acceptable downtime, e.g. 1h.' },
          { id: 'rpo', label: 'RPO', type: 'text', default: '15m', helpText: 'Recovery Point Objective — max acceptable data loss window, e.g. 15m.' },
          { id: 'backupSchedule', label: 'Backup Schedule', type: 'text', default: 'daily at 02:00 UTC', helpText: 'Automated backup schedule in cron or descriptive format.' },
          { id: 'drRegion', label: 'DR Region', type: 'text', placeholder: 'secondary-region', helpText: 'Secondary region for disaster recovery failover.' },
          { id: 'runbooksLocation', label: 'Runbooks Location', type: 'text', default: '/docs/runbooks', helpText: 'Path to operational runbook documentation.' },
        ],
      },
      {
        title: 'Security Checklist',
        helpText: 'Security best-practice checks for the cloud environment.',
        fields: [
          { id: 'mfaAdmins', label: 'MFA for Admins', type: 'checkbox', default: true, helpText: 'Require multi-factor authentication for admin accounts.' },
          { id: 'leastPrivilegeIAM', label: 'Least Privilege IAM', type: 'checkbox', default: true, helpText: 'Ensure IAM roles follow least-privilege principles.' },
          { id: 'sastDast', label: 'SAST / DAST Enabled', type: 'checkbox', default: true, helpText: 'Enable static and dynamic application security testing.' },
          { id: 'imageVulnScan', label: 'Image Vulnerability Scanning', type: 'checkbox', default: true, helpText: 'Scan container images for known vulnerabilities.' },
          { id: 'secretsNotInRepo', label: 'Secrets Not in Repo', type: 'checkbox', default: true, helpText: 'Confirm that no secrets are committed to the repository.' },
        ],
      },
      {
        title: 'Environment Variables for Cloud',
        helpText: 'Environment variables to add to .env files for cloud integration.',
        fields: [
          { id: 'envCloudProvider', label: 'CLOUD_PROVIDER', type: 'select', options: ['aws', 'gcp', 'azure'], helpText: 'CLOUD_PROVIDER env var — aws, gcp, or azure.' },
          { id: 'envCloudRegion', label: 'CLOUD_REGION', type: 'text', placeholder: 'region', helpText: 'CLOUD_REGION env var — the deployment region identifier.' },
          { id: 'envAwsAccountId', label: 'AWS_ACCOUNT_ID', type: 'text', placeholder: 'aws-account-id', helpText: 'AWS_ACCOUNT_ID env var — your AWS account number.' },
          { id: 'envGcpProjectId', label: 'GCP_PROJECT_ID', type: 'text', placeholder: 'gcp-project-id', helpText: 'GCP_PROJECT_ID env var — your GCP project identifier.' },
          { id: 'envAzureSubId', label: 'AZURE_SUBSCRIPTION_ID', type: 'text', placeholder: 'subscription-id', helpText: 'AZURE_SUBSCRIPTION_ID env var — your Azure subscription UUID.' },
          { id: 'envStorageBucket', label: 'STORAGE_BUCKET', type: 'text', placeholder: 'assets-bucket', helpText: 'STORAGE_BUCKET env var — primary object storage bucket name.' },
          { id: 'envSecretsPath', label: 'SECRETS_PATH', type: 'text', placeholder: 'secrets-manager-path', helpText: 'SECRETS_PATH env var — path to the secrets manager.' },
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
    const provider = or(v.cloudProvider)

    let providerSections = ''

    const providerVal = v.cloudProvider || ''
    if (providerVal === 'AWS' || providerVal === 'Multi-Cloud') {
      providerSections += `
### AWS
- **AWS Account ID:** \`${or(v.awsAccountId)}\`
- **AWS Region:** \`${or(v.awsRegion)}\`
- **VPC CIDR:** \`${or(v.vpcCidr)}\`
- **Subnets:** \`${or(v.awsSubnets)}\`
- **S3 Buckets:** \`${or(v.s3Buckets)}\`
- **RDS Engine and Version:** \`${or(v.rdsEngine)}\`
- **RDS Instance Class:** \`${or(v.rdsInstanceClass)}\`
- **Secrets Manager Path:** \`${or(v.awsSecretsPath)}\`
- **ECR Repo Name:** \`${or(v.ecrRepoName)}\`
- **KMS Key ID:** \`${or(v.kmsKeyId)}\`
- **CloudFront Enabled:** ${bool(v.cloudfrontEnabled)}
`
    }

    if (providerVal === 'GCP' || providerVal === 'Multi-Cloud') {
      providerSections += `
### GCP
- **GCP Project ID:** \`${or(v.gcpProjectId)}\`
- **GCP Region:** \`${or(v.gcpRegion)}\`
- **VPC Name:** \`${or(v.gcpVpcName)}\`
- **GCS Buckets:** \`${or(v.gcsBuckets)}\`
- **Cloud SQL Engine:** \`${or(v.cloudSqlEngine)}\`
- **Service Accounts:** \`${or(v.gcpServiceAccounts)}\`
- **KMS Key Ring:** \`${or(v.gcpKmsKeyRing)}\`
`
    }

    if (providerVal === 'Azure' || providerVal === 'Multi-Cloud') {
      providerSections += `
### Azure
- **Azure Subscription ID:** \`${or(v.azureSubscriptionId)}\`
- **Resource Group:** \`${or(v.azureResourceGroup)}\`
- **VNet Name:** \`${or(v.azureVnetName)}\`
- **Storage Accounts:** \`${or(v.azureStorageAccounts)}\`
- **Azure DB SKU:** \`${or(v.azureDbSku)}\`
- **Key Vault Name:** \`${or(v.azureKeyVault)}\`
`
    }

    const raw = `# Cloud Specification Template

## Cloud Summary
- **Primary Cloud Provider:** ${provider}
- **Primary Region:** ${or(v.primaryRegion)}
- **IaC Tool:** ${or(v.iacTool)}
- **Deployment Model:** ${or(v.deploymentModel)}

## Provider Specific Inputs
${providerSections}
## Common Managed Services Inputs
- **Object Storage Bucket Names:** \`${or(v.storageBucketNames)}\`
- **DB Host / Connection Info:** \`${or(v.dbConnectionInfo)}\`
- **Redis Endpoint:** \`${or(v.redisEndpoint)}\`
- **Message Queue Names:** \`${or(v.mqNames)}\`
- **CDN Domain:** \`${or(v.cdnDomain)}\`
- **TLS Certificate Source:** ${or(v.tlsCertSource)}
- **Container Registry:** \`${or(v.containerRegistry)}\`
- **Kubernetes Cluster Name:** \`${or(v.k8sClusterName)}\`

## Networking Security and Compliance
- **WAF Required:** ${bool(v.wafRequired)}
- **DDoS Protection:** ${or(v.ddosProtection)}
- **TLS Minimum Version:** ${or(v.tlsMinVersion)}
- **CSP and Security Headers:** ${bool(v.securityHeaders)}
- **Compliance Requirements:** ${arr(v.compliance)}
- **Data Residency:** \`${or(v.dataResidency)}\`

## Infrastructure as Code
- **Repo Path for IaC:** \`${or(v.iacRepoPath)}\`
- **State Backend:** ${or(v.stateBackend)}
- **State Locking:** ${bool(v.stateLocking)}
- **Policy as Code:** ${or(v.policyAsCode)}

## CI CD and Deployment
- **CI Tool:** ${or(v.ciTool)}
- **Run IaC Plan on PR:** ${bool(v.runIacPlanOnPR)}
- **Deploy Targets:** ${arr(v.deployTargets)}
- **Deployment Strategy:** ${or(v.deployStrategy)}
- **Secrets Management:** ${or(v.secretsManagement)}

## Cost Management and Governance
- **Billing Account ID:** \`${or(v.billingAccountId)}\`
- **Cost Center Tag Key:** \`${or(v.costCenterTagKey)}\`
- **Budget Threshold:** \`${or(v.budgetThreshold)}\`
- **Tagging Policy:** ${or(v.taggingPolicy)}

## Operational Runbook
- **Oncall Rotation:** \`${or(v.oncallRotation)}\`
- **SLA Target:** \`${or(v.slaTarget)}\`
- **RTO:** \`${or(v.rto)}\`
- **RPO:** \`${or(v.rpo)}\`
- **Backup Schedule:** ${or(v.backupSchedule)}
- **DR Region:** \`${or(v.drRegion)}\`
- **Runbooks Location:** \`${or(v.runbooksLocation)}\`

## Security Checklist
- **MFA for Admins:** ${bool(v.mfaAdmins)}
- **Least Privilege IAM:** ${bool(v.leastPrivilegeIAM)}
- **SAST / DAST Enabled:** ${bool(v.sastDast)}
- **Image Vulnerability Scanning:** ${bool(v.imageVulnScan)}
- **Secrets Not in Repo:** ${bool(v.secretsNotInRepo)}

## Environment Variables and .env Additions for Cloud
- **CLOUD_PROVIDER:** \`${or(v.envCloudProvider)}\`
- **CLOUD_REGION:** \`${or(v.envCloudRegion)}\`
- **AWS_ACCOUNT_ID:** \`${or(v.envAwsAccountId)}\`
- **GCP_PROJECT_ID:** \`${or(v.envGcpProjectId)}\`
- **AZURE_SUBSCRIPTION_ID:** \`${or(v.envAzureSubId)}\`
- **STORAGE_BUCKET:** \`${or(v.envStorageBucket)}\`
- **SECRETS_PATH:** \`${or(v.envSecretsPath)}\`

## Agent Instructions for Copilot
- **Persona:** cloud engineer and infra automation specialist
- **Primary Commands Allowed:** \`terraform plan\`; \`terraform apply\` (dry-run only in PR); \`helm upgrade --install\`
- **Boundaries:** never commit real secrets; reference secret names; do not modify protected files
`
    return commentLines(raw)
  },
}
