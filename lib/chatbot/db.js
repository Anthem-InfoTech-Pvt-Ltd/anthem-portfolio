

import sql from "mssql";

const config = {
  user: process.env.DB_USER ?? "",
  password: process.env.DB_PASSWORD ?? "",
  server: process.env.DB_SERVER ?? "",
  database: process.env.DB_NAME ?? "",
  port: 1433,
  options: {
    encrypt: true,
    trustServerCertificate: true,
  },
  pool: {
    max: 5,
    min: 0,
    idleTimeoutMillis: 30000,
  },
};

let pool;

export const getConnection = async () => {
  try {
    if (!pool) {

      pool = await sql.connect(config);
      console.log("✅ DB Connected");
    }
    return pool;
  } catch (err) {
    console.error("❌ DB Connection Error:", err);
    throw err;
  }
};
