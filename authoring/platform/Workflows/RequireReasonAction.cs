using Sitecore.Diagnostics;
using Sitecore.Workflows.Simple;

namespace Project.IndustryVerticals.Workflows
{
    /// <summary>
    /// Workflow command action that blocks the command unless the user typed a reason
    /// in the workflow comment box.
    ///
    /// Put an Action item under a workflow command (for example Approve or Reject) and set its
    /// Type field to:
    ///   Project.IndustryVerticals.Workflows.RequireReasonAction, XmCloudNextJsStarter
    ///
    /// When the comment is empty or too short, the action aborts the command pipeline. The item
    /// then stays in its current state, in the same way Sitecore's own ValidatorsAction blocks an
    /// approval.
    /// </summary>
    public class RequireReasonAction
    {
        private const string CommentKey = "Comments";
        private const int MinimumLength = 5;

        public void Process(WorkflowPipelineArgs args)
        {
            Assert.ArgumentNotNull(args, nameof(args));

            string reason = args.CommentFields != null ? args.CommentFields[CommentKey] : null;

            if (!string.IsNullOrWhiteSpace(reason) && reason.Trim().Length >= MinimumLength)
            {
                return;
            }

            string commandName = args.ProcessorItem?.InnerItem?.Parent?.DisplayName ?? "this command";
            string message = string.Format(
                "A reason is required to {0} \"{1}\". Please enter at least {2} characters in the comment box.",
                commandName.ToLowerInvariant(),
                args.DataItem?.DisplayName ?? "this item",
                MinimumLength);

            Log.Warn(string.Format("[RequireReasonAction] Blocked '{0}' on {1}: no reason given.",
                commandName, args.DataItem?.Paths?.FullPath), this);

            args.AddMessage(message);
            args.AbortPipeline();
        }
    }
}
