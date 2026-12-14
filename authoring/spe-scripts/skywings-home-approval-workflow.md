# SkyWings Home: approval workflow

An approval workflow for the SkyWings **Home** page. An editor submits changes, and a reviewer
approves or rejects them with a reason. It follows the SitecoreAI workflow cookbook:
<https://doc.sitecore.com/sai/en/developers/sitecoreai/content-modeling-and-presentation/workflow/workflow-cookbook.html>

```
SkyWings Home Approval
├── Draft  (initial)
│   └── Submit ─────────────► Awaiting Approval
├── Awaiting Approval
│   ├── Approve ────────────► Approved   [Require Reason]
│   └── Reject  ────────────► Draft      [Require Reason]
└── Approved  (final, publishable)
```

| Piece | Where | What it does |
|---|---|---|
| Workflow, states and commands | `/sitecore/system/Workflows/SkyWings Home Approval` | Created by `skywings-home-approval-workflow.ps1`. **Suppress Comment** is off on every command, so the comment box always appears. |
| `RequireReasonAction` | `authoring/platform/Workflows/RequireReasonAction.cs` | Action under Approve and Reject. It aborts the command when the comment is empty or under 5 characters, so a reason is mandatory, not just offered. |
| Assignment | `/sitecore/content/industry-verticals/skywings/Home` | `__Default workflow`, `__Workflow` and `__Workflow state` are set on the Home item only. The shared `Page` template is unchanged, so other sites are not affected. |

## Set it up

1. **Deploy the code.** Deploy this branch to your SitecoreAI environment, so the `platform`
   project with `RequireReasonAction` is built into the CM.
2. **Run the script.** In the Content Editor, go to **Desktop > PowerShell ISE**, open or paste
   `skywings-home-approval-workflow.ps1`, and run it as an administrator. It is idempotent.
   - Existing Home versions are marked **Approved**, so the live page stays publishable. The next
     edit in Pages creates a new version in **Draft**.
   - For a demo where Home starts in Draft straight away, set `$StartLatestVersionInDraft = $true`.
3. **Optional: serialize it.** Add the include below to `authoring/items/industry-verticals/common/common.module.json`,
   then run `dotnet sitecore ser pull` and commit the YAML. Pull **before** the next deployment:
   with an include and no YAML on disk, a push can delete the workflow.

   ```json
   {
     "name": "workflowSkyWingsHomeApproval",
     "path": "/sitecore/system/Workflows/SkyWings Home Approval",
     "allowedPushOperations": "CreateUpdateAndDelete"
   }
   ```

## Use it in Pages

1. Open SkyWings **Home** in Pages and make an edit. The page is now in **Draft**.
2. Click **Actions > Submit** and add a comment. The page moves to **Awaiting Approval**.
3. The reviewer opens Home, or the **Workbox**, and clicks **Approve** or **Reject**, typing the
   reason in **Comment**.
   - With no reason, the command is blocked and the page stays in Awaiting Approval.
   - **Approve** moves the page to **Approved**, ready to publish.
   - **Reject** sends it back to **Draft** with the reason saved in the workflow history.
4. To see who did what and why, open **Review > History** in the Content Editor, or **More** in the Workbox.

## Notes

- **Restrict reviewers:** to stop authors approving their own work, remove `Workflow Command Execute`
  on the **Approve** and **Reject** items for the authors' role. See *Hide a command for certain
  users* in the cookbook.
- **Auto publish:** to publish on approval, add an Action under **Approved** with Type
  `Sitecore.Workflows.Simple.PublishAction, Sitecore.Kernel` and Parameters `deep=0&smart=1`.
- **No SPE actions here:** SPE script actions don't run when commands are executed from Pages, so
  the reason check is a compiled .NET action.
