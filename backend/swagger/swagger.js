const swaggerJsdoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "MoodMatch API",
      version: "1.1.0",
      description: "MoodMatch API 문서",
    },
    servers: [{ url: "/" }],
    tags: [{ name: "user" }],
  },
  apis: ["./swagger-docs/*.yaml"],
};

const swaggerFile = swaggerJsdoc(options);
module.exports = { swaggerUi, swaggerFile };
