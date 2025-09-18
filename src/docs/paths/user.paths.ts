import { OpenAPIV3 } from "openapi-types";

const userPaths: OpenAPIV3.PathsObject = {
  '/user/auth/logout': {
    post: {
      tags: ['Users'],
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
  "/api/users": {
    get: {
      tags: ["Users"],
      summary: "Get all users",
      responses: {
        "200": {
          description: "A list of users",
          content: {
            "application/json": {
              schema: {
                type: "array",
                items: {
                  $ref: "#/components/schemas/User",
                },
              },
            },
          },
        },
      },
    },
  },
  "/user/auth/login": {
    post: {
      tags: ["Users"],
      summary: "Login as a user",
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              $ref: "#/components/schemas/userLogin",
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
    },
  },
};

export default userPaths;
