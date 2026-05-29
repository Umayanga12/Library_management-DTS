-- Database Migration Script

-- Create User Table
CREATE TABLE IF NOT EXISTS "user" (
    "id" SERIAL NOT NULL,
    "name" character varying NOT NULL,
    "username" character varying NOT NULL,
    "password" character varying NOT NULL,
    CONSTRAINT "UQ_user_username" UNIQUE ("username"),
    CONSTRAINT "PK_user" PRIMARY KEY ("id")
);

-- Create Book Table
CREATE TABLE IF NOT EXISTS "book" (
    "id" character varying NOT NULL,
    "name" character varying NOT NULL,
    "auther" character varying NOT NULL,
    CONSTRAINT "PK_book" PRIMARY KEY ("id")
);

-- Create Member Table
CREATE TABLE IF NOT EXISTS "member" (
    "id" character varying NOT NULL,
    "mem_name" character varying NOT NULL,
    "mem_addr" character varying NOT NULL,
    CONSTRAINT "PK_member" PRIMARY KEY ("id")
);

-- Create Issued Book Table
CREATE TABLE IF NOT EXISTS "issued_book" (
    "id" SERIAL NOT NULL,
    "book_id" character varying NOT NULL,
    "mem_id" character varying NOT NULL,
    "user_id" character varying,
    "issue_date" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "return_date" TIMESTAMP,
    "isReturned" boolean NOT NULL DEFAULT false,
    CONSTRAINT "PK_issued_book" PRIMARY KEY ("id")
);
