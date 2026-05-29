import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity()
export class issued_book {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column()
  book_id!: string;

  @Column()
  mem_id!: string;

  @Column({ nullable: true })
  user_id!: string;

  @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
  issue_date! : Date;

  @Column({ nullable: true })
  return_date!: Date;

  @Column({ default: false })
  isReturned! : boolean;
}
