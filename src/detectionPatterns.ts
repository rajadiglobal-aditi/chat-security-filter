/**
 * Detection patterns for various types of sensitive information
 */

export interface DetectionPattern {
  name: string;
  pattern: RegExp;
  description: string;
  severity: 'high' | 'medium' | 'low';
  category: 'credential' | 'infrastructure' | 'personal';
}

export interface DetectionResult {
  pattern: DetectionPattern;
  matches: string[];
  positions: Array<{ start: number; end: number }>;
}

/**
 * Comprehensive list of detection patterns for sensitive information
 */
export const DETECTION_PATTERNS: DetectionPattern[] = [
  // AWS Credentials
  {
    name: 'AWS Access Key ID',
    pattern: /AKIA[0-9A-Z]{16}/gi,
    description: 'AWS Access Key ID detected',
    severity: 'high',
    category: 'credential'
  },
  {
    name: 'AWS Secret Access Key',
    pattern: /aws(.{0,20})?['\"][0-9a-zA-Z\/+]{40}['\"]|['\"][0-9a-zA-Z\/+]{40}['\"](.{0,20})?aws/gi,
    description: 'AWS Secret Access Key detected',
    severity: 'high',
    category: 'credential'
  },
  {
    name: 'AWS Account ID',
    pattern: /aws(.{0,20})?account(.{0,20})?['\"]?[0-9]{12}['\"]?/gi,
    description: 'AWS Account ID detected',
    severity: 'medium',
    category: 'infrastructure'
  },

  // Azure Credentials
  {
    name: 'Azure Storage Account Key',
    pattern: /['\"]?DefaultEndpointsProtocol=https;AccountName=.+?;AccountKey=[A-Za-z0-9+\/=]{88}['\"]?/gi,
    description: 'Azure Storage Account Key detected',
    severity: 'high',
    category: 'credential'
  },
  {
    name: 'Azure Client Secret',
    pattern: /client_secret['\"]?\s*[:=]\s*['\"]?[0-9a-zA-Z\-_~.]{32,}['\"]?/gi,
    description: 'Azure Client Secret detected',
    severity: 'high',
    category: 'credential'
  },

  // Google Cloud
  {
    name: 'Google API Key',
    pattern: /AIza[0-9A-Za-z\-_]{35}/gi,
    description: 'Google API Key detected',
    severity: 'high',
    category: 'credential'
  },
  {
    name: 'Google OAuth Token',
    pattern: /ya29\.[0-9A-Za-z\-_]+/gi,
    description: 'Google OAuth Token detected',
    severity: 'high',
    category: 'credential'
  },

  // GitHub & GitLab
  {
    name: 'GitHub Personal Access Token',
    pattern: /ghp_[0-9a-zA-Z]{36}|github_pat_[0-9a-zA-Z]{22}_[0-9a-zA-Z]{59}/gi,
    description: 'GitHub Personal Access Token detected',
    severity: 'high',
    category: 'credential'
  },
  {
    name: 'GitLab Personal Access Token',
    pattern: /glpat-[0-9a-zA-Z\-_]{20}/gi,
    description: 'GitLab Personal Access Token detected',
    severity: 'high',
    category: 'credential'
  },

  // Generic API Keys
  {
    name: 'Generic API Key',
    pattern: /(?:api[_-]?key|apikey|api[_-]?token)[\s]*[:=][\s]*['\"]?([0-9a-zA-Z\-_]{20,})['\"]?/gi,
    description: 'Generic API Key detected',
    severity: 'high',
    category: 'credential'
  },
  {
    name: 'Bearer Token',
    pattern: /Bearer\s+[A-Za-z0-9\-._~+\/]+=*/gi,
    description: 'Bearer Token detected',
    severity: 'high',
    category: 'credential'
  },

  // Database Connection Strings
  {
    name: 'MongoDB Connection String',
    pattern: /mongodb(\+srv)?:\/\/[^\s:]+:[^\s@]+@[^\s\/]+/gi,
    description: 'MongoDB connection string with credentials detected',
    severity: 'high',
    category: 'credential'
  },
  {
    name: 'PostgreSQL Connection String',
    pattern: /postgres(?:ql)?:\/\/[^\s:]+:[^\s@]+@[^\s\/]+/gi,
    description: 'PostgreSQL connection string with credentials detected',
    severity: 'high',
    category: 'credential'
  },
  {
    name: 'MySQL Connection String',
    pattern: /mysql:\/\/[^\s:]+:[^\s@]+@[^\s\/]+/gi,
    description: 'MySQL connection string with credentials detected',
    severity: 'high',
    category: 'credential'
  },

  // Private Keys
  {
    name: 'RSA Private Key',
    pattern: /-----BEGIN RSA PRIVATE KEY-----[\s\S]+?-----END RSA PRIVATE KEY-----/gi,
    description: 'RSA Private Key detected',
    severity: 'high',
    category: 'credential'
  },
  {
    name: 'SSH Private Key',
    pattern: /-----BEGIN (?:OPENSSH|DSA|EC) PRIVATE KEY-----[\s\S]+?-----END (?:OPENSSH|DSA|EC) PRIVATE KEY-----/gi,
    description: 'SSH Private Key detected',
    severity: 'high',
    category: 'credential'
  },

  // JWT Tokens
  {
    name: 'JWT Token',
    pattern: /eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}/gi,
    description: 'JWT Token detected',
    severity: 'high',
    category: 'credential'
  },

  // Slack Tokens
  {
    name: 'Slack Token',
    pattern: /xox[baprs]-[0-9]{10,13}-[0-9]{10,13}-[a-zA-Z0-9]{24,}/gi,
    description: 'Slack Token detected',
    severity: 'high',
    category: 'credential'
  },

  // Infrastructure Details - Network
  {
    name: 'IPv4 Address',
    pattern: /\b(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\b/g,
    description: 'IPv4 address detected',
    severity: 'medium',
    category: 'infrastructure'
  },
  {
    name: 'Internal Domain',
    pattern: /\b[a-z0-9-]+\.(?:local|internal|corp|lan)\b/gi,
    description: 'Internal domain name detected',
    severity: 'medium',
    category: 'infrastructure'
  },

  // Azure Infrastructure Resources
  {
    name: 'Azure App Service Name',
    pattern: /\b[a-z0-9-]{3,}\.azurewebsites\.net\b/gi,
    description: 'Azure App Service URL detected',
    severity: 'medium',
    category: 'infrastructure'
  },
  {
    name: 'Azure App Service Environment',
    pattern: /\b[a-z0-9-]{3,}\.p\.azurewebsites\.net\b|ASE-[a-zA-Z0-9-]+/gi,
    description: 'Azure App Service Environment detected',
    severity: 'high',
    category: 'infrastructure'
  },
  {
    name: 'Azure Service Bus Namespace',
    pattern: /\b[a-z0-9-]{6,}\.servicebus\.windows\.net\b/gi,
    description: 'Azure Service Bus namespace detected',
    severity: 'medium',
    category: 'infrastructure'
  },
  {
    name: 'Azure Storage Account',
    pattern: /\b[a-z0-9]{3,24}\.(?:blob|table|queue|file)\.core\.windows\.net\b/gi,
    description: 'Azure Storage Account endpoint detected',
    severity: 'medium',
    category: 'infrastructure'
  },
  {
    name: 'Azure Storage Account Name',
    pattern: /(?:AccountName|StorageAccount|storage_account)[\s]*[:=][\s]*['\"]?([a-z0-9]{3,24})['\"]?/gi,
    description: 'Azure Storage Account name detected',
    severity: 'medium',
    category: 'infrastructure'
  },
  {
    name: 'Azure Key Vault',
    pattern: /\b[a-z0-9-]{3,24}\.vault\.azure\.net\b/gi,
    description: 'Azure Key Vault URL detected',
    severity: 'high',
    category: 'infrastructure'
  },
  {
    name: 'Azure SQL Server',
    pattern: /\b[a-z0-9-]{1,63}\.database\.windows\.net\b/gi,
    description: 'Azure SQL Server endpoint detected',
    severity: 'medium',
    category: 'infrastructure'
  },
  {
    name: 'Azure Cosmos DB',
    pattern: /\b[a-z0-9-]{3,}\.documents\.azure\.com\b/gi,
    description: 'Azure Cosmos DB endpoint detected',
    severity: 'medium',
    category: 'infrastructure'
  },
  {
    name: 'Azure Function App',
    pattern: /\b[a-z0-9-]{3,}\.azurewebsites\.net\/api\/[a-zA-Z0-9-_]+/gi,
    description: 'Azure Function App endpoint detected',
    severity: 'medium',
    category: 'infrastructure'
  },
  {
    name: 'Azure Event Hub',
    pattern: /\b[a-z0-9-]{6,}\.servicebus\.windows\.net\/[a-z0-9-]+/gi,
    description: 'Azure Event Hub endpoint detected',
    severity: 'medium',
    category: 'infrastructure'
  },
  {
    name: 'Azure Redis Cache',
    pattern: /\b[a-z0-9-]{1,63}\.redis\.cache\.windows\.net\b/gi,
    description: 'Azure Redis Cache endpoint detected',
    severity: 'medium',
    category: 'infrastructure'
  },
  {
    name: 'Azure Container Registry',
    pattern: /\b[a-z0-9]{5,50}\.azurecr\.io\b/gi,
    description: 'Azure Container Registry detected',
    severity: 'medium',
    category: 'infrastructure'
  },
  {
    name: 'Azure Resource ID',
    pattern: /\/subscriptions\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\/resourceGroups\/[^\/\s]+/gi,
    description: 'Azure Resource ID detected',
    severity: 'high',
    category: 'infrastructure'
  },
  {
    name: 'Azure Subscription ID',
    pattern: /(?:subscription|subscriptionId)[\s]*[:=][\s]*['\"]?([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})['\"]?/gi,
    description: 'Azure Subscription ID detected',
    severity: 'high',
    category: 'infrastructure'
  },
  {
    name: 'Azure Tenant ID',
    pattern: /(?:tenant|tenantId|directory)[\s]*[:=][\s]*['\"]?([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})['\"]?/gi,
    description: 'Azure Tenant ID detected',
    severity: 'high',
    category: 'infrastructure'
  },
  {
    name: 'Azure Application Insights Key',
    pattern: /InstrumentationKey[\s]*[:=][\s]*['\"]?([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})['\"]?/gi,
    description: 'Azure Application Insights Instrumentation Key detected',
    severity: 'high',
    category: 'infrastructure'
  },

  // On-Premise Infrastructure
  {
    name: 'UNC Path',
    pattern: /\\\\[a-zA-Z0-9-_.]+\\[a-zA-Z0-9-_.$]+(?:\\[^\\]*)?/g,
    description: 'UNC network path detected',
    severity: 'medium',
    category: 'infrastructure'
  },
  {
    name: 'Internal Server Name',
    pattern: /(?:server|host|hostname)[\s]*[:=][\s]*['\"]?([a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)?)['\"]?/gi,
    description: 'Internal server name detected',
    severity: 'medium',
    category: 'infrastructure'
  },
  {
    name: 'SQL Server Connection String',
    pattern: /(?:Data Source|Server)[\s]*=[\s]*[^;]+;(?:Initial Catalog|Database)[\s]*=[\s]*[^;]+/gi,
    description: 'SQL Server connection string detected',
    severity: 'high',
    category: 'infrastructure'
  },
  {
    name: 'Internal URL with Port',
    pattern: /https?:\/\/(?:localhost|127\.0\.0\.1|10\.\d{1,3}\.\d{1,3}\.\d{1,3}|172\.(?:1[6-9]|2[0-9]|3[01])\.\d{1,3}\.\d{1,3}|192\.168\.\d{1,3}\.\d{1,3}|[a-z0-9-]+\.(?:local|internal|corp)):[0-9]{2,5}/gi,
    description: 'Internal URL with port number detected',
    severity: 'medium',
    category: 'infrastructure'
  },
  {
    name: 'LDAP Connection String',
    pattern: /ldaps?:\/\/[^\s:]+(?::\d+)?\/[^\s]*/gi,
    description: 'LDAP connection string detected',
    severity: 'high',
    category: 'infrastructure'
  },
  {
    name: 'Windows Domain',
    pattern: /(?:domain|ad_domain)[\s]*[:=][\s]*['\"]?([A-Z][A-Z0-9-]+(?:\.[A-Z0-9-]+)*)['\"]?/gi,
    description: 'Windows domain name detected',
    severity: 'medium',
    category: 'infrastructure'
  },

  // Container & Kubernetes Infrastructure
  {
    name: 'Docker Registry',
    pattern: /[a-z0-9-]+\.(?:docker\.io|gcr\.io|ecr\.[a-z0-9-]+\.amazonaws\.com)\/[a-z0-9-_\/]+/gi,
    description: 'Docker registry URL detected',
    severity: 'medium',
    category: 'infrastructure'
  },
  {
    name: 'Kubernetes Cluster Endpoint',
    pattern: /https?:\/\/[a-z0-9-]+\.(?:eks\.amazonaws\.com|azmk8s\.io|container\.cloud\.google\.com)/gi,
    description: 'Kubernetes cluster endpoint detected',
    severity: 'high',
    category: 'infrastructure'
  },

  // AWS Infrastructure
  {
    name: 'AWS S3 Bucket',
    pattern: /s3:\/\/[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]|[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]\.s3\.amazonaws\.com/gi,
    description: 'AWS S3 bucket detected',
    severity: 'medium',
    category: 'infrastructure'
  },
  {
    name: 'AWS ARN',
    pattern: /arn:aws:[a-z0-9-]+:[a-z0-9-]*:\d{12}:[a-zA-Z0-9\/:_-]+/gi,
    description: 'AWS ARN (Amazon Resource Name) detected',
    severity: 'high',
    category: 'infrastructure'
  },
  {
    name: 'AWS EC2 Instance',
    pattern: /i-[0-9a-f]{8,17}\b/gi,
    description: 'AWS EC2 Instance ID detected',
    severity: 'medium',
    category: 'infrastructure'
  },
  {
    name: 'AWS Lambda Function',
    pattern: /arn:aws:lambda:[a-z0-9-]+:\d{12}:function:[a-zA-Z0-9-_]+|[a-z0-9-]+\.lambda\.amazonaws\.com/gi,
    description: 'AWS Lambda function detected',
    severity: 'medium',
    category: 'infrastructure'
  },
  {
    name: 'AWS RDS Instance',
    pattern: /[a-z0-9-]+\.(?:[a-z0-9-]+\.)?rds\.amazonaws\.com/gi,
    description: 'AWS RDS database endpoint detected',
    severity: 'high',
    category: 'infrastructure'
  },
  {
    name: 'AWS DynamoDB Table',
    pattern: /arn:aws:dynamodb:[a-z0-9-]+:\d{12}:table\/[a-zA-Z0-9-_]+/gi,
    description: 'AWS DynamoDB table ARN detected',
    severity: 'medium',
    category: 'infrastructure'
  },
  {
    name: 'AWS ECS Cluster',
    pattern: /arn:aws:ecs:[a-z0-9-]+:\d{12}:cluster\/[a-zA-Z0-9-_]+/gi,
    description: 'AWS ECS cluster detected',
    severity: 'medium',
    category: 'infrastructure'
  },
  {
    name: 'AWS CloudFront Distribution',
    pattern: /[a-z0-9]+\.cloudfront\.net\b/gi,
    description: 'AWS CloudFront distribution detected',
    severity: 'medium',
    category: 'infrastructure'
  },
  {
    name: 'AWS Elastic Beanstalk',
    pattern: /[a-z0-9-]+\.elasticbeanstalk\.com\b/gi,
    description: 'AWS Elastic Beanstalk environment detected',
    severity: 'medium',
    category: 'infrastructure'
  },
  {
    name: 'AWS API Gateway',
    pattern: /[a-z0-9]+\.execute-api\.[a-z0-9-]+\.amazonaws\.com/gi,
    description: 'AWS API Gateway endpoint detected',
    severity: 'medium',
    category: 'infrastructure'
  },
  {
    name: 'AWS EKS Cluster',
    pattern: /[A-Z0-9]+\.(?:gr7|sk1)\.[a-z0-9-]+\.eks\.amazonaws\.com/gi,
    description: 'AWS EKS cluster endpoint detected',
    severity: 'high',
    category: 'infrastructure'
  },
  {
    name: 'AWS ElastiCache',
    pattern: /[a-z0-9-]+\.cache\.amazonaws\.com/gi,
    description: 'AWS ElastiCache endpoint detected',
    severity: 'medium',
    category: 'infrastructure'
  },
  {
    name: 'AWS SNS Topic',
    pattern: /arn:aws:sns:[a-z0-9-]+:\d{12}:[a-zA-Z0-9-_]+/gi,
    description: 'AWS SNS topic ARN detected',
    severity: 'medium',
    category: 'infrastructure'
  },
  {
    name: 'AWS SQS Queue',
    pattern: /arn:aws:sqs:[a-z0-9-]+:\d{12}:[a-zA-Z0-9-_]+|https:\/\/sqs\.[a-z0-9-]+\.amazonaws\.com\/\d{12}\/[a-zA-Z0-9-_]+/gi,
    description: 'AWS SQS queue detected',
    severity: 'medium',
    category: 'infrastructure'
  },
  {
    name: 'AWS Kinesis Stream',
    pattern: /arn:aws:kinesis:[a-z0-9-]+:\d{12}:stream\/[a-zA-Z0-9-_]+/gi,
    description: 'AWS Kinesis stream detected',
    severity: 'medium',
    category: 'infrastructure'
  },
  {
    name: 'AWS ECR Repository',
    pattern: /\d{12}\.dkr\.ecr\.[a-z0-9-]+\.amazonaws\.com\/[a-z0-9-_\/]+/gi,
    description: 'AWS ECR repository detected',
    severity: 'medium',
    category: 'infrastructure'
  },

  // Google Cloud Platform (GCP) Infrastructure
  {
    name: 'GCP Project ID',
    pattern: /(?:project|projectId|gcp_project)[\s]*[:=][\s]*['\"]?([a-z][a-z0-9-]{4,28}[a-z0-9])['\"]?/gi,
    description: 'GCP Project ID detected',
    severity: 'high',
    category: 'infrastructure'
  },
  {
    name: 'GCP Service Account',
    pattern: /[a-z0-9-]+@[a-z0-9-]+\.iam\.gserviceaccount\.com/gi,
    description: 'GCP Service Account email detected',
    severity: 'high',
    category: 'infrastructure'
  },
  {
    name: 'GCP Cloud Storage Bucket',
    pattern: /gs:\/\/[a-z0-9][a-z0-9._-]{1,61}[a-z0-9]|[a-z0-9][a-z0-9._-]{1,61}[a-z0-9]\.storage\.googleapis\.com/gi,
    description: 'GCP Cloud Storage bucket detected',
    severity: 'medium',
    category: 'infrastructure'
  },
  {
    name: 'GCP Cloud Run Service',
    pattern: /[a-z0-9-]+(?:-[a-z0-9]+)*-[a-z0-9]+\.(?:a\.)?run\.app/gi,
    description: 'GCP Cloud Run service detected',
    severity: 'medium',
    category: 'infrastructure'
  },
  {
    name: 'GCP Cloud Functions',
    pattern: /[a-z0-9-]+\.cloudfunctions\.net|[a-z0-9-]+-[a-z0-9]+\.(?:a\.)?run\.app/gi,
    description: 'GCP Cloud Functions endpoint detected',
    severity: 'medium',
    category: 'infrastructure'
  },
  {
    name: 'GCP App Engine',
    pattern: /[a-z0-9-]+\.appspot\.com\b/gi,
    description: 'GCP App Engine application detected',
    severity: 'medium',
    category: 'infrastructure'
  },
  {
    name: 'GCP Compute Instance',
    pattern: /(?:instance|vm)[\s]*[:=][\s]*['\"]?([a-z](?:[-a-z0-9]{0,61}[a-z0-9])?)['\"]?/gi,
    description: 'GCP Compute Engine instance detected',
    severity: 'medium',
    category: 'infrastructure'
  },
  {
    name: 'GCP BigQuery Dataset',
    pattern: /[a-z][a-z0-9-]{4,28}[a-z0-9]:[a-zA-Z0-9_]+\.[a-zA-Z0-9_]+/gi,
    description: 'GCP BigQuery dataset detected',
    severity: 'medium',
    category: 'infrastructure'
  },
  {
    name: 'GCP Cloud SQL',
    pattern: /[a-z0-9-]+:[a-z0-9-]+:[a-z0-9-]+|[a-z0-9-]+\.sql\.goog/gi,
    description: 'GCP Cloud SQL instance detected',
    severity: 'high',
    category: 'infrastructure'
  },
  {
    name: 'GCP Firestore Database',
    pattern: /projects\/[a-z][a-z0-9-]{4,28}[a-z0-9]\/databases\/\(default\)|[a-z0-9-]+\.firebaseio\.com/gi,
    description: 'GCP Firestore/Firebase database detected',
    severity: 'medium',
    category: 'infrastructure'
  },
  {
    name: 'GCP Pub/Sub Topic',
    pattern: /projects\/[a-z][a-z0-9-]{4,28}[a-z0-9]\/topics\/[a-zA-Z0-9-_]+/gi,
    description: 'GCP Pub/Sub topic detected',
    severity: 'medium',
    category: 'infrastructure'
  },
  {
    name: 'GCP GKE Cluster',
    pattern: /gke_[a-z][a-z0-9-]{4,28}[a-z0-9]_[a-z0-9-]+_[a-z0-9-]+/gi,
    description: 'GCP GKE cluster detected',
    severity: 'high',
    category: 'infrastructure'
  },
  {
    name: 'GCP Artifact Registry',
    pattern: /[a-z0-9-]+-docker\.pkg\.dev\/[a-z0-9-]+\/[a-z0-9-_]+/gi,
    description: 'GCP Artifact Registry detected',
    severity: 'medium',
    category: 'infrastructure'
  },

  // IBM Cloud Infrastructure
  {
    name: 'IBM Cloud Resource CRN',
    pattern: /crn:v1:bluemix:public:[a-z0-9-]+:[a-z0-9-]+:[a-z0-9]+:[a-z0-9-]+::/gi,
    description: 'IBM Cloud Resource Name (CRN) detected',
    severity: 'high',
    category: 'infrastructure'
  },
  {
    name: 'IBM Cloud Foundry App',
    pattern: /[a-z0-9-]+\.(?:mybluemix|appdomain\.cloud)\.net\b/gi,
    description: 'IBM Cloud Foundry application detected',
    severity: 'medium',
    category: 'infrastructure'
  },
  {
    name: 'IBM Cloud Object Storage',
    pattern: /s3\.[a-z0-9-]+\.cloud-object-storage\.appdomain\.cloud/gi,
    description: 'IBM Cloud Object Storage endpoint detected',
    severity: 'medium',
    category: 'infrastructure'
  },
  {
    name: 'IBM Cloud Kubernetes',
    pattern: /[a-z0-9-]+\.containers\.appdomain\.cloud/gi,
    description: 'IBM Cloud Kubernetes Service detected',
    severity: 'high',
    category: 'infrastructure'
  },
  {
    name: 'IBM Cloud Functions',
    pattern: /[a-z0-9-]+\.functions\.appdomain\.cloud/gi,
    description: 'IBM Cloud Functions endpoint detected',
    severity: 'medium',
    category: 'infrastructure'
  },
  {
    name: 'IBM Cloud Database',
    pattern: /[a-z0-9-]+\.databases\.appdomain\.cloud/gi,
    description: 'IBM Cloud Database endpoint detected',
    severity: 'high',
    category: 'infrastructure'
  },
  {
    name: 'IBM Cloud Event Streams',
    pattern: /kafka-[0-9]+-[a-z0-9]+\.eventstreams\.cloud\.ibm\.com/gi,
    description: 'IBM Cloud Event Streams (Kafka) detected',
    severity: 'medium',
    category: 'infrastructure'
  },
  {
    name: 'IBM Watson Service',
    pattern: /api\.[a-z0-9-]+\.watson\.cloud\.ibm\.com/gi,
    description: 'IBM Watson service endpoint detected',
    severity: 'medium',
    category: 'infrastructure'
  },
  {
    name: 'IBM Cloud Account ID',
    pattern: /(?:account|accountId|ibm_account)[\s]*[:=][\s]*['\"]?([a-f0-9]{32})['\"]?/gi,
    description: 'IBM Cloud Account ID detected',
    severity: 'high',
    category: 'infrastructure'
  },

  // Alibaba Cloud Infrastructure
  {
    name: 'Alibaba Cloud OSS Bucket',
    pattern: /[a-z0-9][a-z0-9-]{1,61}[a-z0-9]\.oss-[a-z0-9-]+\.aliyuncs\.com/gi,
    description: 'Alibaba Cloud OSS bucket detected',
    severity: 'medium',
    category: 'infrastructure'
  },
  {
    name: 'Alibaba Cloud ECS Instance',
    pattern: /i-[a-z0-9]{17}\b/gi,
    description: 'Alibaba Cloud ECS instance ID detected',
    severity: 'medium',
    category: 'infrastructure'
  },
  {
    name: 'Alibaba Cloud RDS',
    pattern: /[a-z0-9-]+\.mysql\.rds\.aliyuncs\.com|[a-z0-9-]+\.postgres\.rds\.aliyuncs\.com/gi,
    description: 'Alibaba Cloud RDS database detected',
    severity: 'high',
    category: 'infrastructure'
  },
  {
    name: 'Alibaba Cloud SLB',
    pattern: /[a-z0-9-]+\.slb\.aliyuncs\.com/gi,
    description: 'Alibaba Cloud Server Load Balancer detected',
    severity: 'medium',
    category: 'infrastructure'
  },
  {
    name: 'Alibaba Cloud Function Compute',
    pattern: /[0-9]+\.[a-z0-9-]+\.fc\.aliyuncs\.com/gi,
    description: 'Alibaba Cloud Function Compute detected',
    severity: 'medium',
    category: 'infrastructure'
  },
  {
    name: 'Alibaba Cloud API Gateway',
    pattern: /[a-z0-9]+\.apigateway\.[a-z0-9-]+\.aliyuncs\.com/gi,
    description: 'Alibaba Cloud API Gateway detected',
    severity: 'medium',
    category: 'infrastructure'
  },
  {
    name: 'Alibaba Cloud Container Registry',
    pattern: /registry\.[a-z0-9-]+\.aliyuncs\.com\/[a-z0-9-_\/]+/gi,
    description: 'Alibaba Cloud Container Registry detected',
    severity: 'medium',
    category: 'infrastructure'
  },
  {
    name: 'Alibaba Cloud ACK Cluster',
    pattern: /[a-z0-9-]+\.cs\.[a-z0-9-]+\.aliyuncs\.com/gi,
    description: 'Alibaba Cloud Container Service (ACK) detected',
    severity: 'high',
    category: 'infrastructure'
  },
  {
    name: 'Alibaba Cloud Account ID',
    pattern: /(?:alibaba_account|aliyun_account)[\s]*[:=][\s]*['\"]?(\d{16})['\"]?/gi,
    description: 'Alibaba Cloud Account ID detected',
    severity: 'high',
    category: 'infrastructure'
  },
  {
    name: 'Alibaba Cloud RAM Role',
    pattern: /acs:ram::\d+:role\/[a-zA-Z0-9-_]+/gi,
    description: 'Alibaba Cloud RAM role detected',
    severity: 'high',
    category: 'infrastructure'
  },

  // Personal Information
  {
    name: 'Email Address',
    pattern: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g,
    description: 'Email address detected',
    severity: 'low',
    category: 'personal'
  },
  {
    name: 'Phone Number',
    pattern: /(?:\+\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}\b/g,
    description: 'Phone number detected',
    severity: 'low',
    category: 'personal'
  },

  // Credit Card Numbers
  {
    name: 'Credit Card Number',
    pattern: /\b(?:\d{4}[-\s]?){3}\d{4}\b/g,
    description: 'Credit card number detected',
    severity: 'high',
    category: 'personal'
  },

  // Generic Password Patterns
  {
    name: 'Password in Code',
    pattern: /(?:password|passwd|pwd)[\s]*[:=][\s]*['\"]([^'\"]{4,})['\"]|password\s*=\s*[\'\"]?[\w!@#$%^&*()]{6,}[\'\"]?/gi,
    description: 'Password in code detected',
    severity: 'high',
    category: 'credential'
  }
];

/**
 * Get patterns by severity level
 */
export function getPatternsBySeverity(severity: 'high' | 'medium' | 'low'): DetectionPattern[] {
  return DETECTION_PATTERNS.filter(p => p.severity === severity);
}

/**
 * Get patterns by category
 */
export function getPatternsByCategory(
  category: 'credential' | 'infrastructure' | 'personal'
): DetectionPattern[] {
  return DETECTION_PATTERNS.filter(p => p.category === category);
}

/**
 * Calculate entropy of a string (useful for detecting random tokens)
 */
export function calculateEntropy(str: string): number {
  const len = str.length;
  const frequencies: Map<string, number> = new Map();

  for (const char of str) {
    frequencies.set(char, (frequencies.get(char) || 0) + 1);
  }

  let entropy = 0;
  for (const count of frequencies.values()) {
    const probability = count / len;
    entropy -= probability * Math.log2(probability);
  }

  return entropy;
}

/**
 * High entropy threshold for detecting random strings
 */
export const HIGH_ENTROPY_THRESHOLD = 4.5;
