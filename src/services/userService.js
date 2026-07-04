const { query } = require('./sql');
const { hashPassword } = require('../utils/password');

const mapUser = (row) => ({
  id: row.id,
  name: row.name,
  role: row.role,
  email: row.email,
  email_verified_at: row.email_verified_at,
  profile_photo: row.profile_photo,
  created_at: row.created_at,
});

const findUserByEmail = async (email) => {
  const result = await query('SELECT * FROM users WHERE email = $1 LIMIT 1', [email]);
  return result.rows[0] || null;
};

const findUserById = async (id) => {
  const result = await query('SELECT id, name, role, email, email_verified_at, profile_photo, created_at FROM users WHERE id = $1 LIMIT 1', [id]);
  return result.rows[0] || null;
};

const listUsers = async ({ limit, offset, role }) => {
  const params = [];
  let where = 'WHERE 1=1';
  if (role) {
    params.push(role);
    where += ` AND role = $${params.length}`;
  }
  params.push(limit, offset);
  const result = await query(
    `SELECT id, name, role, email, email_verified_at, profile_photo, created_at
     FROM users ${where}
     ORDER BY id DESC
     LIMIT $${params.length - 1} OFFSET $${params.length}`,
    params
  );
  return result.rows.map(mapUser);
};

const countUsers = async ({ role }) => {
  const params = [];
  let where = 'WHERE 1=1';
  if (role) {
    params.push(role);
    where += ` AND role = $${params.length}`;
  }
  const result = await query(`SELECT COUNT(*)::int AS total FROM users ${where}`, params);
  return result.rows[0].total;
};

const createUser = async (data) => {
  const password = await hashPassword(data.password);
  const result = await query(
    `INSERT INTO users (name, role, email, password, email_verified_at, profile_photo)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING id, name, role, email, email_verified_at, profile_photo, created_at`,
    [data.name, data.role, data.email, password, data.email_verified_at || null, data.profile_photo || null]
  );
  return result.rows[0];
};

const updateUser = async (id, data) => {
  const fields = [];
  const params = [];
  const allowed = ['name', 'role', 'email', 'profile_photo', 'email_verified_at'];
  for (const key of allowed) {
    if (data[key] !== undefined) {
      params.push(data[key]);
      fields.push(`${key} = $${params.length}`);
    }
  }
  if (data.password) {
    params.push(await hashPassword(data.password));
    fields.push(`password = $${params.length}`);
  }
  if (fields.length === 0) {
    return findUserById(id);
  }
  params.push(id);
  const result = await query(
    `UPDATE users SET ${fields.join(', ')} WHERE id = $${params.length}
     RETURNING id, name, role, email, email_verified_at, profile_photo, created_at`,
    params
  );
  return result.rows[0] || null;
};

const deleteUser = async (id) => {
  await query('DELETE FROM users WHERE id = $1', [id]);
};

module.exports = {
  findUserByEmail,
  findUserById,
  listUsers,
  countUsers,
  createUser,
  updateUser,
  deleteUser,
};
