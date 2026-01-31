#!/usr/bin/env node

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { PloiClient } from "./client.js";
import { registerAllTools } from "./tools/index.js";

function getToken(): string {
  // Check CLI arguments first: --token or -t
  const args = process.argv.slice(2);
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--token" || args[i] === "-t") {
      const token = args[i + 1];
      if (token) return token;
    }
    if (args[i]?.startsWith("--token=")) {
      return args[i].split("=")[1] ?? "";
    }
  }

  // Fall back to environment variable
  const envToken = process.env.PLOI_API_TOKEN;
  if (envToken) return envToken;

  console.error("Error: PLOI_API_TOKEN is required");
  console.error("");
  console.error("Usage:");
  console.error("  ploi-mcp --token YOUR_TOKEN");
  console.error("  PLOI_API_TOKEN=YOUR_TOKEN ploi-mcp");
  console.error("");
  console.error("Get your token at: https://ploi.io/profile/api-keys");
  process.exit(1);
}

async function main() {
  const token = getToken();
  const client = new PloiClient(token);

  const server = new McpServer({
    name: "ploi-mcp",
    version: "0.1.0",
  });

  registerAllTools(server, client);

  const transport = new StdioServerTransport();
  await server.connect(transport);

  console.error("Ploi MCP server started");
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
