import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import { AppDataSource } from "./data";
import userRoutes from "./route/userRoute";
import Bookrouter from "./route/bookRoutes";
import issuerouter from "./route/isseRoute";
import Memberrouter from "./route/memberRouter";
import dashboardRouter from "./route/dashboardRoute";

import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use("/users", userRoutes);
app.use("/member",Memberrouter);
app.use("/book",Bookrouter);
app.use("/issued", issuerouter);
app.use("/dashboard", dashboardRouter);

AppDataSource.initialize()
  .then(() => {
    console.log("Database connected");
    app.listen(process.env.PORT, () => {
      console.log(`Server running on port ${process.env.PORT}`);
    });
  })
  .catch((err) => {
    console.error("Database connection error", err);
  });
