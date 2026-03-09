const { startGrpcServer } = require("./grpcServer");
const { startRestServer } = require("./restServer");
const { runBenchmarks } = require("./benchmark");
const { run: runGrpcClientDemo } = require("./grpcClient");

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function run() {
  const grpcServer = startGrpcServer();
  const restServer = startRestServer();

  // Wait briefly so both servers are fully ready before benchmark calls.
  await wait(600);

  try {
    console.log("=== gRPC Client Demo ===");
    await runGrpcClientDemo();
    console.log("=== Benchmark ===");
    await runBenchmarks();
  } finally {
    await new Promise((resolve) => grpcServer.tryShutdown(resolve));
    await new Promise((resolve) => restServer.close(resolve));
  }
}

run().catch((error) => {
  console.error("Lab run failed:", error.message || error);
  process.exit(1);
});
