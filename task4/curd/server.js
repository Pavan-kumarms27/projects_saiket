const express = require("express");
const app = express();
const PORT = 5000;

// Middleware to parse JSON
app.use(express.json());

// In-memory "database"
let users = [];

// CREATE - POST /users
app.post("/users", (req, res) => {
  const { name, email, age } = req.body;
  const newUser = { id: users.length + 1, name, email, age };
  users.push(newUser);
  res.status(201).json(newUser);
});

// READ ALL - GET /users
app.get("/users", (req, res) => {
  res.json(users);
});

// READ ONE - GET /users/:id
app.get("/users/:id", (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
});

// UPDATE - PUT /users/:id
app.put("/users/:id", (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) return res.status(404).json({ message: "User not found" });

  const { name, email, age } = req.body;
  user.name = name || user.name;
  user.email = email || user.email;
  user.age = age || user.age;

  res.json(user);
});

// DELETE - DELETE /users/:id
app.delete("/users/:id", (req, res) => {
  const userIndex = users.findIndex(u => u.id === parseInt(req.params.id));
  if (userIndex === -1) return res.status(404).json({ message: "User not found" });

  users.splice(userIndex, 1);
  res.json({ message: "User deleted successfully" });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
