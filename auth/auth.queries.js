const pool = require("../config/pool");

exports.getUser = async (id) => {
  const { rows } = await pool.query("SELECT * FROM users WHERE id = $1", [id]);
  return rows[0];
};

exports.createUser = async (data) => {
  const { firstName, lastName, email, password, countryCode, contact } = data;
  await pool.query(
    "INSERT INTO users(first_name, last_name, email, password, country_code, contact) VALUES ($1, $2, $3, $4, $5, $6)",
    [firstName, lastName, email, password, countryCode, contact],
  );
};
