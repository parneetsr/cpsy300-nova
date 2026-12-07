
# Phase 3 — Teardown Runbook

## Team Information

- Team: NOVA 4821
- Members: Parneet Kaur, Sehaj and Heer
- Course: CPSY300 — Cloud Computing
- Institution: SAIT

## Before Teardown

Execute this runbook only after the live presentation
has been completed.

Save all required screenshots, cost estimates and
project evidence before deleting any resources.

Use Azure Cloud Shell (Bash) in the correct subscription.

## Block B — Azure Teardown

```bash
RG=cpsy300-nova-rg
APP=fn-recipes-nova-4821
CA=cpsy300-nova-standard-app
LANGRES=lang-recipes-nova-4821

# 1. AI Language: identify region, delete and purge
LANG_LOC=$(az cognitiveservices account show -g $RG -n $LANGRES --query location -o tsv)

az cognitiveservices account delete -g $RG -n $LANGRES

az cognitiveservices account purge -g $RG -n $LANGRES -l $LANG_LOC

# 2. Key Vault — not applicable; bonus not implemented

# 3. Delete the project resource group
az group delete -n $RG --yes

# 4. Verify teardown — Screenshot 9
az group list -o table

az cognitiveservices account list-deleted -o table
```

## Command Explanations

| Command | Purpose |
|---|---|
| RG | Identifies the project resource group. |
| APP | Identifies the project Function App. |
| CA | Identifies the active Container App. |
| LANGRES | Identifies the Azure AI Language resource. |
| LANG_LOC | Retrieves the Language resource region before deletion. |
| az cognitiveservices account delete | Deletes the Azure AI Language resource. |
| az cognitiveservices account purge | Permanently removes the soft-deleted Language resource. |
| az group delete | Deletes the project resource group and its remaining resources. |
| az group list | Verifies that the project resource group no longer exists. |
| az cognitiveservices account list-deleted | Verifies that the deleted Language resource has been purged. |

## Resources Removed

Deleting the project resource group removes its
remaining project resources, including:

- Azure Function App
- Azure Container Registry
- Original Container App: cpsy300-nova-app
- Active Container App: cpsy300-nova-standard-app
- Original environment: cpsy300-nova-env
- Additional environment: cpsy300-nova-standard-env
- Authentication environment: cpsy300-nova-auth-env
- Azure Cosmos DB account and stored reviews
- Project storage accounts
- Azure Service Bus namespace and queues
- Application Insights component
- Project Log Analytics workspace
- GitHub Actions managed identity
- Project App Service Plan
- Other resources within the project resource group

## GitHub OAuth Application Cleanup

After the Azure teardown:

1. Sign in to GitHub as the project host.
2. Open Settings.
3. Select Developer settings.
4. Select OAuth Apps.
5. Open cpsy300-nova-signin.
6. Select Delete application.
7. Confirm the deletion.
8. Capture Screenshot 10 showing the OAuth Apps list
   without the project application.

## Resources to Preserve

Do not delete:

- The GitHub repository, cpsy300-nova.
- Unrelated Azure resource groups.
- LogAnalyticsDefaultResources groups.
- DefaultResourceGroup-CCAN and its default workspace.

The repository is retained as portfolio evidence.

The Application Insights default workspace is outside
the project resource group. Application trace logs
containing reviewer usernames have a configured
retention period of 90 days and may remain until
that retention period expires.

## Mandatory Teardown Evidence

### Screenshot 9 — Azure Teardown

Capture the Azure Cloud Shell output showing:

- The project resource group is absent.
- The project Language resource is absent from
  the soft-deleted resources list.

### Screenshot 10 — GitHub OAuth Deletion

Capture the GitHub OAuth Apps list showing that
cpsy300-nova-signin has been removed.

## Completion Checklist

- [ ] Live presentation completed.
- [ ] Project evidence saved.
- [ ] Cost estimate exported.
- [ ] Azure AI Language deleted and purged.
- [ ] Project resource group deleted.
- [ ] Azure teardown verified.
- [ ] Screenshot 9 captured.
- [ ] GitHub OAuth application deleted.
- [ ] Screenshot 10 captured.
- [ ] GitHub repository preserved.

## Reference

CPSY300 Project Phase 3 Commands — Block B.
CPSY300 Project Phase 3 Brief — Steps 12 and 13.
