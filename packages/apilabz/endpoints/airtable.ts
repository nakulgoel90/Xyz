import type { ApiLabzEndpoints } from '..';
import { executeApiLabzOperation } from './shared';
import { ApiLabzEndpointInputSchemas } from './types';

/**
 * Lists Airtable tables through API Labz.
 */
export const listTables: ApiLabzEndpoints['airtableListTables'] = async (
	ctx,
	input,
) => {
	const parsedInput = ApiLabzEndpointInputSchemas.airtableListTables.parse(input);
	return executeApiLabzOperation(
		ctx,
		'apilabz.airtable.listTables',
		'API_LABZ_LIST_TABLES',
		parsedInput,
	);
};
