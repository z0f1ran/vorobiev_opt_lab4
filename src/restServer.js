const express = require("express");
const { createStore } = require("./data");

const app = express();
const store = createStore();

app.use(express.json());

app.get("/users/:id", (req, res) => {
  const user = store.getUser(Number(req.params.id));
  if (!user) {
    res.status(404).json({ message: "User not found" });
    return;
  }
  res.json(user);
});

app.post("/users", (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) {
    res.status(400).json({ message: "name and email are required" });
    return;
  }

  const user = store.createUser(name, email);
  res.status(201).json(user);
});

app.delete("/users/:id", (req, res) => {
  const success = store.deleteUser(Number(req.params.id));
  if (!success) {
    res.status(404).json({ message: "User not found" });
    return;
  }
  res.json({ success: true, message: "User deleted" });
});

app.get("/users", (_, res) => {
  res.json({ users: store.listUsers() });
});

function startRestServer() {
  const port = 3000;
  return app.listen(port, () => {
    console.log(`REST server is running on port ${port}`);
  });
}

if (require.main === module) {
  startRestServer();
}

module.exports = { app, startRestServer };
