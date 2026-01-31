# Ploi MCP Server

## Project Overview
An MCP (Model Context Protocol) server that exposes Ploi.io API functionality as tools for AI assistants like Claude.

## Tech Stack
- TypeScript with ES modules
- @modelcontextprotocol/sdk for MCP protocol
- Zod for input validation
- STDIO transport

## Project Structure
```
src/
├── index.ts          # CLI entry point, MCP server setup
├── client.ts         # Ploi API client (typed HTTP requests)
└── tools/
    ├── index.ts      # Tool registration barrel
    ├── servers.ts    # Server management tools
    ├── sites.ts      # Site management + deploy tools
    └── databases.ts  # Database tools
```

## Commands
```bash
npm run build    # Compile TypeScript to build/
npm run dev      # Watch mode for development
```

## Testing Locally
```bash
# Build and run with token
npm run build
node build/index.js --test --token YOUR_TOKEN

# Or link globally for testing
npm link
ploi-mcp --test --token YOUR_TOKEN
```

## Key Patterns

### Tool Naming
Use `snake_case` for all MCP tool names (MCP convention).

### API Client
All Ploi API calls go through `PloiClient` in `src/client.ts`. Add new methods there, not in tool files.

### Tool Registration
Tools are registered in `src/tools/index.ts` via `registerAllTools()`.

### Version Management
Update version in both:
- `package.json` (npm version)
- `src/index.ts` (CLI --version output)

## Publishing
```bash
npm run build
npm version patch  # or minor/major
npm publish --otp=CODE
git push origin main --tags
```

## Git Rules
- **NEVER** commit unless explicitly asked by the user
- **NEVER** push unless explicitly asked by the user
- **NEVER** add Co-Authored-By lines to commits
