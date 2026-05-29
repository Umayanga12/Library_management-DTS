import "reflect-metadata";
import { DataSource } from "typeorm";
import { User } from "./models/userModel";
import { member } from "./models/member";
import { book } from "./models/bookModel";
import { issued_book } from "./models/issue";
import dotenv from "dotenv";

dotenv.config();

export const AppDataSource = new DataSource({
  type: "postgres", 
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  synchronize: true, 
  logging: false,
  entities: [User, member, book, issued_book],
});
