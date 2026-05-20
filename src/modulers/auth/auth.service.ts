import bcrypt from "bcryptjs";
import { pool } from "../../db";
import config from "../../config/config";
import jwt from "jsonwebtoken";

const loginUserIntoBD = async (payload: {
  email: string;
  password: string;
}) => {
  const { email, password } = payload;
  // 1.check if the user exists  -> Done
  // 2. compoare the password -> Done
  // Generate Token -> Done

  // 1. check if the user exists
  const userData = await pool.query(
    `
    SELECT * FROM users WHERE email=$1`,
    [email],
  );
  if (userData.rows.length === 0) {
    throw new Error("user doesn't found!");
  }
  // 2. Compare the password -> Done
  const user = userData.rows[0];
  const matchPassword = await bcrypt.compare(password, user.password);
  if (!matchPassword) {
    throw new Error("Password don't match");
  }
  // 3. Generate Token
  const jwtpayload = {
    id: user.id,
    name: user.name,
    is_active: user.is_active,
    email: user.email,
  };
  const accessToken = jwt.sign(jwtpayload, config.secreat as string, {
    expiresIn: "2d",
  });
  return { accessToken };
};
export const authService = {
  loginUserIntoBD,
};
