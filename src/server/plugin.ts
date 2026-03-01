import { Plugin } from '@nocobase/server';
import WorkflowPlugin from '@nocobase/plugin-workflow';
import { EndPointTrigger } from './EndPointTrigger';
import { EndPointResponseInstruction } from './EndPointResponseInstruction';

export class PluginWorkflowEndpointServer extends Plugin {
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
          const { id: key } = ctx.action.params;

          if (!key)
            return ctx.throw(400, 'Workflow key is required');

          // Find the active workflow with this key and type 'endpoint'
          const workflowRepo = this.db.getRepository('workflows');
          const workflow = await workflowRepo.findOne({
            filter: {
              key,
              type: 'endpoint',
              enabled: true
            }
          });

          if (!workflow)
            return ctx.throw(404, 'Workflow not found or not enabled');

          // Execute the workflow synchronously
          // We pass context items so the workflow can use them
          const result = await workflowPlugin.trigger(workflow, {
            body: ctx.request.body,
            query: ctx.request.query,
            params: ctx.params,
            headers: ctx.headers
          }, {
            httpContext: ctx,
            manually: true // Ensure synchronous execution if possible
          });

          // If the workflow hasn't set the response body via 'workflow-endpoint-response' node,
          // we can return the overall workflow result or a default success message.
          if (ctx.body === undefined || ctx.body === null) {
            ctx.body = result?.execution?.result || { success: true };
          }
        }
      }
    });

    // 4. Custom friendlier route
    this.app.use(async (ctx, next) => {
      if (ctx.path.startsWith('/api/workflow-endpoint/') && (ctx.method === 'POST' || ctx.method === 'GET')) {
        const key = ctx.path.replace('/api/workflow-endpoint/', '');
        if (key) {
          ctx.action = { params: { id: key } } as any;
          return this.app.resourceManager.execute({
            resource: 'workflows.endpoint',
            action: 'execute'
          }, ctx, next);
        }
      }
      return next();
    });

    this.app.acl.allow('workflows.endpoint', 'execute', 'public');
  }
}

export default PluginWorkflowEndpointServer;
