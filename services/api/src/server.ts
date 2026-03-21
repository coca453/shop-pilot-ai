import cors from '@fastify/cors'
import helmet from '@fastify/helmet'
import fastify from 'fastify'

export async function buildServer() {
  const app = fastify({
    logger: {
      level: process.env.LOG_LEVEL ?? 'info',
    },
  })

  await app.register(helmet)
  await app.register(cors, {
    origin: true,
  })

  app.get('/', async () => {
    return { ok: true, service: 'api' }
  })

  return app
}