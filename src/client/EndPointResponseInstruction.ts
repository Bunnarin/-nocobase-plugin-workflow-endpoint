import React from 'react';
import { SendOutlined } from '@ant-design/icons';
import { FormItem, Variable, InputNumber } from '@nocobase/client';
import { Instruction, useWorkflowVariableOptions, WorkflowVariableTextArea } from '@nocobase/plugin-workflow/client';

export class EndPointResponseInstruction extends Instruction {
    type = 'workflow-endpoint-response';
    title = 'Endpoint Response';
    description = 'Set the response body for the endpoint workflow.';
    group = 'response';
    icon = React.createElement(SendOutlined);

    // only show in endpoint workflow
    isAvailable = (ctx) => ctx.workflow.type === 'endpoint';

    scope = {
        useWorkflowVariableOptions,
    };

    components = {
        Variable,
        FormItem,
        InputNumber,
        WorkflowVariableTextArea,
    };

    fieldset = {
        data: {
            type: 'string',
            title: 'Response Body',
            'x-decorator': 'FormItem',
            'x-component': 'WorkflowVariableTextArea',
            'x-component-props': {
                variableOptions: '{{ useWorkflowVariableOptions }}',
                changeOnSelect: true,
            },
            description: 'The JSON body to return.'
        },
        status: {
            type: 'number',
            title: 'HTTP Status',
            'x-decorator': 'FormItem',
            'x-component': 'InputNumber',
            default: 200,
            description: 'The HTTP status code (e.g. 200, 201, 400).'
        }
    };
}

export default EndPointResponseInstruction;
