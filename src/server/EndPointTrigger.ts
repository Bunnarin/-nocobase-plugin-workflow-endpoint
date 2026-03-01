import { Trigger } from '@nocobase/plugin-workflow';

export class EndPointTrigger extends Trigger {
    static TYPE = 'endpoint';
    sync = true;

    on(workflow) {
        // We don't need to do anything specific when it's on, 
        // as the execution is handled by the API call.
    }

    off(workflow) {
        // No specific cleanup needed.
    }
}

export default EndPointTrigger;
