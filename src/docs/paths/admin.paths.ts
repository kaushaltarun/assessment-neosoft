import { OpenAPIV3 } from 'openapi-types';

const adminPaths: OpenAPIV3.PathsObject = {
  '/admin/auth/logout': {
    post: {
      tags: ['Admins'],
      summary: 'Logout api',
      security: [  
        { bearerAuth: [] }
      ],
      responses: {
        '200': {
          description: 'user loggedout successfully',
        },
      },
    },
  },
  "/admin/auth/login":{
    post:{
        tags:["Admins"],
        summary:"login admin",
        requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              $ref: "#/components/schemas/LoginRequest",
            },
          },
        },
      },
         responses: {
        "200": {
          description: "Successful login",
          content: {
            "application/json": {
              schema: {
                $ref: "#/components/schemas/LoginResponse",
              },
            },
          },
        },
        "401": {
          $ref: "#/components/responses/Unauthorized",
        },
      },
    }
  },
   "/admin/user/create":{
    post:{
        tags:["Admins"],
        summary:"admin create user",
         security: [  
        { bearerAuth: [] }
        ],
        requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              $ref: "#/components/schemas/CreateUser",
            },
          },
        },
      },
         responses: {
        "200": {
          description: " user created Successfully login",
          // content: {
          //   "application/json": {
          //     schema: {
          //       $ref: "#/components/schemas/CreateUser",
          //     },
          //   },
          // },
        },
        "401": {
          $ref: "#/components/responses/Unauthorized",
        },
      },
    }
  }
};

export default adminPaths;
