import { OpenAPIV3 } from 'openapi-types';

const responses: { [response: string]: OpenAPIV3.ResponseObject } = {
  Unauthorized: {
    description: 'JWT token is missing or invalid',
  },
  NotFound: {
    description: 'Resource not found',
  },
};

export default responses;
