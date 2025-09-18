import { OpenAPIV3 } from 'openapi-types';

const schemas: { [schema: string]: OpenAPIV3.SchemaObject } = {
    CreateOrder: {
    type: 'object',
    required: ['title', 'client', 'checklistSections'],
    properties: {
      title: { type: 'string', example: 'Order #001' },
      client: { type: 'string', example: 'clientId1234567890' },
      checklistSections: {
        type: 'array',
        items: {
          type: 'object',
          required: ['question', 'answerType', 'required'],
          properties: {
            question: { type: 'string', example: 'Cooler present?' },
            answerType: {
              type: 'string',
              enum: ['text', 'boolean', 'dropdown', 'multi-choice', 'image'],
              example: 'boolean',
            },
            options: {
              type: 'array',
              items: { type: 'string' },
              example: ['Yes', 'No'],
              description: 'Only for dropdown or multi-choice',
            },
            required: { type: 'boolean', example: true },
          },
        },
      },
      status: { type: 'string', example: 'pending' },
    },
  },

  OrderResponse: {
    type: 'object',
    properties: {
      _id: { type: 'string', example: 'orderId123456' },
      title: { type: 'string', example: 'Order #001' },
      client: { type: 'string', example: 'clientId1234567890' },
      checklist: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            question: { type: 'string', example: 'Cooler present?' },
            answerType: { type: 'string', example: 'boolean' },
            options: { type: 'array', items: { type: 'string' } },
            required: { type: 'boolean', example: true },
            answer: { type: 'string', example: 'Yes' },
            imageUrl: { type: 'string', example: 'http://example.com/image.jpg' },
          },
        },
      },
      status: { type: 'string', example: 'pending' },
      createdAt: { type: 'string', format: 'date-time', example: '2025-09-18T12:34:56.789Z' },
      updatedAt: { type: 'string', format: 'date-time', example: '2025-09-18T12:34:56.789Z' },
    },
    required: ['_id', 'title', 'client', 'checklist', 'status'],
  },

  OrderListResponse: {
    type: 'object',
    properties: {
      orderList: {
        type: 'array',
        items: { $ref: '#/components/schemas/OrderResponse' },
      },
      total: { type: 'integer', example: 15 },
    },
    required: ['orderList', 'total'],
  },
    LoginRequest: {
    type: 'object',
    required: ['email', 'password'],
    properties: {
      email: {
        type: 'string',
        format: 'email',
        example: 'user@example.com',
      },
      password: {
        type: 'string',
        format: 'password',
        example: 'securePassword123',
      },
    },
  },
   userLogin: {
    type: 'object',
    required: ['user', 'password'],
    properties: {
      user: {
        type: 'string',
        example: 'user@example.com / 9767868990',
      },
      password: {
        type: 'string',
        format: 'password',
        example: 'securePassword123',
      },
    },
  },
   LoginResponse: {
    type: "object",
    properties: {
      token: {
        type: "string",
        example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
      },
      user: {
        $ref: "#/components/schemas/User",
      },
    },
    required: ["token", "user"],
  },
  User: {
    type: 'object',
    properties: {
      id: { type: 'string', format: 'uuid' },
      name: { type: 'string' },
      email: { type: 'string', format: 'email' },
    },
    required: ['id', 'name', 'email'],
  },
  CreateUser:{
    type: 'object',
    properties: {
      reportTo: { 
        type:"object",
         properties: {
         pm: { type: 'string', example: 'precument manager id' },
         },
       },
      mobileNo:{type:"string",format:"0123456789"},
      role:{ type: 'string', enum: ["Client", "Precument manager", "Inspection manager"],example:"Client" },
      email: { type: 'string', format: 'email' },
      password: { type: 'string', format: 'email' },
    },
    required: ['role', 'password', 'email'],
  }
 
};

export default schemas;
