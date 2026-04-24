import { registerUser, loginUser } from "../services/auth.service.js";

export const signup = async (req, res) => {
  try {
    const user = await registerUser(req.body);

    res.status(201).json({
      id: user.id,
      username: user.username,
      email: user.email
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const login = async (req, res) => {
  try {
    const token = await loginUser(req.body);

    res.json({ token });
  } catch (err) {
    res.status(401).json({ error: err.message });
  }
};