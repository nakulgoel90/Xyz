import { logEventFromContext } from 'corsair/core';
import { makeApiLabzRequest } from './client';
import { Airtable, Deals, Iban, Trello } from './endpoints';

jest.mock('corsair/core', () => ({
	logEventFromContext: jest.fn().mockResolvedValue(undefined),
}));

jest.mock('./client', () => ({
	makeApiLabzRequest: jest.fn(),
}));

const mockRequest = jest.mocked(makeApiLabzRequest);
const mockLog = jest.mocked(logEventFromContext);

type AnyEndpoint = (ctx: unknown, input: unknown) => Promise<unknown>;

function createContext() {
	return {
		key: 'test-api-key',
		options: {
			authType: 'api_key' as const,
		},
	};
}

describe('ApiLabz endpoint routing', () => {
	beforeEach(() => {
		jest.clearAllMocks();
		mockRequest.mockResolvedValue({
			success: true,
			data: { ok: true },
		});
	});

	const cases: Array<{
		name: string;
		fn: AnyEndpoint;
		input: Record<string, unknown>;
		eventName: string;
		operationSlug: string;
	}> = [
		{
			name: 'deals.integrate',
			fn: Deals.integrate as AnyEndpoint,
			input: {
				deal: {
					id: 'deal-1',
					amount: 1000,
				},
			},
			eventName: 'apilabz.deals.integrate',
			operationSlug: 'API_LABZ_INTEGRATE_DEAL',
		},
		{
			name: 'airtable.listTables',
			fn: Airtable.listTables as AnyEndpoint,
			input: {
				baseId: 'app123',
			},
			eventName: 'apilabz.airtable.listTables',
			operationSlug: 'API_LABZ_LIST_TABLES',
		},
		{
			name: 'trello.aiSearchEngine',
			fn: Trello.aiSearchEngine as AnyEndpoint,
			input: {
				query: 'bug reports from last week',
				limit: 5,
			},
			eventName: 'apilabz.trello.aiSearchEngine',
			operationSlug: 'API_LABZ_TRELLO_AI_SEARCH_ENGINE',
		},
		{
			name: 'iban.validate',
			fn: Iban.validate as AnyEndpoint,
			input: {
				iban: 'DE89370400440532013000',
			},
			eventName: 'apilabz.iban.validate',
			operationSlug: 'API_LABZ_IBAN_VALIDATOR',
		},
	];

	it.each(cases)(
		'$name routes through API_LABZ execute',
		async ({ fn, input, eventName, operationSlug }) => {
			const ctx = createContext();
			await fn(ctx, input);

			expect(mockRequest).toHaveBeenCalledWith(
				'v1/operations/execute',
				'test-api-key',
				{
					method: 'POST',
					body: {
						operation: operationSlug,
						input,
					},
				},
			);
			expect(mockLog).toHaveBeenCalledWith(ctx, eventName, input, 'completed');
		},
	);

	it('rejects invalid IBAN input', async () => {
		const ctx = createContext();
		await expect((Iban.validate as AnyEndpoint)(ctx, { iban: 'x' })).rejects.toThrow();
	});
});
