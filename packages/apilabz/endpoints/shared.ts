import { logEventFromContext } from 'corsair/core';
import { makeApiLabzRequest } from '../client';
import type { ApiLabzContext } from '..';
import type { ApiLabzOperationResponse } from './types';
import { ApiLabzOperationResponseSchema } from './types';

const APILABZ_EXECUTE_PATH = 'v1/operations/execute';

export async function executeApiLabzOperation(
	ctx: ApiLabzContext,
	eventName: string,
	operationSlug: string,
	input: Record<string, unknown>,
): Promise<ApiLabzOperationResponse> {
	const response = await makeApiLabzRequest<ApiLabzOperationResponse>(
		APILABZ_EXECUTE_PATH,
		ctx.key,
		{
			method: 'POST',
			body: {
				operation: operationSlug,
				input,
			},
		},
	);

	await logEventFromContext(ctx, eventName, input, 'completed');
	return ApiLabzOperationResponseSchema.parse(response);
}
