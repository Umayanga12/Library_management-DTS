import { Router, Request, Response } from "express";
import { AppDataSource } from "../data";
import { member } from "../models/member";
import { v4 as uuidv4 } from 'uuid';
import { Like } from "typeorm";

const Memberrouter = Router();
const memberRepo = AppDataSource.getRepository(member);

// CREATE
Memberrouter.post("/", async (req: Request, res: Response) => {
  try {
    const { mem_name, mem_addr } = req.body;
    console.log(req);
    if (!mem_name || !mem_addr) return res.status(400).json({ error: "Member name and address required" });
    const id: string = uuidv4();
    const newMember = memberRepo.create({ id, mem_name, mem_addr });
    const savedMember = await memberRepo.save(newMember);
    res.status(201).json(savedMember);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// READ ALL
Memberrouter.get("/all", async (_req, res) => {
  try {
    const members = await memberRepo.find();
    res.json(members);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// SEARCH
Memberrouter.get("/search", async (req, res) => {
  try {
    const query = req.query.q ? String(req.query.q) : "";
    const members = await memberRepo.createQueryBuilder("member")
      .where("member.mem_name ILIKE :query", { query: `%${query}%` })
      .orWhere("CAST(member.id AS text) ILIKE :query", { query: `%${query}%` })
      .getMany();
    res.json(members);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// READ ONE
Memberrouter.get("/:id", async (req, res) => {
  try {
    const m = await memberRepo.findOneBy({ id: String(req.params.id) });
    if (!m) return res.status(404).json({ error: "Member not found" });
    res.json(m);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE
Memberrouter.put("/update/:id", async (req, res) => {
  try {
    const m = await memberRepo.findOneBy({ id: String(req.params.id) });
    if (!m) return res.status(404).json({ error: "Member not found" });

    memberRepo.merge(m, req.body);
    const updatedMember = await memberRepo.save(m);
    res.json(updatedMember);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE
Memberrouter.delete("/delete/:id", async (req, res) => {
  try {
    const result = await memberRepo.delete(req.params.id);
    if (result.affected === 0) return res.status(404).json({ error: "Member not found" });
    res.json({ message: "Member deleted" });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default Memberrouter;