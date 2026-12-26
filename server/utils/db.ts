import { Pool } from 'pg'
import { drizzle } from 'drizzle-orm/node-postgres'
import * as schema from '../database/schema'

export { sql, eq, and, or } from 'drizzle-orm'

const databaseClientSingleton = () => {
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
  })

  return {
    pool,
    db: drizzle(pool, { schema }),
  }
}

// eslint-disable-next-line no-shadow-restricted-names
declare const globalThis: {
  dbGlobal?: ReturnType<typeof databaseClientSingleton>
} & typeof global

const instance = globalThis.dbGlobal ?? databaseClientSingleton()

export const { db, pool } = instance
export const tables = schema

if (process.env.NODE_ENV !== 'production') globalThis.dbGlobal = instance

export function useDB() {
  return db
}
