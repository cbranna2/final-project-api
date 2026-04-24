// prisma/seed.js
import prisma from "../src/utils/prisma.js";
import bcrypt from "bcrypt";

async function main() {
  console.log("🌱 Seeding database...");

  // Clear existing data
  await prisma.task.deleteMany();
  await prisma.project.deleteMany();
  await prisma.user.deleteMany();

  // Hash password once
  const hashedPassword = await bcrypt.hash("password123", 10);

  // Create users
  const admin = await prisma.user.create({
    data: {
      username: "admin",
      email: "admin@example.com",
      password: hashedPassword,
      role: "ADMIN",
    },
  });

  const user = await prisma.user.create({
    data: {
      username: "colby",
      email: "colby@example.com",
      password: hashedPassword,
      role: "USER",
    },
  });

  // Create projects
  const project1 = await prisma.project.create({
    data: {
      name: "Final Project Backend",
      description: "API, auth, Prisma, and documentation",
      userId: admin.id,
    },
  });

  const project2 = await prisma.project.create({
    data: {
      name: "Frontend UI",
      description: "React components and routing",
      userId: user.id,
    },
  });

  // Create tasks
  await prisma.task.createMany({
    data: [
      {
        title: "Set up Prisma schema",
        status: "completed",
        projectId: project1.id,
        userId: admin.id,
      },
      {
        title: "Implement authentication",
        status: "in-progress",
        projectId: project1.id,
        userId: admin.id,
      },
      {
        title: "Build dashboard layout",
        status: "pending",
        projectId: project2.id,
        userId: user.id,
      },
    ],
  });

  console.log("Seed complete!");
}

main()
  .catch((err) => {
    console.error("Seed failed:");
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
