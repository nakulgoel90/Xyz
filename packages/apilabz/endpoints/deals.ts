import type { ApiLabzEndpoints } from '..';
import { executeApiLabzOperation } from './shared';
import { ApiLabzEndpointInputSchemas } from './types';

/**
 * Integrates a deal payload into API Labz.
 */
export const integrate: ApiLabzEndpoints['dealsIntegrate'] = async (ctx, input) => {
	const parsedInput = ApiLabzEndpointInputSchemas.dealsIntegrate.parse(input);
	return executeApiLabzOperation(
		ctx,
		'apilabz.deals.integrate',
		'API_LABZ_INTEGRATE_DEAL',
		parsedInput,
	);
};
