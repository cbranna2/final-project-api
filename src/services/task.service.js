import prisma from "../utils/prisma.js";

export const createTask = async (data, userId) => {
  // verify project belongs to user
  const project = await prisma.project.findFirst({
    where: { id: data.projectId, userId }
  });

  if (!project) return null;

  return prisma.task.create({
    data: {
      title: data.title,
      status: data.status || "pending",
      projectId: data.projectId
    }
  });
};

export const getTasks = async (userId, projectId) => {
  return prisma.task.findMany({
    where: {
      project: {
        userId,
        ...(projectId && { id: Number(projectId) })
      }
    }
  });
};

export const getTaskById = async (id, userId) => {
  return prisma.task.findFirst({
    where: {
      id: Number(id),
      project: {
        userId
      }
    }
  });
};

export const updateTask = async (id, data, userId) => {
  const task = await prisma.task.findFirst({
    where: {
      id: Number(id),
      project: { userId }
    }
  });

  if (!task) return null;

  return prisma.task.update({
    where: { id: Number(id) },
    data
  });
};

export const deleteTask = async (id, userId) => {
  const task = await prisma.task.findFirst({
    where: {
      id: Number(id),
      project: { userId }
    }
  });

  if (!task) return null;

  return prisma.task.delete({
    where: { id: Number(id) }
  });
};