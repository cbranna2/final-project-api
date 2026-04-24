import * as service from "../services/project.service.js";

export const create = async (req, res) => {
  try {
    const project = await service.createProject(req.body, req.user.userId);
    res.status(201).json(project);
  } catch {
    res.status(400).json({ error: "Bad request" });
  }
};

export const getAll = async (req, res) => {
  const projects = await service.getProjects(req.user.userId);
  res.json(projects);
};

export const getOne = async (req, res) => {
  const project = await service.getProjectById(req.params.id, req.user.userId);

  if (!project) return res.status(404).json({ error: "Not found" });

  res.json(project);
};

export const update = async (req, res) => {
  const project = await service.updateProject(
    req.params.id,
    req.body,
    req.user.userId
  );

  if (!project) return res.status(404).json({ error: "Not found" });

  res.json(project);
};

export const remove = async (req, res) => {
  const project = await service.deleteProject(
    req.params.id,
    req.user.userId
  );

  if (!project) return res.status(404).json({ error: "Not found" });

  res.json({ message: "Project deleted" });
};