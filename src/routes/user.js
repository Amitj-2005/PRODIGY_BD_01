const express = require("express");
const { v4: uuidv4 } = require("uuid");

const router = express.Router();

// In-memory storage
const users = new Map();

// Email validation function
function isValidEmail(email) {
  return /\S+@\S+\.\S+/.test(email);
}

/**
 * CREATE USER
 */
router.post("/", (req, res) => {
  const { name, email, age } = req.body;

  if (!name || !email || !age) {
    return res.status(400).json({ message: "All fields are required" });
  }

  if (!isValidEmail(email)) {
    return res.status(400).json({ message: "Invalid email format" });
  }

  const id = uuidv4();
  const user = { id, name, email, age };

  users.set(id, user);
  res.status(201).json(user);
});

/**
 * READ ALL USERS
 */
router.get("/", (req, res) => {
  res.json(Array.from(users.values()));
});

/**
 * READ USER BY ID
 */
router.get("/:id", (req, res) => {
  const user = users.get(req.params.id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json(user);
});

/**
 * UPDATE USER
 */
router.put("/:id", (req, res) => {
  const user = users.get(req.params.id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  const { name, email, age } = req.body;

  if (email && !isValidEmail(email)) {
    return res.status(400).json({ message: "Invalid email format" });
  }

  const updatedUser = {
    ...user,
    name: name ?? user.name,
    email: email ?? user.email,
    age: age ?? user.age,
  };

  users.set(req.params.id, updatedUser);
  res.json(updatedUser);
});

/**
 * DELETE USER
 */
router.delete("/:id", (req, res) => {
  if (!users.has(req.params.id)) {
    return res.status(404).json({ message: "User not found" });
  }

  users.delete(req.params.id);
  res.json({ message: "User deleted successfully" });
});


module.exports = router;

