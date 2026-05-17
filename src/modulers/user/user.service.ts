import bcrypt from "bcryptjs";
import { pool } from "../../db";
import type { IUser } from "./user.interface";

const createUser = async (payload: IUser) => {
  const { name, email, password, age } = payload;
  const hashPassord = await bcrypt.hash(password, 10);
  const result = await pool.query(
    `
     INSERT INTO users(name, email,password,age) VALUES($1,$2,$3,$4) RETURNING *
      
      `,
    [name, email, hashPassord, age],
  );
  delete result.rows[0].password;
  return result;
};
// user all get
const getAllUser = async () => {
  const result = await pool.query(`
      SELECT * FROM users
      
      `);
  return result;
};

export const userService = {
  createUser,
  getAllUser,
};
