import { Pool } from 'pg'

let client: Pool

export const pgClient = () => {
  if (!client) {
    client = new Pool(
      {
        user: 'postgres',
        password: '@gile4now',
        host: 'localhost',
        port: 5432,
        database: 'clean_arc'
      }
    )
  }
  return client
}