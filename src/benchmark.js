const { performance } = require("perf_hooks");
const axios = require("axios");
const grpc = require("@grpc/grpc-js");
const protoLoader = require("@grpc/proto-loader");
const path = require("path");
const messages = require("../generated/api_pb");

const PROTO_PATH = path.join(__dirname, "..", "proto", "api.proto");
const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
  keepCase: false,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true
});
const usersProto = grpc.loadPackageDefinition(packageDefinition).users;

const grpcClient = new usersProto.UserService("localhost:50051", grpc.credentials.createInsecure());
const restClient = axios.create({ baseURL: "http://localhost:3000" });

function grpcCall(method, payload) {
  return new Promise((resolve, reject) => {
    grpcClient[method](payload, (error, response) => {
      if (error) {
        reject(error);
        return;
      }
      resolve(response);
    });
  });
}

async function measure(label, iterations, fn) {
  const start = performance.now();
  for (let i = 0; i < iterations; i += 1) {
    await fn();
  }
  const end = performance.now();
  const total = end - start;
  return {
    label,
    iterations,
    totalMs: Number(total.toFixed(2)),
    avgMs: Number((total / iterations).toFixed(3))
  };
}

async function runBenchmarks() {
  const iterations = 100;

  const sampleRestUser = await restClient.get("/users/1");
  const sampleGrpcUser = await grpcCall("GetUser", { id: 1 });
  const sampleRestList = await restClient.get("/users");
  const sampleGrpcList = await grpcCall("ListUsers", {});

  const userMsg = new messages.User();
  userMsg.setId(sampleGrpcUser.id);
  userMsg.setName(sampleGrpcUser.name);
  userMsg.setEmail(sampleGrpcUser.email);

  const listMsg = new messages.UserList();
  sampleGrpcList.users.forEach((item) => {
    const msg = new messages.User();
    msg.setId(item.id);
    msg.setName(item.name);
    msg.setEmail(item.email);
    listMsg.addUsers(msg);
  });

  const sizeMetrics = {
    getUser: {
      restBytes: Buffer.byteLength(JSON.stringify(sampleRestUser.data), "utf8"),
      grpcProtobufBytes: userMsg.serializeBinary().length
    },
    listUsers: {
      restBytes: Buffer.byteLength(JSON.stringify(sampleRestList.data), "utf8"),
      grpcProtobufBytes: listMsg.serializeBinary().length
    }
  };

  const results = [];
  results.push(await measure("REST GetUser", iterations, async () => restClient.get("/users/1")));
  results.push(await measure("gRPC GetUser", iterations, async () => grpcCall("GetUser", { id: 1 })));
  results.push(await measure("REST ListUsers", iterations, async () => restClient.get("/users")));
  results.push(await measure("gRPC ListUsers", iterations, async () => grpcCall("ListUsers", {})));

  console.log("=== Size Metrics (bytes) ===");
  console.table(sizeMetrics);

  console.log("=== Timing Metrics ===");
  console.table(results);

  const summary = {
    iterations,
    sizeMetrics,
    timing: results,
    generatedAt: new Date().toISOString()
  };

  console.log("JSON_SUMMARY_START");
  console.log(JSON.stringify(summary, null, 2));
  console.log("JSON_SUMMARY_END");
}

if (require.main === module) {
  runBenchmarks().catch((error) => {
    console.error("Benchmark failed:", error.message || error);
    process.exit(1);
  });
}

module.exports = { runBenchmarks };
