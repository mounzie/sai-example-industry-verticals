<#
    SkyWings Home - approval workflow (Submit -> Approve / Reject, comment optional)

    Run in SitecoreAI (XM Cloud) Content Editor > Desktop > PowerShell ISE, as an administrator.
    The script is idempotent: running it again updates the existing items instead of duplicating them.

    It creates:
      /sitecore/system/Workflows/SkyWings Home Approval
        Draft              (initial state)
          Submit           -> Awaiting Approval
        Awaiting Approval
          Approve          -> Approved
          Reject           -> Draft
        Approved           (final state: publishable)
          Auto Publish     (publishes Home + its datasources, not child pages)

    Then it attaches the workflow to /sitecore/content/industry-verticals/skywings/Home only.
    The shared Page template is not touched, so the other industry-vertical sites are unaffected.

    Every command shows a comment box (Suppress Comment = off), so reviewers are asked for a
    reason. The comment is optional.

    Optional: the same setup can be done by hand in the Content Editor; see
    skywings-home-approval-workflow.md.
#>

$ErrorActionPreference = "Stop"

# ---- Settings ---------------------------------------------------------------------------------
$WorkflowName           = "SkyWings Home Approval"
$WorkflowsRoot          = "master:/sitecore/system/Workflows"
$HomePath               = "master:/sitecore/content/industry-verticals/skywings/Home"

# $false (default, safe): versions that already exist are marked Approved, so the live Home page
#   stays publishable. The next edit in Pages creates a new version in Draft automatically.
# $true: the latest version of each language goes straight into Draft. Use this for a demo, but
#   note that Home will not publish until that version is approved.
$StartLatestVersionInDraft = $false
# -----------------------------------------------------------------------------------------------

$templates = @{
    Workflow = "System/Workflow/Workflow"
    State    = "System/Workflow/State"
    Command  = "System/Workflow/Command"
    Action   = "System/Workflow/Action"
}

function Get-OrNewItem {
    param([string]$ParentPath, [string]$Name, [string]$Template)
    $path = "$ParentPath/$Name"
    $item = Get-Item -Path $path -ErrorAction SilentlyContinue
    if ($item) {
        Write-Host "  exists   $path"
    } else {
        $item = New-Item -Path $ParentPath -Name $Name -ItemType $Template
        Write-Host "  created  $path" -ForegroundColor Green
    }
    return $item
}

function Set-ItemFields {
    param([Sitecore.Data.Items.Item]$Item, [hashtable]$Values)
    $Item.Editing.BeginEdit()
    try {
        foreach ($key in $Values.Keys) { $Item[$key] = [string]$Values[$key] }
        $Item.Editing.EndEdit() | Out-Null
    } catch {
        $Item.Editing.CancelEdit()
        throw
    }
}

Write-Host "1/3 Workflow and states"
$workflow = Get-OrNewItem $WorkflowsRoot $WorkflowName $templates.Workflow
$wfPath   = $workflow.Paths.FullPath

$draft    = Get-OrNewItem $wfPath "Draft"             $templates.State
$awaiting = Get-OrNewItem $wfPath "Awaiting Approval" $templates.State
$approved = Get-OrNewItem $wfPath "Approved"          $templates.State

Set-ItemFields $workflow @{ "Initial state" = $draft.ID.ToString() }
Set-ItemFields $draft    @{ "Final" = "" }
Set-ItemFields $awaiting @{ "Final" = "" }
Set-ItemFields $approved @{ "Final" = "1" }

Write-Host "2/3 Commands"
$submit  = Get-OrNewItem $draft.Paths.FullPath    "Submit"  $templates.Command
$approve = Get-OrNewItem $awaiting.Paths.FullPath "Approve" $templates.Command
$reject  = Get-OrNewItem $awaiting.Paths.FullPath "Reject"  $templates.Command

# "Suppress Comment" cleared = a comment box is shown (optional).
Set-ItemFields $submit  @{ "Next state" = $awaiting.ID.ToString(); "Suppress Comment" = "" }
Set-ItemFields $approve @{ "Next state" = $approved.ID.ToString(); "Suppress Comment" = "" }
Set-ItemFields $reject  @{ "Next state" = $draft.ID.ToString();    "Suppress Comment" = "" }

# Sort order: Approve before Reject in the UI.
Set-ItemFields $approve @{ "__Sortorder" = "100" }
Set-ItemFields $reject  @{ "__Sortorder" = "200" }

# Publish when approved. deep=0 = Home only (not every child page); related=1 = its datasources too.
$autoPublish = Get-OrNewItem $approved.Paths.FullPath "Auto Publish" "System/Workflow/Action"
Set-ItemFields $autoPublish @{
    "Type"       = "Sitecore.Workflows.Simple.PublishAction, Sitecore.Kernel"
    "Parameters" = "deep=0&related=1&smart=1"
}

Write-Host "3/3 Attach workflow to SkyWings Home"
$targetStateId = if ($StartLatestVersionInDraft) { $draft.ID } else { $approved.ID }
$homeVersions = Get-Item -Path $HomePath -Language *
foreach ($homeVersion in $homeVersions) {
    Set-ItemFields $homeVersion @{
        "__Default workflow" = $workflow.ID.ToString()
        "__Workflow"         = $workflow.ID.ToString()
        "__Workflow state"   = $targetStateId.ToString()
    }
    Write-Host ("  Home [{0} v{1}] -> {2}" -f $homeVersion.Language, $homeVersion.Version, (Get-Item -Path "master:" -ID $targetStateId).Name)
}

Write-Host ""
Write-Host "Done. Workflow ID: $($workflow.ID)" -ForegroundColor Green
Write-Host "Edit Home in Pages, then use Actions > Submit, then Approve or Reject (comment optional)."
