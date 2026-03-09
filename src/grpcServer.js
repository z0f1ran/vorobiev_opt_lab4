const grpc = require("@grpc/grpc-js");
const protoLoader = require("@grpc/proto-loader");
const path = require("path");
const { createStore } = require("./data");

const PROTO_PATH = path.join(__dirname, "..", "proto", "api.proto");
const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
  keepCase: false,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true
});

const usersProto = grpc.loadPackageDefinition(packageDefinition).users;
const store = createStore();

function getUser(call, callback) {
  const user = store.getUser(call.request.id);
  if (!user) {
    callback({ code: grpc.status.NOT_FOUND, message: "User not found" });
    return;
  }
  callback(null, user);
}

function createUser(call, callback) {
  const { name, email } = call.request;
  if (!name || !email) {
    callback({ code: grpc.status.INVALID_ARGUMENT, message: "name and email are required" });
    return;
  }
  callback(null, store.createUser(name, email));
}

function deleteUser(call, callback) {
  const success = store.deleteUser(call.request.id);
  callback(null, {
    success,
    message: success ? "User deleted" : "User not found"
  });
}

function listUsers(_, callback) {
  callback(null, { users: store.listUsers() });
}

function listUsersStream(call) {
  const users = store.listUsers();
  users.forEach((user) => call.write(user));
  call.end();
}

function countCreatedUsers(call, callback) {
  let count = 0;
  call.on("data", (chunk) => {
    if (chunk.name && chunk.email) {
      store.createUser(chunk.name, chunk.email);
      count += 1;
    }
  });
  call.on("end", () => {
    callback(null, { count });
  });
}

function userChat(call) {
  call.on("data", (request) => {
    const user = store.getUser(request.id);
    if (user) {
      call.write(user);
    }
  });

  call.on("end", () => {
    call.end();
  });
}

function startGrpcServer() {
  const server = new grpc.Server();
  server.addService(usersProto.UserService.service, {
    GetUser: getUser,
    CreateUser: createUser,
    DeleteUser: deleteUser,
    ListUsers: listUsers,
    ListUsersStream: listUsersStream,
    CountCreatedUsers: countCreatedUsers,
    UserChat: userChat
  });

  server.bindAsync("0.0.0.0:50051", grpc.ServerCredentials.createInsecure(), (error) => {
    if (error) {
      console.error("gRPC server bind error:", error);
      return;
    }
    server.start();
    console.log("gRPC server is running on port 50051");
  });

  return server;
}

if (require.main === module) {
  startGrpcServer();
}

module.exports = { startGrpcServer };
