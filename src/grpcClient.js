const grpc = require("@grpc/grpc-js");
const protoLoader = require("@grpc/proto-loader");
const path = require("path");

const PROTO_PATH = path.join(__dirname, "..", "proto", "api.proto");
const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
  keepCase: false,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true
});

const usersProto = grpc.loadPackageDefinition(packageDefinition).users;
const client = new usersProto.UserService("localhost:50051", grpc.credentials.createInsecure());

function unary(method, payload) {
  return new Promise((resolve, reject) => {
    client[method](payload, (err, response) => {
      if (err) {
        reject(err);
        return;
      }
      resolve(response);
    });
  });
}

function listUsersStream() {
  return new Promise((resolve, reject) => {
    const stream = client.ListUsersStream({});
    const users = [];

    stream.on("data", (user) => users.push(user));
    stream.on("end", () => resolve(users));
    stream.on("error", reject);
  });
}

function countCreatedUsers() {
  return new Promise((resolve, reject) => {
    const stream = client.CountCreatedUsers((err, summary) => {
      if (err) {
        reject(err);
        return;
      }
      resolve(summary);
    });

    stream.write({ name: "Dora", email: "dora@example.com" });
    stream.write({ name: "Eve", email: "eve@example.com" });
    stream.end();
  });
}

function userChat() {
  return new Promise((resolve, reject) => {
    const stream = client.UserChat();
    const users = [];

    stream.on("data", (user) => users.push(user));
    stream.on("end", () => resolve(users));
    stream.on("error", reject);

    stream.write({ id: 1 });
    stream.write({ id: 2 });
    stream.write({ id: 999 });
    stream.end();
  });
}

async function run() {
  try {
    console.log("GetUser:", await unary("GetUser", { id: 1 }));
    console.log("CreateUser:", await unary("CreateUser", { name: "John", email: "john@example.com" }));
    console.log("ListUsers:", await unary("ListUsers", {}));
    console.log("DeleteUser:", await unary("DeleteUser", { id: 2 }));
    console.log("ListUsersStream:", await listUsersStream());
    console.log("CountCreatedUsers (client streaming):", await countCreatedUsers());
    console.log("UserChat (bidirectional):", await userChat());
  } catch (error) {
    console.error("gRPC client error:", error.message || error);
  }
}

if (require.main === module) {
  run();
}

module.exports = { client, unary, listUsersStream, run };
