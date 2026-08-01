import { neon } from '@neondatabase/serverless';

const databaseUrl = import.meta.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error('❌ DATABASE_URL is not defined in environment variables');
}

// Create SQL executor with pooler connection
export const sql = neon(databaseUrl);

// Helper for queries with type safety
export async function query<T = any>(text: string, params?: any[]): Promise<T[]> {
  try {
    const result = await sql(text, params);
    return result as T[];
  } catch (error) {
    console.error('Database query error:', error);
    throw error;
  }
}

// Helper for single row
export async function queryOne<T = any>(text: string, params?: any[]): Promise<T | null> {
  try {
    const result = await sql(text, params);
    return (result?.[0] as T) || null;
  } catch (error) {
    console.error('Database query error:', error);
    throw error;
  }
}

// Test connection
export async function testConnection() {
  try {
    const result = await sql`SELECT 1 as connected`;
    console.log('✅ Database connected successfully!');
    return true;
  } catch (error) {
    console.error('❌ Database connection failed:', error);
    return false;
  }
}