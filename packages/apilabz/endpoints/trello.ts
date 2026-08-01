import type { ApiLabzEndpoints } from '..';
import { executeApiLabzOperation } from './shared';
import { ApiLabzEndpointInputSchemas } from './types';

/**
 * Runs AI-assisted Trello search through API Labz.
 */
export const search: ApiLabzEndpoints['trelloAiSearchEngine'] = async (
	ctx,
	input,
) => {
	const parsedInput =
		ApiLabzEndpointInputSchemas.trelloAiSearchEngine.parse(input);
	return executeApiLabzOperation(
		ctx,
		'apilabz.trello.aiSearchEngine',
		'API_LABZ_TRELLO_AI_SEARCH_ENGINE',
		parsedInput,
	);
};
