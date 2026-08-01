import { logEventFromContext } from 'corsair/core';
import { makeApiLabzRequest } from '../client';
import type { ApiLabzContext } from '..';
import type { ApiLabzOperationResponse } from './types';
import { ApiLabzOperationResponseSchema } from './types';

const APILABZ_EXECUTE_PATH = 'v1/operations/execute';

function redactOperationInput(
	operationSlug: string,
	input: Record<string, unknown>,
): Record<string, unknown> {
	if (operationSlug === 'API_LABZ_IBAN_VALIDATOR') {
		return {
			hasIban: typeof input.iban === 'string' && input.iban.length > 0,
		};
	}

	if (operationSlug === 'API_LABZ_INTEGRATE_DEAL') {
		return {
			hasDeal: typeof input.deal === 'object' && input.deal !== null,
			dealFieldCount:
				typeof input.deal === 'object' && input.deal !== null
					? Object.keys(input.deal as Record<string, unknown>).length
					: 0,
			hasSource: typeof input.source === 'string',
			dryRun: input.dryRun === true,
		};
	}

	return input;
}

/**
 * Executes one API Labz operation through the shared execute endpoint.
 */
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

	const parsedResponse = ApiLabzOperationResponseSchema.parse(response);
	await logEventFromContext(
		ctx,
		eventName,
		redactOperationInput(operationSlug, input),
		'completed',
	);
	return parsedResponse;
}
