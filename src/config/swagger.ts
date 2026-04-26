import swaggerJSDoc from "swagger-jsdoc";
import { env } from "./env";

const options: swaggerJSDoc.Options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Unicoin API Documentation",
      version: "1.0.0",
      description: "API documentation for the Unicoin backend application",
    },
    servers: [
      {
        url: `http://localhost:${env.port}/api/v1`,
        description: "Local Development Server",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
  },
  apis: ["src/modules/**/*.routes.ts", "src/modules/**/*.controller.ts"], // Look for JSDoc in route and controller files
};

export const swaggerSpec = swaggerJSDoc(options);
