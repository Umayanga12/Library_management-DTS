import { Router, Request, Response } from "express";
import { AppDataSource } from "../data";
import { User } from "../models/userModel";
const bcrypt = require("bcrypt");

const Userrouter = Router();
const userRepo = AppDataSource.getRepository(User);

// Userrouter.post("/add", async (req: Request, res: Response) => {
//   try {
//     const { name, username, password } = req.body;
//     if (!name || !username || !password) return res.status(400).json({ error: "Name, username and password required" });
//     const existingUser = await userRepo.findOneBy({ username });
//     if (existingUser) return res.status(400).json({ error: "User already exists" });
//     const hashed_password = await bcrypt.hash(password, 10);
//     const user = userRepo.create({ name, username, hashed_password });
//     await userRepo.save(user);
//     res.json({ success: true, user });
//   } catch (err: any) {
//     res.status(500).json({ error: err.message });
//   }
// });

//user login
Userrouter.post("/login", async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body;
    if (!username || !password)
      return res.status(400).json({ error: "User name and password required" });

    const user = await userRepo.findOneBy({ username, password });

    if (user) {
      const { password: _pw, ...userData } = user;
      res.json({ success: true, user: userData });
    } else {
      res.status(401).json({ error: "Invalid credentials" });
    }
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default Userrouter;
