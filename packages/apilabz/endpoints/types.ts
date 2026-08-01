import { z } from 'zod';

const DealsIntegrateInputSchema = z.object({
	deal: z.record(z.string(), z.unknown()),
	source: z.string().optional(),
	dryRun: z.boolean().optional(),
});

export type DealsIntegrateInput = z.infer<typeof DealsIntegrateInputSchema>;

const AirtableListTablesInputSchema = z.object({
	baseId: z.string().min(1),
});

export type AirtableListTablesInput = z.infer<
	typeof AirtableListTablesInputSchema
>;

const TrelloAiSearchEngineInputSchema = z.object({
	query: z.string().min(1),
	boardId: z.string().optional(),
	listId: z.string().optional(),
	limit: z.number().int().positive().max(100).optional(),
});

export type TrelloAiSearchEngineInput = z.infer<
	typeof TrelloAiSearchEngineInputSchema
>;

const IbanValidateInputSchema = z.object({
	iban: z.string().min(5),
});

export type IbanValidateInput = z.infer<typeof IbanValidateInputSchema>;

export const ApiLabzOperationResponseSchema = z.object({
	success: z.boolean().optional(),
	message: z.string().optional(),
	// Provider-defined payload shape varies by operation; preserve as unknown.
	data: z.unknown().optional(),
	// Provider-defined error payload shape varies by operation; preserve as unknown.
	errors: z.unknown().optional(),
});

export type ApiLabzOperationResponse = z.infer<
	typeof ApiLabzOperationResponseSchema
>;

export type ApiLabzEndpointInputs = {
	dealsIntegrate: DealsIntegrateInput;
	airtableListTables: AirtableListTablesInput;
	trelloAiSearchEngine: TrelloAiSearchEngineInput;
	ibanValidate: IbanValidateInput;
};

export type ApiLabzEndpointOutputs = {
	dealsIntegrate: ApiLabzOperationResponse;
	airtableListTables: ApiLabzOperationResponse;
	trelloAiSearchEngine: ApiLabzOperationResponse;
	ibanValidate: ApiLabzOperationResponse;
};

export const ApiLabzEndpointInputSchemas = {
	dealsIntegrate: DealsIntegrateInputSchema,
	airtableListTables: AirtableListTablesInputSchema,
	trelloAiSearchEngine: TrelloAiSearchEngineInputSchema,
	ibanValidate: IbanValidateInputSchema,
} as const;

export const ApiLabzEndpointOutputSchemas = {
	dealsIntegrate: ApiLabzOperationResponseSchema,
	airtableListTables: ApiLabzOperationResponseSchema,
	trelloAiSearchEngine: ApiLabzOperationResponseSchema,
	ibanValidate: ApiLabzOperationResponseSchema,
} as const;
