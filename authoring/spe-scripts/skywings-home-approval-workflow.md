# SkyWings Home: approval workflow

An approval workflow for the SkyWings **Home** page. An editor submits changes, and a reviewer
approves or rejects them, with an optional comment giving the reason. No code is needed.
It follows the SitecoreAI workflow cookbook:
<https://doc.sitecore.com/sai/en/developers/sitecoreai/content-modeling-and-presentation/workflow/workflow-cookbook.html>

```
SkyWings Home Approval
├── Draft  (initial)
│   └── Submit ─────────────► Awaiting Approval
├── Awaiting Approval
│   ├── Approve ────────────► Approved
│   └── Reject  ────────────► Draft
└── Approved  (final, publishable)
    └── Auto Publish  (Home + its datasources)
```

## Set it up in the Content Editor

Sign in as an administrator.

1. **Create the workflow.** Right-click `/sitecore/system/Workflows`, choose **Insert → Workflow**,
   and name it `SkyWings Home Approval`.
2. **Add the states.** Right-click the workflow and choose **Insert → State**, three times:
   - `Draft`
   - `Awaiting Approval`
   - `Approved`. Tick **Final** on this one.

   Then select the workflow and set **Initial state** to `Draft`.
3. **Add the commands.** Right-click a state and choose **Insert → Command**:

   | Under state | Command | Next state | Suppress Comment |
   |---|---|---|---|
   | Draft | `Submit` | Awaiting Approval | unticked |
   | Awaiting Approval | `Approve` | Approved | unticked |
   | Awaiting Approval | `Reject` | Draft | unticked |

   Leaving **Suppress Comment** unticked shows a comment box where the reviewer can give a reason.
   The comment is optional.
4. **Publish on approval.** Right-click **Approved**, choose **Insert → Action**, name it
   `Auto Publish`, and set:
   - **Type** = `Sitecore.Workflows.Simple.PublishAction, Sitecore.Kernel`
   - **Parameters** = `deep=0&related=1&smart=1`. `deep=0` publishes Home only, not every child
     page, and `related=1` also publishes its datasources.
5. **Attach the workflow to SkyWings Home only.**
   1. Open `/sitecore/content/industry-verticals/skywings/Home`.
   2. Turn on **View → Standard fields**.
   3. In the **Workflow** section, set:
      - **Default workflow** = `SkyWings Home Approval`
      - **Workflow** = `SkyWings Home Approval`
      - **State** = `Approved`. This keeps the live page publishable, and the next edit creates a
        new Draft version.
   4. Save.

   Don't set this on the shared `Page` template's Standard Values: the other sites use that
   template too.

**Shortcut:** `skywings-home-approval-workflow.ps1` makes the same setup in one run. In the
Content Editor, go to **Desktop → PowerShell ISE**, paste the script and click **Execute**. You
can run it more than once safely.

## Use it in Pages

1. Open SkyWings **Home** in Pages and make an edit. The page is now in **Draft**.
2. Click **Actions → Submit**. The page moves to **Awaiting Approval**.
3. The reviewer clicks **Approve** or **Reject** and can type a reason in **Comment**.
   - **Approve** moves the page to **Approved** and publishes it automatically.
   - **Reject** sends it back to **Draft**.
4. To see who did what and why, select Home in the Content Editor and open **Review → History**.

## Optional

- **Save it in the repo:** add this include to `authoring/items/industry-verticals/common/common.module.json`,
  run `dotnet sitecore ser pull`, and commit the YAML. Pull **before** the next deployment: with an
  include and no YAML on disk, a push can delete the workflow.

  ```json
  {
    "name": "workflowSkyWingsHomeApproval",
    "path": "/sitecore/system/Workflows/SkyWings Home Approval",
    "allowedPushOperations": "CreateUpdateAndDelete"
  }
  ```
- **Limit who can approve:** remove the `Workflow Command Execute` right on **Approve** and
  **Reject** for the authors' role.
