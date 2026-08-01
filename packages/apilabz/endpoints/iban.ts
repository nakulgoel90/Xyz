import type { ApiLabzEndpoints } from '..';
import { executeApiLabzOperation } from './shared';
import { ApiLabzEndpointInputSchemas } from './types';

/**
 * Validates an IBAN through API Labz.
 */
export const validate: ApiLabzEndpoints['ibanValidate'] = async (ctx, input) => {
	const parsedInput = ApiLabzEndpointInputSchemas.ibanValidate.parse(input);
	return executeApiLabzOperation(
		ctx,
		'apilabz.iban.validate',
		'API_LABZ_IBAN_VALIDATOR',
		parsedInput,
	);
};
