import express, { Application, Request, Response } from "express";

import cors from "cors";
import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { expressMiddleware } from "@as-integrations/express5";
import { prisma } from "./lib/prisma.js";

const app: Application = express();

const typeDefs = `#graphql
  type Query {
    hello: String!
  }
`;
const resolvers = {
  Query: {
    hello: () => "Hello from GraphQL",
  },
};
const main = async () => {
  const server = new ApolloServer({
    typeDefs,
    resolvers,
  });

  await server.start();
  app.use(
    "/graphql",
    cors<cors.CorsRequest>(),
    express.json(),
    expressMiddleware(server)
  );

  app.listen(4000, () => {
    console.log("🚀 Server running at http://localhost:4000/graphql");
  });
};

main().catch((e) => console.log(e));

