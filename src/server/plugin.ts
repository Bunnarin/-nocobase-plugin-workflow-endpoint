import { Plugin } from '@nocobase/server';
import WorkflowPlugin from '@nocobase/plugin-workflow';
import { EndPointTrigger } from './EndPointTrigger';
import { EndPointResponseInstruction } from './EndPointResponseInstruction';

export class PluginWorkflowEndpointServer extends Plugin {
  constructor(app: any, options: any) {
    super(app, options);
  }
  async load() {
    const workflowPlugin = this.pm.get(WorkflowPlugin);

    // 1. Register the trigger type
    workflowPlugin.registerTrigger(EndPointTrigger.TYPE, EndPointTrigger);

    // 2. Register the response instruction
    workflowPlugin.registerInstruction('workflow-endpoint-response', EndPointResponseInstruction);

    // 3. Define the resource for external calls
    this.app.resourceManager.define({
      name: 'workflows.endpoint',
      actions: {
        execute: async (ctx, next) => {
          const { title } = ctx.action.params;

          if (!title)
            return ctx.throw(400, 'Workflow title is required');

          // Find the active workflow with this key and type 'endpoint'
          const workflowRepo = this.db.getRepository('workflows');
          const workflow = await workflowRepo.findOne({
            filter: {
              title,
              type: 'endpoint',
              enabled: true
            }
          });

          if (!workflow)
            return ctx.throw(404, 'Workflow not found or not enabled');

          // For public endpoints, auth middleware skips the token check.
          // Manually resolve the user from the token if one is provided.
          await workflowPlugin.trigger(workflow, {
            data: {
              body: ctx.request.body,
              url: ctx.request.url,
              headers: ctx.request.headers,
              method: ctx.request.method,
            },
            user: await ctx.auth.check().catch(() => null),
            roleName: ctx.request.headers['x-role'],
          }, {
            httpContext: ctx,
            manually: true // Ensure synchronous execution if possible
          });

          ctx.body ??= { success: true };
        }
      }
    });

    this.app.acl.allow('workflows.endpoint', 'execute', 'public');
  }
}

export default PluginWorkflowEndpointServer;
