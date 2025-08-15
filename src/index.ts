import { PrismaClient } from "../generated/prisma";

const prisma = new PrismaClient();

async function insertUser(
  email: string,
  password: string,
  firstName: string,
  lastName: string
) {
  // TODO: Implement user creation
}

// Basic TypeScript setup
console.log("Hello from Prisma ORM project!");
