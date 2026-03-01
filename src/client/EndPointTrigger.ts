import { Trigger } from '@nocobase/plugin-workflow/client';

export class EndPointTrigger extends Trigger {
    type = 'endpoint';
    title = 'API Endpoint';
    description = 'Expose a workflow as an API endpoint.';
    sync = true;

    useVariables(config) {
        return [
            {
                label: 'Context',
                value: '',
                children: [
                    {
                        label: 'Request Body',
                        value: 'body',
                    },
                    {
                        label: 'Query Params',
                        value: 'query',
                    },
                    {
                        label: 'URL Params',
                        value: 'params',
                    },
                    {
                        label: 'Headers',
                        value: 'headers',
                    }
                ]
            }
        ];
    }
}

export default EndPointTrigger;
