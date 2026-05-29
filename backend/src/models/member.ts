import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity()
export class member {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column()
  mem_name!: string;

  @Column()
  mem_addr!: string;
}
