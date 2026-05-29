import { Router, Request, Response } from "express";
import { AppDataSource } from "../data";
import { book } from "../models/bookModel";
import { member } from "../models/member";
import { issued_book } from "../models/issue";

const dashboardRouter = Router();

dashboardRouter.get("/stats", async (req: Request, res: Response) => {
  try {
    const bookRepo = AppDataSource.getRepository(book);
    const memberRepo = AppDataSource.getRepository(member);
    const issueRepo = AppDataSource.getRepository(issued_book);

    const totalBooks = await bookRepo.count();
    const totalMembers = await memberRepo.count();
    const totalIssued = await issueRepo.countBy({ isReturned: false });

    res.json({
      totalBooks,
      totalMembers,
      totalIssued
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default dashboardRouter;
