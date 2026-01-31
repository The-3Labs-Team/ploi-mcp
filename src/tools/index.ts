import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import type { PloiClient } from "../client.js";
import { registerServerTools } from "./servers.js";
import { registerSiteTools } from "./sites.js";
import { registerDatabaseTools } from "./databases.js";

export function registerAllTools(server: McpServer, client: PloiClient) {
  registerServerTools(server, client);
  registerSiteTools(server, client);
  registerDatabaseTools(server, client);
}
