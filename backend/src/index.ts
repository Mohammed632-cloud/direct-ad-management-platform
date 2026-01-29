import express from 'express';
import cors from 'cors';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import prisma from './config/prisma';
import { directAdTypeDefs } from './graphql/direct-ad.typeDefs';
import { directAdResolvers } from './graphql/direct-ad.resolvers';
import adServingRoutes from './routes/ad-serving.routes';

const app = express();

// Trust proxy for accurate IP address extraction (important for geo-targeting)
app.set('trust proxy', true);

app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use('/api/ads', adServingRoutes);

const server = new ApolloServer({
  typeDefs: directAdTypeDefs,
  resolvers: directAdResolvers,
});

async function startServer() {
  await server.start();
  
  app.use('/graphql', expressMiddleware(server, {
    context: async ({ req }) => ({ prisma, req }),
  }));

  app.listen(4000, () => {
    console.log('🚀 Server ready at http://localhost:4000');
  });
}

startServer();
