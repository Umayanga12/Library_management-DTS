import { Router, Request, Response } from "express";
import { AppDataSource } from "../data";
import { book } from "../models/bookModel";
import { issued_book } from "../models/issue";
import { v4 as uuidv4 } from 'uuid';
import { Like } from "typeorm";

const Bookrouter = Router();
const bookRepo = AppDataSource.getRepository(book);
const issueRepo = AppDataSource.getRepository(issued_book);

// CREATE
Bookrouter.post("/", async (req: Request, res: Response) => {
  try {
    const {name, auther } = req.body;
    if (!name || !auther) return res.status(400).json({ error: "Book name and auther required" });
    const id: string = uuidv4();
    const newBook = bookRepo.create({ id, name, auther });
    const savedbook = await bookRepo.save(newBook);
    res.status(201).json(savedbook);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// READ ALL
Bookrouter.get("/all", async (_req, res) => {
  try {
    const books = await bookRepo.find();
    // Add availability status
    const result = await Promise.all(books.map(async (b) => {
      const activeIssue = await issueRepo.findOneBy({ book_id: b.id, isReturned: false });
      return {
        ...b,
        status: activeIssue ? false : true // true if available, false if issued
      };
    }));
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// SEARCH
Bookrouter.get("/search", async (req, res) => {
  try {
    const query = req.query.q ? String(req.query.q) : "";
    const books = await bookRepo.createQueryBuilder("book")
      .where("book.name ILIKE :query", { query: `%${query}%` })
      .orWhere("book.auther ILIKE :query", { query: `%${query}%` })
      .orWhere("CAST(book.id AS text) ILIKE :query", { query: `%${query}%` })
      .getMany();
    const result = await Promise.all(books.map(async (b) => {
      const activeIssue = await issueRepo.findOneBy({ book_id: b.id, isReturned: false });
      return {
        ...b,
        status: activeIssue ? false : true
      };
    }));
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// READ ONE
Bookrouter.get("/:id", async (req, res) => {
  try {
    const b = await bookRepo.findOneBy({ id: String(req.params.id) });
    if (!b) return res.status(404).json({ error: "Book not found" });
    const activeIssue = await issueRepo.findOneBy({ book_id: b.id, isReturned: false });
    res.json({ ...b, status: activeIssue ? false : true });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE
Bookrouter.put("/update/:id", async (req, res) => {
  try {
    const b = await bookRepo.findOneBy({ id: String(req.params.id) });
    if (!b) return res.status(404).json({ error: "Book not found" });

    bookRepo.merge(b, req.body);
    const updatedBook = await bookRepo.save(b);
    res.json(updatedBook);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE
Bookrouter.delete("/delete/:id", async (req, res) => {
  try {
    const result = await bookRepo.delete(req.params.id);
    if (result.affected === 0) return res.status(404).json({ error: "Book not found" });
    res.json({ message: "Book deleted" });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default Bookrouter;