import dotenv from "dotenv";
import path from "path";
dotenv.config({
  path: path.join(process.cwd(), ".env"),
});
const config = {
  connect_string: process.env.CONNECTIONSTRING,
  port: process.env.PORT,
  secreat: process.env.SECREAT,
};
export default config;
