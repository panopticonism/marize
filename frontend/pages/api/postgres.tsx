import { NextApiRequest, NextApiResponse } from "next";
import { Pool } from "pg";

const pool = new Pool({
  user: process.env.PGSQL_USER,
  password: process.env.PGSQL_PASSWORD,
  host: process.env.PGSQL_HOST,
  port: process.env.PGSQL_PORT,
  database: process.env.PGSQL_DATABASE,
});

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  // Orders hold personal data, so this public route only ever saves them.
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ message: "Method not allowed", success: false });
  }

  return addUser(req, res);
}

async function addUser(req: NextApiRequest, res: NextApiResponse) {
  const table =
    process.env.NODE_ENV === "development" ? "staging" : "production";

  try {
    const data = JSON.parse(req.body);
    const values = [
      data.id,
      data.firstname,
      data.lastname,
      data.phonenumber,
      data.email,
      JSON.stringify(data.cart),
      data.user_id
    ];
    const query = `INSERT INTO ${table} (id, firstname, lastname, phonenumber, email, cart, user_id) VALUES($1, $2, $3, $4, $5, $6, $7)`;
    await pool.query(query, values);
    return res.json({
      message: "Purchase completed successfully",
      success: true,
    });
  } catch (error) {
    return res.status(400).json({
      message: new Error(error).message,
      success: false,
    });
  }
}
