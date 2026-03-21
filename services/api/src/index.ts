import { buildServer } from './server.js'

const server = await buildServer()

const port = process.env.PORT ? Number(process.env.PORT) : 3001
if (!Number.isFinite(port) || port <= 0) {
  throw new Error('Invalid PORT')
}

await server.listen({ port, host: '0.0.0.0' })