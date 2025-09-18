import { OpenAPIV3 } from 'openapi-types';

const orderPaths: OpenAPIV3.PathsObject = {
  '/app/order/create': {
    post: {
      tags: ['Orders'],
      summary: 'Create a new order with checklist',
      security: [{ bearerAuth: [] }],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/CreateOrder' },
          },
        },
      },
      responses: {
        '200': {
          description: 'Order created successfully',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/OrderResponse' },
            },
          },
        },
        '401': { $ref: '#/components/responses/Unauthorized' },
      },
    },
  },
  '/app/order/list': {
    get: {
      tags: ['Orders'],
      summary: 'Get paginated list of orders',
      security: [{ bearerAuth: [] }],
      parameters: [
        {
          name: 'page',
          in: 'query',
          required: false,
          schema: { type: 'integer', default: 0 },
        },
        {
          name: 'limit',
          in: 'query',
          required: false,
          schema: { type: 'integer', default: 10 },
        },
      ],
      responses: {
        '200': {
          description: 'List of orders',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/OrderListResponse' },
            },
          },
        },
        '401': { $ref: '#/components/responses/Unauthorized' },
      },
    },
  },
  '/app/order/{orderId}': {
    get: {
      tags: ['Orders'],
      summary: 'Fetch a single order with its checklist',
      security: [{ bearerAuth: [] }],
      parameters: [
        {
          name: 'orderId',
          in: 'path',
          required: true,
          schema: { type: 'string' },
          description: 'Order ID to fetch',
        },
      ],
      responses: {
        '200': {
          description: 'Order details with checklist',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/OrderResponse' },
            },
          },
        },
        '401': { $ref: '#/components/responses/Unauthorized' },
      },
    },
  },
};

export default orderPaths;
