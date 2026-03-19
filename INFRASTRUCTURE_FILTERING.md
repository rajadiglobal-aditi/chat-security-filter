# 🏗️ Infrastructure Filtering Guide

## Overview

The Chat Security Filter now includes comprehensive infrastructure detection to protect your cloud and on-premise infrastructure details from accidental exposure to AI models.

## 🎯 What's Protected

### Azure Infrastructure (18 patterns)

| Resource Type | Example | Severity | Pattern Matches |
|---------------|---------|----------|-----------------|
| **App Service** | `my-app.azurewebsites.net` | Medium | Any *.azurewebsites.net URL |
| **App Service Environment** | `my-app.p.azurewebsites.net` or `ASE-Production` | High | ASE URLs and naming patterns |
| **Service Bus** | `company-sb.servicebus.windows.net` | Medium | Service Bus namespaces |
| **Storage Account** | `companystorage.blob.core.windows.net` | Medium | Blob, table, queue, file endpoints |
| **Storage Account Name** | `AccountName=mystorageacct` | Medium | Storage account names in config |
| **Key Vault** | `prod-vault.vault.azure.net` | High | Key Vault URLs |
| **SQL Server** | `myserver.database.windows.net` | Medium | Azure SQL endpoints |
| **Cosmos DB** | `mydb.documents.azure.com` | Medium | Cosmos DB endpoints |
| **Function App** | `my-function.azurewebsites.net/api/process` | Medium | Function endpoints |
| **Event Hub** | `company-eventhub.servicebus.windows.net/hub` | Medium | Event Hub paths |
| **Redis Cache** | `myredis.redis.cache.windows.net` | Medium | Redis endpoints |
| **Container Registry** | `myregistry.azurecr.io` | Medium | ACR URLs |
| **Resource ID** | `/subscriptions/{guid}/resourceGroups/...` | High | Full Azure resource paths |
| **Subscription ID** | `subscriptionId=12345678-...` | High | Subscription GUIDs |
| **Tenant ID** | `tenantId=87654321-...` | High | Tenant/Directory IDs |
| **Application Insights** | `InstrumentationKey=abcd1234-...` | High | Instrumentation Keys |

### AWS Infrastructure (4 patterns)

| Resource Type | Example | Severity | Pattern Matches |
|---------------|---------|----------|-----------------|
| **S3 Bucket** | `s3://my-bucket/` or `bucket.s3.amazonaws.com` | Medium | S3 URLs and paths |
| **ARN** | `arn:aws:iam::123456789012:role/MyRole` | High | Amazon Resource Names |
| **EC2 Instance** | `i-0123456789abcdef0` | Medium | Instance IDs |
| **Account ID** | In ARNs and configs | Medium | 12-digit AWS account numbers |

### GCP Infrastructure (2 patterns)

| Resource Type | Example | Severity | Pattern Matches |
|---------------|---------|----------|-----------------|
| **Project ID** | `projectId=my-prod-project-12345` | High | GCP project identifiers |
| **Service Account** | `service@my-project.iam.gserviceaccount.com` | High | Service account emails |

### On-Premise Infrastructure (6 patterns)

| Resource Type | Example | Severity | Pattern Matches |
|---------------|---------|----------|-----------------|
| **UNC Path** | `\\fileserver01\shared\data` | Medium | Network file paths |
| **Server Name** | `server=SQLSERVER01` | Medium | Server/hostname configurations |
| **SQL Server Connection** | `Data Source=SERVER;Initial Catalog=DB` | High | On-prem SQL connection strings |
| **Internal URL with Port** | `http://api.internal:8080` | Medium | Private network URLs |
| **LDAP** | `ldap://dc01.company.local:389/...` | High | LDAP connection strings |
| **Windows Domain** | `domain=CONTOSO` | Medium | Active Directory domains |

### Container & Kubernetes (2 patterns)

| Resource Type | Example | Severity | Pattern Matches |
|---------------|---------|----------|-----------------|
| **Docker Registry** | `mycompany.gcr.io/api:latest` | Medium | Container registry URLs |
| **Kubernetes Cluster** | `https://cluster.eks.amazonaws.com` | High | K8s cluster endpoints |

### Network Infrastructure (2 patterns)

| Resource Type | Example | Severity | Pattern Matches |
|---------------|---------|----------|-----------------|
| **IPv4 Address** | `192.168.1.100` | Medium | All IPv4 addresses |
| **Internal Domain** | `server.corp` or `api.internal` | Medium | .local, .internal, .corp, .lan |

## 📊 Detection Summary

- **Total Infrastructure Patterns**: 34+
- **High Severity**: 12 patterns (Key Vaults, Subscriptions, ARNs, etc.)
- **Medium Severity**: 22 patterns (App Services, Storage, databases, etc.)
- **Coverage**: Azure, AWS, GCP, On-Premise, Container platforms

## 🧪 Testing Infrastructure Detection

### Quick Tests

```bash
# Azure App Service
@secure /scan Deploy to my-webapp.azurewebsites.net

# Azure Storage
@secure /scan Files at companystorage.blob.core.windows.net

# Azure Subscription
@secure /scan subscriptionId=12345678-1234-1234-1234-123456789abc

# AWS S3
@secure /scan Upload to s3://company-prod-data/

# AWS ARN
@secure /scan arn:aws:iam::123456789012:role/MyRole

# On-Premise
@secure /scan \\fileserver01\department\shared

# SQL Server
@secure /scan Server=SQLSERVER01;Database=ProductionDB
```

### Complete Test Scenarios

See **EXAMPLES.md** for 50+ comprehensive test cases including:
- Tests 23-35: Azure infrastructure (13 examples)
- Tests 36-41: On-premise infrastructure (6 examples)
- Tests 42-44: AWS infrastructure (3 examples)
- Tests 45-46: GCP infrastructure (2 examples)
- Tests 47-48: Container infrastructure (2 examples)
- Tests 49-50: Mixed/hybrid scenarios (2 examples)

## ⚙️ Configuration

### Severity Levels

Control what infrastructure details are detected:

```typescript
// Settings.json
{
  "chatSecurityFilter.detectionLevel": "medium"
}
```

**Detection Levels:**
- **high**: Only critical infrastructure (Key Vaults, Subscriptions, ARNs, LDAP)
- **medium** (default): High + medium severity (App Services, Storage, databases)
- **low**: All patterns including IP addresses and internal domains

### Redaction Modes

```typescript
{
  "chatSecurityFilter.blockOnDetection": false  // Redact instead of block
}
```

**Modes:**
- **Block**: Prevents message from being sent
- **Redact**: Masks sensitive parts while allowing message through

### Examples of Redaction

Original:
```
Deploy to my-webapp-prod.azurewebsites.net with 
storage at companystorage.blob.core.windows.net
```

Redacted:
```
Deploy to my-***-prod.azurewebsites.net with 
storage at com************ge.blob.core.windows.net
```

## 🔍 How It Works

### Detection Pipeline

```
User Message
    ↓
Pattern Matching (Regex)
    ↓
Infrastructure Match Found
    ↓
Severity Check (High/Medium/Low)
    ↓
Action (Block or Redact)
    ↓
Notify User
```

### Pattern Architecture

All patterns defined in `src/detectionPatterns.ts`:

```typescript
{
  name: 'Azure App Service Name',
  pattern: /\b[a-z0-9-]{3,}\.azurewebsites\.net\b/gi,
  description: 'Azure App Service URL detected',
  severity: 'medium',
  category: 'infrastructure'
}
```

## 🎨 Customization

### Add Your Own Infrastructure Patterns

Edit `src/detectionPatterns.ts`:

```typescript
export const DETECTION_PATTERNS: DetectionPattern[] = [
  // ... existing patterns ...
  
  // Add your custom pattern
  {
    name: 'Company Internal API',
    pattern: /https?:\/\/api\.mycompany\.internal:[0-9]+/gi,
    description: 'Internal API endpoint detected',
    severity: 'high',
    category: 'infrastructure'
  },
  
  {
    name: 'Custom Cloud Service',
    pattern: /[a-z0-9-]+\.custom-cloud\.com/gi,
    description: 'Custom cloud service endpoint',
    severity: 'medium',
    category: 'infrastructure'
  }
];
```

### Common Pattern Formulas

**Azure Service Pattern:**
```typescript
pattern: /\b[a-z0-9-]{3,}\.YOUR-SERVICE\.windows\.net\b/gi
```

**AWS Resource Pattern:**
```typescript
pattern: /\bYOUR-PREFIX-[a-z0-9-]+\.amazonaws\.com\b/gi
```

**Internal Domain Pattern:**
```typescript
pattern: /\b[a-z0-9-]+\.YOUR-DOMAIN\.(com|net|local)\b/gi
```

**Resource ID Pattern:**
```typescript
pattern: /resource_id[\s]*[:=][\s]*['\"]?([a-zA-Z0-9\/-]+)['\"]?/gi
```

## 📈 Use Cases

### 1. Protecting Production Resources

**Scenario**: Developer asks AI about production deployment

```
User: How do I deploy to production?
AI: What's your app service name?
User: It's company-prod-webapp.azurewebsites.net
```

☣️ **EXPOSED**: Production App Service name leaked to AI model

✅ **PROTECTED**: Extension detects and masks before sending

### 2. Infrastructure Code Review

**Scenario**: Asking AI to review IaC code

```
@secure Review this Bicep code:
resource webapp 'Microsoft.Web/sites@2022-03-01' = {
  name: 'company-prod-webapp'
  location: 'eastus'
  properties: {
    serverFarmId: '/subscriptions/12345678-1234-1234.../resourceGroups/...'
  }
}
```

✅ **DETECTED**: Subscription ID, resource paths masked

### 3. Connection String Safety

**Scenario**: Debugging connection issues

```
User: Why can't I connect?
@secure /scan Server=prod-sql.database.windows.net;Database=CustomerDB;User=admin;Password=P@ssw0rd
```

✅ **DETECTED**: Azure SQL endpoint, credentials detected

### 4. Hybrid Architecture Discussion

**Scenario**: Explaining hybrid setup to AI

```
@secure Our architecture:
- Azure: company-webapp.azurewebsites.net
- On-prem DB: \\SQLSERVER01\Databases
- File share: \\fileserver.corp\shared
- AWS backup: s3://company-backup
```

✅ **DETECTED**: All infrastructure components identified

## 🔒 Security Best Practices

### What to Protect

**Always protect:**
- ✅ Subscription IDs and Tenant IDs
- ✅ Resource IDs with full paths
- ✅ Key Vault URLs
- ✅ Connection strings
- ✅ AWS ARNs with account numbers
- ✅ Service principal names
- ✅ UNC paths to sensitive shares
- ✅ Production resource names

**Consider protecting:**
- ⚠️ Development/test resource names
- ⚠️ Public-facing URLs (if they reveal architecture)
- ⚠️ IP addresses (especially private ranges)
- ⚠️ Internal domain naming patterns

**Usually safe:**
- ℹ️ Generic service types (e.g., "Azure App Service")
- ℹ️ Public documentation URLs
- ℹ️ Anonymous example patterns

### Defense in Depth

**Layer 1**: This extension (Pre-AI filtering)  
**Layer 2**: Network policies (Restrict AI model access)  
**Layer 3**: Access controls (RBAC, IAM)  
**Layer 4**: Monitoring (Audit logs, anomaly detection)

## 📚 Related Documentation

- **[README.md](README.md)**: Full feature list and installation
- **[EXAMPLES.md](EXAMPLES.md)**: 50+ test cases
- **[QUICKSTART.md](QUICKSTART.md)**: 5-minute setup guide
- **[DEVELOPMENT.md](DEVELOPMENT.md)**: TypeScript guide for Java/Python/Go devs

## 🤝 Contributing Patterns

Have infrastructure patterns to add? Consider:

1. **Specificity**: Pattern should uniquely identify the resource type
2. **False Positives**: Avoid matching common words/patterns
3. **Performance**: Use efficient regex (avoid catastrophic backtracking)
4. **Severity**: Assign appropriate risk level
5. **Testing**: Add test case to EXAMPLES.md

### Pattern Submission Checklist

- [ ] Pattern is specific to infrastructure
- [ ] Tested against positive and negative cases
- [ ] Appropriate severity assigned
- [ ] Description is clear
- [ ] Example added to EXAMPLES.md
- [ ] No false positives on common text

## 🎯 Roadmap

Future infrastructure detection enhancements:

- [ ] Oracle Cloud Infrastructure (OCI) patterns
- [ ] Alibaba Cloud patterns
- [ ] IBM Cloud patterns
- [ ] DigitalOcean resources
- [ ] Heroku app names
- [ ] Cloudflare resources
- [ ] Content Delivery Networks (CDN)
- [ ] IoT device endpoints
- [ ] Machine learning model endpoints

---

**🛡️ Stay Secure**: Infrastructure details are as sensitive as credentials. Protect them before they reach AI models!
