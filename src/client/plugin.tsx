import { Plugin } from '@nocobase/client';
import PluginWorkflowClient from '@nocobase/plugin-workflow/client';
import { EndPointTrigger } from './EndPointTrigger';
import { EndPointResponseInstruction } from './EndPointResponseInstruction';

export class PluginWorkflowEndpointClient extends Plugin {
  constructor(app: any, options: any) {
    super(app, options);
  }
  async load() {
    try {
      const workflowPlugin = this.pm.get(PluginWorkflowClient);
      // Register Trigger
      workflowPlugin.registerTrigger('endpoint', EndPointTrigger);
      // Register Instruction Group
      workflowPlugin.registerInstructionGroup('response', { label: 'Response' });
      // Register Instruction
      workflowPlugin.registerInstruction('workflow-endpoint-response', EndPointResponseInstruction);
    } catch (err) {
      console.error('[WorkflowEndpoint Client] Error during plugin load:', err);
      throw err;
    }
  }
}

export default PluginWorkflowEndpointClient;
