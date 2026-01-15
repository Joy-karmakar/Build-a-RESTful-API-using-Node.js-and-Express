

const express = require("express");
const logger = require("./middleware/logger");
const validateUser = require("./middleware/validateUser");
const users = require("./users");

const app = express();
app.use(express.json());
app.use(logger);
app.get("/users", (req, res) => {
  return res.status(200).json(users);
});
app.get("/users/:id", (req, res) => {
  const id = req.params.id;
  const user = users.find(u => u.id === id);

  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }

  return res.status(200).json(user);
});

app.post("/user", validateUser, (req, res, next) => {
  try {
    const { id, firstName, lastName, hobby } = req.body;

    const exists = users.find(u => u.id === id);
    if (exists) {
      return res.status(400).json({ error: "User with this id already exists" });
    }

    const newUser = { id, firstName, lastName, hobby };
    users.push(newUser);

    return res.status(201).json({
      message: "User added successfully",
      user: newUser
    });
  } catch (err) {

    next(err);
  }
});
app.put("/user/:id", validateUser, (req, res, next) => {
  try {
    const id = req.params.id;
    const index = users.findIndex(u => u.id === id);

    if (index === -1) {
      return res.status(404).json({ error: "User not found" });
    }
    users[index] = {
      ...users[index],
      firstName: req.body.firstName,
      lastName: req.body.lastName,
      hobby: req.body.hobby
    };

    return res.status(200).json({
      message: "User updated successfully",
      user: users[index]
    });
  } catch (err) {
    next(err);
  }
});
app.delete("/user/:id", (req, res) => {
  const id = req.params.id;
  const index = users.findIndex(u => u.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "User not found" });
  }

  users.splice(index, 1);

  return res.status(200).json({ message: "User deleted successfully" });
});
app.use((err, req, res, next) => {
  console.error("Internal server error:", err && err.stack ? err.stack : err);
  return res.status(500).json({ error: "Internal server error" });
});
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
