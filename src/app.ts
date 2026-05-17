import Express, {
  type Application,
  type Request,
  type Response,
} from "express";
import Cors from "cors";
import { userRoute } from "./modulers/user/user.route";
const app: Application = Express();
// middleware
app.use(Express.json());
app.use(Express.text());
app.use(Cors());
app.use(Express.urlencoded({ extended: true }));
app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    message: "Mofassel express",
    author: "Mofassel Hosain",
  });
});
app.use("/api/users", userRoute);

// app.post("/user", async (req: Request, res: Response) => {
//   const { name, email, password, age } = await req?.body;

//   try {
//     const result = await pool.query(
//       `
//   INSERT INTO users(name,email,password,age) VALUES($1,$2,$3,$4) RETURNING *`,
//       [name, email, password, age],
//     );
//     res.status(201).json({
//       message: "user created successfully",
//       data: result.rows[0],
//     });
//   } catch (err: any) {
//     res.status(500).json({
//       message: err.message,
//       error: error,
//     });
//   }
//   //
// });
// // get all data from database :

// // single user
// app.get("/user/:id", async (req: Request, res: Response) => {
//   try {
//     const { id } = req.params;
//     const results = await pool.query(
//       `
//       SELECT * FROM users WHERE id=$1

//       `,
//       [id],
//     );
//     if (results.rows.length === 0) {
//       res.status(404).json({
//         success: false,
//         message: "User not found",
//         data: {},
//       });
//     }

//     res.status(200).json({
//       success: true,
//       message: "single user retrivd successfully ",
//       data: results.rows[0],
//     });
//   } catch (err: any) {
//     res.status(500).json({
//       message: err.message,
//       error: err,
//     });
//   }
// });
// // user udated process
// app.put("/user/:id", async (req: Request, res: Response) => {
//   try {
//     const { id } = req.params;
//     const { name, password, age, is_active } = req.body;
//     const results = await pool.query(
//       `
//       UPDATE users SET
//       name=COALESCE($1,name),
//       password = COALESCE($2,password),
//       age =COALESCE($3,age),
//       is_active = COALESCE($4,is_active)
//           WHERE id=$5 RETURNING *

//       `,
//       [name, password, age, is_active, id],
//     );
//     if (results.rows.length === 0) {
//       res.status(404).json({
//         success: false,
//         message: "User not found",
//         data: {},
//       });
//     }

//     res.status(200).json({
//       success: true,
//       message: "single user updated successfully ",
//       data: results.rows[0],
//     });
//   } catch (err: any) {
//     res.status(500).json({
//       message: err.message,
//       error: err,
//     });
//   }
// });
// //  user deted
// app.delete("/user/:id", async (req: Request, res: Response) => {
//   try {
//     const { id } = req.params;
//     const results = await pool.query(
//       `
//     DELETE FROM users WHERE id=$1

//       `,
//       [id],
//     );

//     if (results.rowCount === 0) {
//       res.status(404).json({
//         success: false,
//         message: "User not found",
//         data: {},
//       });
//     }

//     res.status(200).json({
//       success: true,
//       message: "User deleted successfully ",
//       data: results.rows[0],
//     });
//   } catch (err: any) {
//     res.status(500).json({
//       message: err.message,
//       error: err,
//     });
//   }
// });
export default app;
