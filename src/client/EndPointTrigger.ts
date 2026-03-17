import { Trigger, getCollectionFieldOptions, useGetDataSourceCollectionManager } from '@nocobase/plugin-workflow/client';
import { useCompile } from '@nocobase/client';

export class EndPointTrigger extends Trigger {
    type = 'endpoint';
    title = 'API Endpoint';
    description = 'Expose a workflow as an API endpoint.';
    sync = true;

    useVariables(config, options) {
        const compile = useCompile();
        const collectionManager = useGetDataSourceCollectionManager('main');

        const userFields = getCollectionFieldOptions({
            appends: ['user', 'user.roles'],
            ...options,
            fields: [
                {
                    collectionName: 'users',
                    name: 'user',
                    type: 'hasOne',
                    target: 'users',
                    uiSchema: {
                        title: 'User',
                    },
                },
                {
                    name: 'roleName',
                    uiSchema: {
                        title: 'Role',
                    },
                },
            ],
            compile,
            collectionManager,
        });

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
            ...userFields
        ];
    }
}

export default EndPointTrigger;
