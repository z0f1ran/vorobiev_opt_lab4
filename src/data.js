const initialUsers = [
  { id: 1, name: "Alice", email: "alice@example.com" },
  { id: 2, name: "Bob", email: "bob@example.com" },
  { id: 3, name: "Charlie", email: "charlie@example.com" }
];

function createStore() {
  let users = initialUsers.map((u) => ({ ...u }));

  return {
    getUser(id) {
      return users.find((u) => u.id === id) || null;
    },
    createUser(name, email) {
      const nextId = users.length > 0 ? Math.max(...users.map((u) => u.id)) + 1 : 1;
      const user = { id: nextId, name, email };
      users.push(user);
      return user;
    },
    deleteUser(id) {
      const initialLength = users.length;
      users = users.filter((u) => u.id !== id);
      return users.length !== initialLength;
    },
    listUsers() {
      return users.map((u) => ({ ...u }));
    },
    reset() {
      users = initialUsers.map((u) => ({ ...u }));
    }
  };
}

module.exports = { createStore };
