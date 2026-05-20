import Express, {
  type Application,
  type Request,
  type Response,
} from "express";
import Cors from "cors";
import { userRoute } from "./modulers/user/user.route";
import { profileRouter } from "./modulers/profile/profile.router";
import { authRouter } from "./modulers/auth/auth.router";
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
app.use("/api/profiles", profileRouter);
app.use("/api/auth", authRouter);

export default app;
