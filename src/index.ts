import { PrismaClient } from "../generated/prisma";

const prisma = new PrismaClient();

async function insertUser(
  email: string,
  password: string,
  firstName: string,
  lastName: string
) {
  // Input validation
  if (!email || !password) {
    throw new Error("Email and password are required");
  }
  
  if (!email.includes("@")) {
    throw new Error("Invalid email format");
  }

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

async function main() {
  try {
    await insertUser("ayush@gmail","ayush","ayush", "kumar");
  } catch (error) {
    console.error("Application error:", error);
  } finally {
    await prisma.();
  }
}

main();
