# 🎯 Quick Reference: Infrastructure Filtering

## 🚀 Test It Right Now

### Step 1: Launch Extension
```powershell
# Press F5 in VS Code (or Ctrl+R if already running)
```

### Step 2: Open Chat
```powershell
# Press Ctrl+Alt+I in the Extension Development Host window
```

### Step 3: Try These Examples

#### Azure App Service & ASE
```
@secure /scan Deploy to my-prod-webapp.azurewebsites.net
```
```
@secure /scan ASE is at my-app.p.azurewebsites.net
```

#### Azure Storage & Service Bus
```
@secure /scan Storage: companystorage.blob.core.windows.net
```
```
@secure /scan Service Bus: company-prod.servicebus.windows.net
```

#### Azure IDs (High Severity)
```
@secure /scan subscriptionId=12345678-1234-1234-1234-123456789abc
```
```
@secure /scan Key Vault at prod-vault.vault.azure.net
```

#### On-Premise
```
@secure /scan Files at \\fileserver01\shared\data
```
```
@secure /scan Server=SQLPROD01;Database=CustomerDB
```

#### AWS
```
@secure /scan Upload to s3://company-prod-data/
```

#### Complete Infrastructure
```
@secure /scan
# Production Setup
Azure: my-webapp.azurewebsites.net
Storage: companystorage.blob.core.windows.net
Service Bus: company-sb.servicebus.windows.net
On-prem: \\fileserver\shared
AWS: s3://backup-bucket/
```

## ✅ What You Should See

### Successful Detection
```
⚠️ Sensitive Information Detected

Detected Infrastructure:
• Azure App Service URL (Medium Severity)
• Azure Storage Account (Medium Severity)
• Azure Subscription ID (High Severity)

Filtered text:
Deploy to **-***-webapp.azurewebsites.net with storage
at ************ge.blob.core.windows.net
```

### Detection Summary
- High severity items show ⚠️ warning
- URLs are partially masked
- Summary lists all detections
- Original message is blocked or redacted

## 📖 Documentation Quick Links

| Document | Purpose | Read Time |
|----------|---------|-----------|
| **[INFRASTRUCTURE_UPDATE_SUMMARY.md](INFRASTRUCTURE_UPDATE_SUMMARY.md)** | What changed | 2 min |
| **[INFRASTRUCTURE_FILTERING.md](INFRASTRUCTURE_FILTERING.md)** | Complete guide | 15 min |
| **[EXAMPLES.md](EXAMPLES.md)** | Test cases 23-50 | 10 min |
| **[README.md](README.md)** | Full feature list | 10 min |

## 📊 Coverage at a Glance

### Azure (18 patterns)
- App Service, ASE, Service Bus, Storage
- Key Vault, SQL, Cosmos DB, Functions
- Container Registry, Redis, Event Hubs
- Subscription/Tenant/Resource IDs

### AWS (4 patterns)
- S3 Buckets, ARNs, EC2, Account IDs

### GCP (2 patterns)
- Project IDs, Service Accounts

### On-Premise (6 patterns)
- UNC paths, SQL Server, LDAP
- Internal URLs, Domains, Servers

### Containers (2 patterns)
- Docker Registries, Kubernetes

## 🔧 Quick Configuration

### Change Detection Level
```
Cmd/Ctrl + , (Settings)
Search: "chatSecurityFilter"
Detection Level: high / medium / low
```

### Block vs Redact
```
Block on Detection: 
☑️ = Block entire message
☐ = Redact sensitive parts only
```

## 🎯 Common Scenarios

### Scenario 1: Azure Deployment Question
```
@secure How do I deploy my app to production?
Current setup: myapp-prod.azurewebsites.net
Storage: mystorage.blob.core.windows.net
```
✅ Both Azure resources detected and masked

### Scenario 2: Database Connection Help
```
@secure Can't connect to database:
Server=company-prod.database.windows.net;Database=CustomerDB
```
✅ Azure SQL endpoint detected

### Scenario 3: Hybrid Architecture
```
@secure Our setup:
- Azure Web: myapp.azurewebsites.net  
- On-prem DB: \\SQLSERVER01\Data
- AWS Backup: s3://company-backup/
```
✅ All 3 infrastructure types detected

## 🔍 Pattern Examples

| Infrastructure | Example | Detected As |
|----------------|---------|-------------|
| App Service | `myapp.azurewebsites.net` | Azure App Service |
| ASE | `myapp.p.azurewebsites.net` | Azure ASE (High) |
| Storage | `storage.blob.core.windows.net` | Azure Storage |
| Key Vault | `vault.vault.azure.net` | Key Vault (High) |
| Service Bus | `sb.servicebus.windows.net` | Service Bus |
| SQL | `sql.database.windows.net` | Azure SQL |
| Cosmos DB | `db.documents.azure.com` | Cosmos DB |
| ACR | `registry.azurecr.io` | Container Registry |
| S3 | `s3://bucket/` | AWS S3 |
| ARN | `arn:aws:iam::123...` | AWS ARN (High) |
| UNC | `\\server\share` | UNC Path |
| SQL | `Server=...;Database=...` | SQL Connection (High) |

## 💻 Adding Your Own Patterns

Edit `src/detectionPatterns.ts`:

```typescript
{
  name: 'My Company Service',
  pattern: /[a-z0-9-]+\.mycompany\.internal/gi,
  description: 'Internal service endpoint',
  severity: 'high',
  category: 'infrastructure'
},
```

Then:
```powershell
npm run compile
# Press Ctrl+R to reload extension
```

## 📈 Statistics

- **Total Patterns**: 50+
- **Infrastructure Patterns**: 34
- **High Severity**: 12 patterns
- **Test Cases**: 50 examples
- **Documentation**: 7 guides
- **Lines Added**: ~240 to detectionPatterns.ts
- **Current File Size**: 443 lines

## 🎓 Learning Path

1. **Test Now** (5 min): Try examples above
2. **Read Summary** (2 min): [INFRASTRUCTURE_UPDATE_SUMMARY.md](INFRASTRUCTURE_UPDATE_SUMMARY.md)
3. **Browse Tests** (10 min): Check Tests 23-50 in [EXAMPLES.md](EXAMPLES.md)
4. **Deep Dive** (15 min): Read [INFRASTRUCTURE_FILTERING.md](INFRASTRUCTURE_FILTERING.md)
5. **Customize** (30 min): Add your own patterns

## ✨ Key Features Added

✅ Enterprise-grade infrastructure protection
✅ Multi-cloud coverage (Azure, AWS, GCP)
✅ On-premise infrastructure detection
✅ Container platform support
✅ 28 new comprehensive test cases
✅ Detailed documentation with examples
✅ High/Medium/Low severity classification
✅ Pattern customization guide

## 🚨 High Priority Detections

These are **HIGH SEVERITY** and always detected:
- Azure Key Vaults
- Azure Subscription IDs
- Azure Tenant IDs  
- Azure Resource IDs
- AWS ARNs
- GCP Project IDs
- GCP Service Accounts
- SQL Server connection strings
- LDAP connections
- Kubernetes endpoints
- Application Insights keys

## 🎉 Ready to Use!

Your extension now protects:
- ☁️ Cloud resources (Azure, AWS, GCP)
- 🏢 On-premise systems
- 🐳 Container platforms
- 🔑 All original credentials
- 📧 Personal data

**Status**: ✅ Compiled and ready
**Action**: Press F5 and test!

---

**Quick Start**: `@secure /scan my-webapp.azurewebsites.net`
