import prisma from "../utils/prisma.js";

export const createProject = async (data, userId) => {
  return prisma.project.create({
    data: {
      name: data.name,
      description: data.description,
      userId
    }
  });
};

export const getProjects = async (userId) => {
  return prisma.project.findMany({
    where: { userId }
  });
};

export const getProjectById = async (id, userId) => {
  return prisma.project.findFirst({
    where: { id: Number(id), userId }
  });
};

export const updateProject = async (id, data, userId) => {
  const project = await prisma.project.findFirst({
    where: { id: Number(id), userId }
  });

  if (!project) return null;

  return prisma.project.update({
    where: { id: Number(id) },
    data
  });
};

export const deleteProject = async (id, userId) => {
  const project = await prisma.project.findFirst({
    where: { id: Number(id), userId }
  });

  if (!project) return null;

  return prisma.project.delete({
    where: { id: Number(id) }
  });
};