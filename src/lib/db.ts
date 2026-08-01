import { neon } from '@neondatabase/serverless';

const databaseUrl = import.meta.env.DATABASE_URL;

if (!databaseUrl) {
  console.warn('⚠️ DATABASE_URL is not defined in environment variables');
}

export const sql = databaseUrl ? neon(databaseUrl) : null;

export async function testConnection() {
  if (!sql) {
    console.error('❌ Database not configured');
    return false;
  }
  try {
    await sql`SELECT 1 as connected`;
    console.log('✅ Database connected successfully!');
    return true;
  } catch (error) {
    console.error('❌ Database connection failed:', error);
    return false;
  }
}

// Maintenance Requests
export async function getRequests() {
  if (!sql) return [];
  return sql`SELECT * FROM maintenance_requests ORDER BY created_at DESC`;
}

export async function createRequest(data: any) {
  if (!sql) return null;
  const result = await sql`
    INSERT INTO maintenance_requests (
      type, name, company, phone, email, 
      equipment_type, issue_description, status
    ) VALUES (
      ${data.type}, ${data.name}, ${data.company || null}, 
      ${data.phone}, ${data.email || null}, ${data.equipment_type || null},
      ${data.issue_description || null}, ${data.status || 'new'}
    )
    RETURNING *
  `;
  return result?.[0] || null;
}

export async function updateRequestStatus(id: string, status: string) {
  if (!sql) return null;
  return sql`
    UPDATE maintenance_requests 
    SET status = ${status}
    WHERE id = ${id}
  `;
}

export async function deleteRequest(id: string) {
  if (!sql) return null;
  return sql`DELETE FROM maintenance_requests WHERE id = ${id}`;
}

// Blog Posts
export async function getBlogPosts() {
  if (!sql) return [];
  return sql`
    SELECT * FROM blog_posts 
    WHERE published = true 
    ORDER BY created_at DESC
  `;
}

export async function getAllBlogPosts() {
  if (!sql) return [];
  return sql`SELECT * FROM blog_posts ORDER BY created_at DESC`;
}

export async function createBlogPost(data: any) {
  if (!sql) return null;
  const result = await sql`
    INSERT INTO blog_posts (
      title, excerpt, content, category, 
      author, image_url, published
    ) VALUES (
      ${data.title}, ${data.excerpt}, ${data.content},
      ${data.category}, ${data.author}, ${data.image_url || null},
      ${data.published !== undefined ? data.published : true}
    )
    RETURNING *
  `;
  return result?.[0] || null;
}

export async function updateBlogPost(id: string, data: any) {
  if (!sql) return null;
  const fields = [];
  const values = [];
  let idx = 1;
  
  if (data.title !== undefined) { fields.push(`title = $${idx++}`); values.push(data.title); }
  if (data.excerpt !== undefined) { fields.push(`excerpt = $${idx++}`); values.push(data.excerpt); }
  if (data.content !== undefined) { fields.push(`content = $${idx++}`); values.push(data.content); }
  if (data.category !== undefined) { fields.push(`category = $${idx++}`); values.push(data.category); }
  if (data.author !== undefined) { fields.push(`author = $${idx++}`); values.push(data.author); }
  if (data.image_url !== undefined) { fields.push(`image_url = $${idx++}`); values.push(data.image_url); }
  if (data.published !== undefined) { fields.push(`published = $${idx++}`); values.push(data.published); }
  
  if (fields.length === 0) return null;
  
  values.push(id);
  return sql`
    UPDATE blog_posts 
    SET ${sql(fields.join(', '))}
    WHERE id = $${idx}
  `;
}

export async function deleteBlogPost(id: string) {
  if (!sql) return null;
  return sql`DELETE FROM blog_posts WHERE id = ${id}`;
}

// Services
export async function getServices() {
  if (!sql) return [];
  return sql`SELECT * FROM services ORDER BY sort_order`;
}

export async function getServicesLimit(limit: number = 4) {
  if (!sql) return [];
  return sql`SELECT * FROM services ORDER BY sort_order LIMIT ${limit}`;
}

export async function createService(data: any) {
  if (!sql) return null;
  const result = await sql`
    INSERT INTO services (
      title, description, category, icon, 
      features, sort_order
    ) VALUES (
      ${data.title}, ${data.description}, ${data.category},
      ${data.icon}, ${data.features || []}, ${data.sort_order || 0}
    )
    RETURNING *
  `;
  return result?.[0] || null;
}

export async function updateService(id: string, data: any) {
  if (!sql) return null;
  const fields = [];
  const values = [];
  let idx = 1;
  
  if (data.title !== undefined) { fields.push(`title = $${idx++}`); values.push(data.title); }
  if (data.description !== undefined) { fields.push(`description = $${idx++}`); values.push(data.description); }
  if (data.category !== undefined) { fields.push(`category = $${idx++}`); values.push(data.category); }
  if (data.icon !== undefined) { fields.push(`icon = $${idx++}`); values.push(data.icon); }
  if (data.features !== undefined) { fields.push(`features = $${idx++}`); values.push(data.features); }
  if (data.sort_order !== undefined) { fields.push(`sort_order = $${idx++}`); values.push(data.sort_order); }
  
  if (fields.length === 0) return null;
  
  values.push(id);
  return sql`
    UPDATE services 
    SET ${sql(fields.join(', '))}
    WHERE id = $${idx}
  `;
}

export async function deleteService(id: string) {
  if (!sql) return null;
  return sql`DELETE FROM services WHERE id = ${id}`;
}