import { Plugin } from '@nocobase/client';
import PluginWorkflowClient from '@nocobase/plugin-workflow/client';
import { EndPointTrigger } from './EndPointTrigger';
import { EndPointResponseInstruction } from './EndPointResponseInstruction';

export class PluginWorkflowEndpointClient extends Plugin {
  constructor(app: any, options: any) {
    super(app, options);
    console.log('[WorkflowEndpoint Client] Plugin instantiated');
  }
  async load() {
    console.log('[WorkflowEndpoint Client] Plugin load started');
    try {
      const workflowPlugin = this.pm.get(PluginWorkflowClient);
      console.log('[WorkflowEndpoint Client] Retrieved PluginWorkflowClient:', !!workflowPlugin);

      // Register Trigger
      workflowPlugin.registerTrigger('endpoint', EndPointTrigger);
      console.log('[WorkflowEndpoint Client] Registered Trigger: endpoint');

      // Register Instruction Group
      workflowPlugin.registerInstructionGroup('response', { label: 'Response' });
      console.log('[WorkflowEndpoint Client] Registered Instruction Group: response');

      // Register Instruction
      workflowPlugin.registerInstruction('workflow-endpoint-response', EndPointResponseInstruction);
      console.log('[WorkflowEndpoint Client] Registered Instruction: workflow-endpoint-response');
      
      console.log('[WorkflowEndpoint Client] Plugin load completed successfully');
    } catch (err) {
      console.error('[WorkflowEndpoint Client] Error during plugin load:', err);
      throw err;
    }
  }
}

export default PluginWorkflowEndpointClient;
