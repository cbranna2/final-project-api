import * as service from "../services/task.service.js";

export const create = async (req, res) => {
  const task = await service.createTask(req.body, req.user.userId);

  if (!task) return res.status(403).json({ error: "Forbidden" });

  res.status(201).json(task);
};

export const getAll = async (req, res) => {
  const tasks = await service.getTasks(
    req.user.userId,
    req.query.projectId
  );

  res.json(tasks);
};

export const getOne = async (req, res) => {
  const task = await service.getTaskById(
    req.params.id,
    req.user.userId
  );

  if (!task) return res.status(404).json({ error: "Not found" });

  res.json(task);
};

export const update = async (req, res) => {
  const task = await service.updateTask(
    req.params.id,
    req.body,
    req.user.userId
  );

  if (!task) return res.status(404).json({ error: "Not found" });

  res.json(task);
};

export const remove = async (req, res) => {
  const task = await service.deleteTask(
    req.params.id,
    req.user.userId
  );

  if (!task) return res.status(404).json({ error: "Not found" });

  res.json({ message: "Task deleted" });
};