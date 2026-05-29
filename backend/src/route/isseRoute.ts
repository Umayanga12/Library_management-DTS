import { Router, Request, Response } from "express";
import { AppDataSource } from "../data";
import { issued_book } from "../models/issue";
import { book } from "../models/bookModel";
import { member } from "../models/member";

const issuerouter = Router();
const issueRepo = AppDataSource.getRepository(issued_book);
const bookRepo = AppDataSource.getRepository(book);
const memberRepo = AppDataSource.getRepository(member);

// READ ALL ISSUED BOOKS
issuerouter.get("/all", async (_req, res) => {
  try {
    const issuedBooks = await issueRepo.find();
    
    // Manually join book and member details for the frontend
    const result = await Promise.all(issuedBooks.map(async (issue) => {
      const b = await bookRepo.findOneBy({ id: issue.book_id });
      const m = await memberRepo.findOneBy({ id: issue.mem_id });
      return {
        ...issue,
        book_name: b?.name,
        book_author: b?.auther,
        member_name: m?.mem_name,
      };
    }));
    
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// ISSUE A BOOK
issuerouter.post("/issue", async (req: Request, res: Response) => {
  try {
    const { book_id, mem_id, user_id, return_date } = req.body;
    if (!book_id || !mem_id) return res.status(400).json({ error: "Book ID and Member ID required" });

    // Check if book is already issued
    const activeIssue = await issueRepo.findOneBy({ book_id, isReturned: false });
    if (activeIssue) return res.status(400).json({ error: "Book is already issued" });

    const newIssue = issueRepo.create({
      book_id,
      mem_id,
      user_id: user_id || null,
      return_date: return_date ? new Date(return_date) : null
    });
    const savedIssue = await issueRepo.save(newIssue);
    res.status(201).json(savedIssue);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// RETURN A BOOK
issuerouter.put("/return/:id", async (req, res) => {
  try {
    const issue = await issueRepo.findOneBy({ id: req.params.id });
    if (!issue) return res.status(404).json({ error: "Issue record not found" });

    issue.isReturned = true;
    issue.return_date = new Date();
    const updatedIssue = await issueRepo.save(issue);
    res.json(updatedIssue);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default issuerouter;