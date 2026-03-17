import { Instruction, JOB_STATUS } from '@nocobase/plugin-workflow';

export class EndPointResponseInstruction extends Instruction {
    async run(node, prevJob, processor) {
        const { httpContext } = processor.options;
        let result = processor.getParsedValue(node.config.data, node.id, processor.context);
        console.log('type: ', typeof result);

        if (httpContext) {
            if (typeof result === 'string') {
                try {
                    result = JSON.parse(result);
                } catch (e) {
                    // Not a valid JSON string, keep as is
                }
            }
            httpContext.body = result;
            if (node.config.status)
                httpContext.status = node.config.status;
        }

        return {
            status: JOB_STATUS.RESOLVED,
            result
        };
    }
}

export default EndPointResponseInstruction;
