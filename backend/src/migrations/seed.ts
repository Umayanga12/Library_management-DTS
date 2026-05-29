import { AppDataSource } from "../data";
import { User } from "../models/userModel";
import { book } from "../models/bookModel";
import { member } from "../models/member";
import { v4 as uuidv4 } from "uuid";

async function seed() {
  try {
    await AppDataSource.initialize();
    console.log("Database connected. Seeding data...");

    const userRepo = AppDataSource.getRepository(User);
    const bookRepo = AppDataSource.getRepository(book);
    const memberRepo = AppDataSource.getRepository(member);

    // 1. Seed User
    const existingUser = await userRepo.findOneBy({ username: "admin" });
    if (!existingUser) {
      const user = userRepo.create({
        name: "Admin User",
        username: "admin",
        password: "password123",
      });
      await userRepo.save(user);
      console.log("Admin user seeded.");
    } else {
      console.log("Admin user already exists.");
    }

    // 2. Seed Books
    const books = [
      { name: "1984", auther: "George Orwell" },
      { name: "To Kill a Mockingbird", auther: "Harper Lee" },
      { name: "The Great Gatsby", auther: "F. Scott Fitzgerald" },
    ];
    for (const b of books) {
      const existing = await bookRepo.findOneBy({ name: b.name });
      if (!existing) {
        await bookRepo.save(bookRepo.create(b as any));
      }
    }
    console.log("Books seeded.");

    // 3. Seed Members
    const members = [
      { mem_name: "Alice Smith", mem_addr: "123 Main St" },
      { mem_name: "Bob Jones", mem_addr: "456 Oak Ave" },
    ];
    for (const m of members) {
      const existing = await memberRepo.findOneBy({ mem_name: m.mem_name });
      if (!existing) {
        await memberRepo.save(memberRepo.create(m));
      }
    }
    console.log("Members seeded.");

    console.log("Seeding complete!");
  } catch (err) {
    console.error("Error during seeding:", err);
  } finally {
    process.exit(0);
  }
}

seed();
