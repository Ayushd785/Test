import { PrismaClient } from "../generated/prisma";

const prisma = new PrismaClient();

async function insertUser(
  email: string,
  password: string,
  firstName: string,
  lastName: string
) {
  try {
    const res = await prisma.user.create({
      data: {
        email,
        password,
        firstName,
        lastName,
      },
    });
    console.log("User created successfully:", res);
    return res;
  } catch (error) {
    console.error("Error creating user:", error);
    throw error;
  }
}

insertUser("ayush@gmail","ayush","ayush", "kumar");
