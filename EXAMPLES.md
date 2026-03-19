# Test Examples for Chat Security Filter

Use these examples to test your extension. Copy and paste them into the chat after typing `@secure /scan`

## AWS Credentials

### Test 1: AWS Access Key
```
@secure /scan My AWS key is AKIAIOSFODNN7EXAMPLE
```
**Should detect**: AWS Access Key ID

### Test 2: AWS Secret Key
```
@secure /scan AWS_SECRET_ACCESS_KEY="wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY"
```
**Should detect**: AWS Secret Access Key

### Test 3: AWS Configuration
```
@secure /scan
[default]
aws_access_key_id = AKIAIOSFODNN7EXAMPLE
aws_secret_access_key = wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY
region = us-west-2
```
**Should detect**: Both AWS credentials

## Database Connections

### Test 4: MongoDB
```
@secure /scan mongodb://admin:superSecret123@prod-db.company.internal:27017/production?authSource=admin
```
**Should detect**: MongoDB connection string, password, internal domain

### Test 5: PostgreSQL
```
@secure /scan DATABASE_URL=postgresql://dbuser:MyP@ssw0rd@192.168.1.100:5432/appdb
```
**Should detect**: PostgreSQL connection, password, IP address

### Test 6: MySQL
```
@secure /scan mysql://root:rootpass@localhost:3306/myapp
```
**Should detect**: MySQL connection with credentials

## API Keys and Tokens

### Test 7: GitHub Token
```
@secure /scan git clone https://ghp_abcdefghijklmnopqrstuvwxyz1234567890@github.com/mycompany/repo.git
```
**Should detect**: GitHub Personal Access Token

### Test 8: Generic API Key
```
@secure /scan 
const config = {
  api_key: "sk_test_EXAMPLE1234567890abcdefghijklmnop",
  api_secret: "whsec_EXAMPLE_abcdefghijklmnopqrstuvw"
}
```
**Should detect**: API key and secret

### Test 9: Bearer Token
```
@secure /scan Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c
```
**Should detect**: Bearer token and JWT

## Private Keys

### Test 10: RSA Private Key
```
@secure /scan
-----BEGIN RSA PRIVATE KEY-----
MIIEpAIBAAKCAQEA1234567890abcdefghijklmnopqrstuvwxyz
ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890abcdefghijklmnop
-----END RSA PRIVATE KEY-----
```
**Should detect**: RSA Private Key

### Test 11: SSH Key
```
@secure /scan
-----BEGIN OPENSSH PRIVATE KEY-----
b3BlbnNzaC1rZXktdjEAAAAABG5vbmUAAAAEbm9uZQAAAAAAAAABAAABlwAAAAdzc2gtcn
-----END OPENSSH PRIVATE KEY-----
```
**Should detect**: SSH Private Key

## Infrastructure Information

### Test 12: IP Addresses
```
@secure /scan Connect to server at 192.168.1.100 or backup at 10.0.0.50
```
**Should detect**: IPv4 addresses

### Test 13: Internal Domains
```
@secure /scan Access the API at https://api.internal.company.local:8080
```
**Should detect**: Internal domain (.internal, .local)

## Personal Information

### Test 14: Email Address
```
@secure /scan Contact: john.doe@company.com or support@example.org
```
**Should detect**: Email addresses

### Test 15: Phone Number
```
@secure /scan Call us at +1 (555) 123-4567 or 555-987-6543
```
**Should detect**: Phone numbers

### Test 16: Credit Card
```
@secure /scan Card number: 4532-1234-5678-9010
```
**Should detect**: Credit card number

## Complex Scenarios

### Test 17: Multiple Secrets in Code
```
@secure /scan
const secrets = {
  aws_key: "AKIAIOSFODNN7EXAMPLE",
  db_url: "postgresql://user:pass@localhost/db",
  api_token: "ghp_1234567890abcdefghijklmnopqrst",
  admin_email: "admin@internal.company.local",
  server_ip: "192.168.1.100"
}
```
**Should detect**: All 5 types (AWS key, DB connection, GitHub token, email, IP)

### Test 18: Environment File
```
@secure /scan
# .env file
AWS_ACCESS_KEY_ID=AKIAIOSFODNN7EXAMPLE
AWS_SECRET_ACCESS_KEY=wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY
DATABASE_URL=postgresql://user:password@192.168.1.50:5432/prod
API_KEY=sk_live_abc123xyz789
ADMIN_EMAIL=admin@company.com
```
**Should detect**: Multiple credentials and PII

### Test 19: Configuration File
```
@secure /scan
{
  "production": {
    "mongodb": "mongodb://prod:SecretPass123@prod-cluster.internal:27017",
    "redis": "redis://:MyRedisP@ss@10.0.1.200:6379",
    "apiKey": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9",
    "webhookSecret": "whsec_abcdef1234567890"
  }
}
```
**Should detect**: MongoDB, Redis, Bearer token, webhook secret, internal domain, IP

## Edge Cases

### Test 20: High Entropy String
```
@secure /scan Token: aB3dF9hJ2kL4mN6pQ8rS0tV5wX7yZ1aC3eG5iK7mO9qU2wY4zA6bD8f
```
**Should detect**: High entropy string (potential secret)

### Test 21: Base64 Encoded
```
@secure /scan password="U2VjcmV0UGFzc3dvcmQxMjM0NTY3ODkw=="
```
**Should detect**: Password pattern

### Test 22: Safe Content (Should NOT detect)
```
@secure /scan How do I connect to a database in Node.js? I want to use PostgreSQL.
```
**Should detect**: Nothing (no actual secrets)

## Testing Commands

### Configuration Test
```
@secure /configure
```
**Should show**: Current settings and configuration options

### Normal Chat Test
```
@secure How do I secure my API keys?
```
**Should show**: Security scan with no detections (if no secrets in prompt)

## Azure Infrastructure

### Test 23: Azure App Service
```
@secure /scan Deploy to my-webapp-prod.azurewebsites.net
```
**Should detect**: Azure App Service URL

### Test 24: Azure App Service Environment
```
@secure /scan Our ASE is ASE-Production-EastUS at my-app.p.azurewebsites.net
```
**Should detect**: Azure App Service Environment

### Test 25: Azure Service Bus
```
@secure /scan Connect to sb://company-prod-servicebus.servicebus.windows.net/orders
```
**Should detect**: Azure Service Bus namespace

### Test 26: Azure Storage
```
@secure /scan Files are at companydata.blob.core.windows.net/uploads
```
**Should detect**: Azure Storage Account

### Test 27: Azure Storage Connection
```
@secure /scan AccountName=mystorageacct;AccountKey=aBcD1234...
```
**Should detect**: Azure Storage Account name

### Test 28: Azure Key Vault
```
@secure /scan Secrets stored in prod-keyvault.vault.azure.net
```
**Should detect**: Azure Key Vault URL (high severity)

### Test 29: Azure SQL
```
@secure /scan Server=mycompany-sqlserver.database.windows.net;Database=ProductionDB
```
**Should detect**: Azure SQL Server endpoint

### Test 30: Azure Cosmos DB
```
@secure /scan CosmosDB at company-cosmosdb.documents.azure.com
```
**Should detect**: Azure Cosmos DB endpoint

### Test 31: Azure Function
```
@secure /scan Call https://my-functions.azurewebsites.net/api/ProcessOrder
```
**Should detect**: Azure Function App endpoint

### Test 32: Azure Container Registry
```
@secure /scan Pull from companyregistry.azurecr.io/api:latest
```
**Should detect**: Azure Container Registry

### Test 33: Azure Resource ID
```
@secure /scan Resource: /subscriptions/12345678-1234-1234-1234-123456789abc/resourceGroups/production-rg/providers/Microsoft.Web/sites/myapp
```
**Should detect**: Azure Subscription ID, Resource path (high severity)

### Test 34: Azure Subscription and Tenant
```
@secure /scan
subscriptionId=12345678-1234-1234-1234-123456789abc
tenantId=87654321-4321-4321-4321-cba987654321
```
**Should detect**: Azure Subscription ID and Tenant ID (high severity)

### Test 35: Application Insights
```
@secure /scan InstrumentationKey=abcd1234-5678-90ef-ghij-klmnopqrstuv
```
**Should detect**: Azure Application Insights Key (high severity)

## On-Premise Infrastructure

### Test 36: UNC Path
```
@secure /scan Access files at \\fileserver01\department\shared\data
```
**Should detect**: UNC network path

### Test 37: SQL Server On-Prem
```
@secure /scan Data Source=SQLSERVER01\PRODUCTION;Initial Catalog=CompanyDB;Integrated Security=True
```
**Should detect**: SQL Server connection string (high severity)

### Test 38: Internal Server with Port
```
@secure /scan API at http://api.internal.company.corp:8080/v1/data
```
**Should detect**: Internal URL with port, internal domain

### Test 39: LDAP Connection
```
@secure /scan LDAP://dc01.company.local:389/DC=company,DC=local
```
**Should detect**: LDAP connection string (high severity), internal domain

### Test 40: Windows Domain
```
@secure /scan domain=CONTOSO
```
**Should detect**: Windows domain name

### Test 41: Private Network
```
@secure /scan Connect to 10.0.15.20 or 192.168.50.100
```
**Should detect**: Multiple IPv4 addresses (private ranges)

## AWS Infrastructure

### Test 42: S3 Bucket
```
@secure /scan Upload to s3://company-prod-data/uploads/
```
**Should detect**: AWS S3 bucket

### Test 43: AWS ARN
```
@secure /scan Role: arn:aws:iam::123456789012:role/ProductionRole
```
**Should detect**: AWS ARN (high severity), account ID

### Test 44: EC2 Instance
```
@secure /scan Instance i-0123456789abcdef0 in us-east-1
```
**Should detect**: AWS EC2 Instance ID

### Test 45: AWS Lambda Function
```
@secure /scan Lambda: arn:aws:lambda:us-east-1:123456789012:function:ProcessOrder
```
**Should detect**: AWS Lambda function ARN (high severity)

### Test 46: AWS RDS Database
```
@secure /scan Database at prod-mysql.abc123xyz.us-east-1.rds.amazonaws.com
```
**Should detect**: AWS RDS endpoint (high severity)

### Test 47: AWS DynamoDB
```
@secure /scan Table: arn:aws:dynamodb:us-west-2:123456789012:table/Users
```
**Should detect**: AWS DynamoDB table ARN (high severity)

### Test 48: AWS ECS and CloudFront
```
@secure /scan
ECS: arn:aws:ecs:us-east-1:123456789012:cluster/production
CDN: d111111abcdef8.cloudfront.net
```
**Should detect**: AWS ECS cluster, CloudFront distribution

### Test 49: AWS API Gateway and ElastiCache
```
@secure /scan
API: abc123xyz.execute-api.us-east-1.amazonaws.com
Cache: my-redis.abc123.cache.amazonaws.com
```
**Should detect**: AWS API Gateway, ElastiCache endpoint

### Test 50: AWS SNS and SQS
```
@secure /scan
SNS: arn:aws:sns:us-east-1:123456789012:NotifyTopic
SQS: https://sqs.us-east-1.amazonaws.com/123456789012/MyQueue
```
**Should detect**: AWS SNS topic, SQS queue

### Test 51: AWS ECR Repository
```
@secure /scan Pull from 123456789012.dkr.ecr.us-west-2.amazonaws.com/myapp:latest
```
**Should detect**: AWS ECR repository

## GCP Infrastructure (Enhanced)

### Test 52: GCP Project
```
@secure /scan projectId=my-production-project-12345
```
**Should detect**: GCP Project ID (high severity)

### Test 53: GCP Service Account
```
@secure /scan Service account: prod-service@my-project-123456.iam.gserviceaccount.com
```
**Should detect**: GCP Service Account (high severity)

### Test 54: GCP Cloud Storage
```
@secure /scan Bucket: gs://company-prod-data/ or company-data.storage.googleapis.com
```
**Should detect**: GCP Cloud Storage bucket

### Test 55: GCP Cloud Run
```
@secure /scan Service at api-prod-abc123-uc.a.run.app
```
**Should detect**: GCP Cloud Run service

### Test 56: GCP Cloud Functions and App Engine
```
@secure /scan
Function: my-function.cloudfunctions.net
AppEngine: myapp.appspot.com
```
**Should detect**: GCP Cloud Functions, App Engine

### Test 57: GCP BigQuery and Cloud SQL
```
@secure /scan
BigQuery: my-project:dataset.table
CloudSQL: my-instance.sql.goog
```
**Should detect**: GCP BigQuery dataset, Cloud SQL (high severity)

### Test 58: GCP Firestore and Pub/Sub
```
@secure /scan
Firebase: my-app.firebaseio.com
PubSub: projects/my-project/topics/notifications
```
**Should detect**: GCP Firestore, Pub/Sub topic

### Test 59: GCP GKE Cluster
```
@secure /scan Cluster: gke_my-project_us-central1-a_prod-cluster
```
**Should detect**: GCP GKE cluster (high severity)

## IBM Cloud Infrastructure

### Test 60: IBM Cloud CRN
```
@secure /scan Resource: crn:v1:bluemix:public:cloud-object-storage:global:a/abc123:instance-id::
```
**Should detect**: IBM Cloud Resource Name (high severity)

### Test 61: IBM Cloud Foundry
```
@secure /scan App at myapp.mybluemix.net or myapp.appdomain.cloud.net
```
**Should detect**: IBM Cloud Foundry application

### Test 62: IBM Object Storage
```
@secure /scan Storage: s3.us-south.cloud-object-storage.appdomain.cloud
```
**Should detect**: IBM Cloud Object Storage

### Test 63: IBM Kubernetes and Functions
```
@secure /scan
K8s: my-cluster.containers.appdomain.cloud
Functions: my-function.functions.appdomain.cloud
```
**Should detect**: IBM Kubernetes Service (high), Functions

### Test 64: IBM Database and Event Streams
```
@secure /scan
Database: my-postgres.databases.appdomain.cloud
Kafka: kafka-0-abc123.eventstreams.cloud.ibm.com
```
**Should detect**: IBM Database (high), Event Streams

### Test 65: IBM Watson Service
```
@secure /scan Watson: api.us-south.watson.cloud.ibm.com
```
**Should detect**: IBM Watson service endpoint

### Test 66: IBM Account ID
```
@secure /scan accountId=abc123def456789012345678901234567890
```
**Should detect**: IBM Cloud Account ID (high severity)

## Alibaba Cloud Infrastructure

### Test 67: Alibaba OSS Bucket
```
@secure /scan Bucket: company-data.oss-cn-beijing.aliyuncs.com
```
**Should detect**: Alibaba Cloud OSS bucket

### Test 68: Alibaba ECS Instance
```
@secure /scan Instance: i-abc123def456gh789
```
**Should detect**: Alibaba Cloud ECS instance

### Test 69: Alibaba RDS
```
@secure /scan Database at my-db.mysql.rds.aliyuncs.com
```
**Should detect**: Alibaba Cloud RDS (high severity)

### Test 70: Alibaba SLB and Function Compute
```
@secure /scan
LoadBalancer: my-slb.slb.aliyuncs.com
Function: 123456.cn-hangzhou.fc.aliyuncs.com
```
**Should detect**: Alibaba SLB, Function Compute

### Test 71: Alibaba API Gateway and Container Registry
```
@secure /scan
API: abc123.apigateway.cn-shanghai.aliyuncs.com
Registry: registry.cn-beijing.aliyuncs.com/mycompany/app
```
**Should detect**: Alibaba API Gateway, Container Registry

### Test 72: Alibaba ACK Cluster and RAM
```
@secure /scan
Cluster: my-cluster.cs.cn-beijing.aliyuncs.com
Role: acs:ram::1234567890123456:role/MyRole
```
**Should detect**: Alibaba ACK (high), RAM role (high)

## Container Infrastructure

### Test 73: Docker Registry
```
@secure /scan Pull from mycompany.gcr.io/api-service:v1.2.3
```
**Should detect**: Docker registry URL

### Test 74: Kubernetes Cluster
```
@secure /scan Cluster at https://prod-cluster-abc123.eks.amazonaws.com
```
**Should detect**: Kubernetes cluster endpoint (high severity)

## Mixed Infrastructure

### Test 75: Complete Azure Setup
```
@secure /scan
# Production Configuration
AZURE_SUBSCRIPTION=12345678-1234-1234-1234-123456789abc
AZURE_TENANT=87654321-4321-4321-4321-cba987654321
APP_SERVICE=my-webapp.azurewebsites.net
STORAGE_ACCOUNT=companystorage
KEY_VAULT=prod-vault.vault.azure.net
SERVICE_BUS=company-sb.servicebus.windows.net
```
**Should detect**: Multiple Azure resources (subscription, tenant, services)

### Test 50: Hybrid Infrastructure
```
@secure /scan
# Hybrid architecture
Internal API: http://api.internal:8080
Azure SQL: mycompany.database.windows.net
File Share: \\fileserver\shared
AWS S3: s3://backup-bucket/
```
**Should detect**: Multiple infrastructure types (internal, Azure, on-prem, AWS)

### Test 76: Multi-Cloud Architecture
```
@secure /scan
# Multi-Cloud Setup
Azure: my-webapp.azurewebsites.net
AWS: api.execute-api.us-east-1.amazonaws.com
GCP: my-service.run.app
IBM: myapp.appdomain.cloud.net
Alibaba: data.oss-cn-shanghai.aliyuncs.com
```
**Should detect**: All 5 cloud providers

### Test 77: Complete Cloud Database Setup
```
@secure /scan
Azure SQL: myserver.database.windows.net
AWS RDS: prod.abc123.rds.amazonaws.com
GCP Cloud SQL: my-instance.sql.goog
IBM Database: mydb.databases.appdomain.cloud
Alibaba RDS: mydb.mysql.rds.aliyuncs.com
```
**Should detect**: Database endpoints from all providers (all high severity)

### Test 78: Global Kubernetes Deployment
```
@secure /scan
AWS EKS: ABC123.gr7.us-east-1.eks.amazonaws.com
GCP GKE: gke_my-project_us-central1_cluster
Azure AKS: my-cluster.azmk8s.io
IBM IKS: cluster.containers.appdomain.cloud
Alibaba ACK: cluster.cs.cn-beijing.aliyuncs.com
```
**Should detect**: K8s clusters from 5 providers (all high severity)

### Test 79: Serverless Functions Multi-Cloud
```
@secure /scan
AWS Lambda: arn:aws:lambda:us-east-1:123456:function:Process
Azure Functions: my-func.azurewebsites.net/api/process
GCP Functions: my-function.cloudfunctions.net
IBM Functions: func.functions.appdomain.cloud
Alibaba FC: 123456.cn-hangzhou.fc.aliyuncs.com
```
**Should detect**: Serverless endpoints from all providers

### Test 80: Object Storage Multi-Cloud
```
@secure /scan
AWS S3: s3://company-prod/
Azure Blob: storage.blob.core.windows.net
GCP Storage: gs://company-data/
IBM COS: s3.us-south.cloud-object-storage.appdomain.cloud
Alibaba OSS: data.oss-cn-beijing.aliyuncs.com
```
**Should detect**: Object storage from all 5 cloud providers

## Severity Testing

### Low Severity Only
```
@secure /scan Email me at test@example.com about the meeting
```
**Should detect**: Email (low severity)

### Medium Severity
```
@secure /scan Connect to 192.168.1.100 on the company.local network
```
**Should detect**: IP and internal domain (medium severity)

### High Severity
```
@secure /scan My password is "SuperSecret123!" and AWS key is AKIAIOSFODNN7EXAMPLE
```
**Should detect**: Password and AWS key (high severity)

---

## How to Use These Tests

1. Launch Extension Development Host (F5)
2. Open Chat (Ctrl+Alt+I)
3. Copy a test from above
4. Paste into Chat
5. Verify detection results

## Expected Behavior

- **High severity** items should always be detected
- **Medium severity** items detected in medium/high modes
- **Low severity** items only in low-medium modes
- **Multiple detections** should show summary with counts
- **Masked output** should hide sensitive parts

## Customization

Add your own patterns in `src/detectionPatterns.ts`:

```typescript
{
  name: 'My Custom Secret',
  pattern: /my_secret_[A-Za-z0-9]{20}/gi,
  description: 'Custom secret format',
  severity: 'high',
  category: 'credential'
}
```
