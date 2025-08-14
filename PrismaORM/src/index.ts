import { PrismaClient } from "../generated/prisma";
const prisma = new PrismaClient();
//hello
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

insertUser("ayush@gmail","ayush","ayush", "kumar");