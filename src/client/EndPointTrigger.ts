import { Trigger } from '@nocobase/plugin-workflow/client';

export class EndPointTrigger extends Trigger {
    type = 'endpoint';
    title = 'API Endpoint';
    description = 'Expose a workflow as an API endpoint.';
    sync = true;

    useVariables(config) {
        return [
            {
                label: 'Request Data',
                value: 'data',
                children: [
                    {
                        label: 'Request Body',
                        value: 'body',
                    },
                    {
                        label: 'Method',
                        value: 'method',
                    },
                    {
                        label: 'URL',
                        value: 'url',
                    },
                    {
                        label: 'Headers',
                        value: 'headers',
                    }
                ]
            },
            {
                label: 'User',
                value: 'user',
            },
            {
                label: 'Role',
                value: 'roleName',
            }
        ];
    }
}

export default EndPointTrigger;
