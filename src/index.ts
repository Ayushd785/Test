import { PrismaClient } from "../generated/prisma";

const prisma = new PrismaClient();

async function insertUser(
  email: string,
  password: string,
  firstName: string,
  lastName: string
) {
  const res = await prisma.user.create({
    data: {
      email,
      password,
      firstName,
      lastName,
    },
  });
  console.log(res);
}

// Basic TypeScript setup
console.log("Hello from Prisma ORM project!");
