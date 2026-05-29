import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity()
export class book {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column()
  name!: string;

  @Column()
  auther!: string;
}
