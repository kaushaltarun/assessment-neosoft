import { OpenAPIV3 } from 'openapi-types';
import userPaths from './paths/user.paths';
import adminPaths from './paths/admin.paths';
import schemas from './components/schemas';
import responses from './components/responses';
import orderPaths from './paths/order.paths';

export const swaggerDocument: OpenAPIV3.Document = {
  openapi: '3.0.0',
  info: {
    title: 'My API',
    version: '1.0.0',
    description: 'API for User, Admin',
  },
  servers: [
    {
      url: 'http://localhost:30001/api/v1',
    },
  ],
  tags: [
    { name: 'Users' },
    { name: 'Admins' },
  ],
  paths: {
    ...userPaths,
    ...adminPaths,
    ...orderPaths
  },
  components: {
    schemas: {
      ...schemas,
    },
    responses: {
      ...responses,
    },
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      },
    },
  }
}

