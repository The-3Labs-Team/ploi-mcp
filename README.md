# Ploi MCP Server

An MCP (Model Context Protocol) server that exposes [Ploi.io](https://ploi.io) API functionality as tools for AI assistants like Claude.

Deploy your sites with a simple "deploy" command - no clicking around in dashboards!

## Features

- **One-command deployments** - Just say "deploy" and watch it happen
- **Auto-wait** - Deployments wait for completion and report success/failure
- **Project linking** - Link projects to Ploi sites with `.ploi.json`
- **Full server management** - List, restart, view logs
- **Site management** - Deploy, suspend, resume, view logs
- **Database management** - List databases, create backups

## Quick Start

1. Get your API token from [Ploi API Keys](https://ploi.io/profile/api-keys)

2. Add to Claude Code (`~/.claude.json`):
```json
{
  "mcpServers": {
    "ploi": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "ploi-mcp"],
      "env": {
        "PLOI_API_TOKEN": "your_token_here"
      }
    }
  }
}
```

3. Restart Claude Code

4. Link your project:
```
"Link this project to mydomain.com"
```

5. Deploy anytime:
```
"deploy"
```

## Installation

### Global Install

```bash
npm install -g ploi-mcp
```

### Or use npx (no install needed)

```bash
npx ploi-mcp
```

## Configuration

### Claude Code

Add to `~/.claude.json`:

```json
{
  "mcpServers": {
    "ploi": {
      "type": "stdio",
      "command": "ploi-mcp",
      "env": {
        "PLOI_API_TOKEN": "your_token_here"
      }
    }
  }
}
```

### Claude Desktop

Add to config file:
- **macOS**: `~/Library/Application Support/Claude/claude_desktop_config.json`
- **Windows**: `%APPDATA%\Claude\claude_desktop_config.json`

```json
{
  "mcpServers": {
    "ploi": {
      "command": "npx",
      "args": ["-y", "ploi-mcp"],
      "env": {
        "PLOI_API_TOKEN": "your_token_here"
      }
    }
  }
}
```

## Project Setup

Link a project to its Ploi site for one-command deployments:

```
"Link this project to mydomain.com"
```

This creates `.ploi.json` in your project:

```json
{
  "server_id": 12345,
  "site_id": 67890
}
```

Now just say `"deploy"` and it will:
1. Trigger deployment
2. Wait for completion (polling every 5 seconds)
3. Report success or failure

## Available Tools

### Project Tools (use these!)

| Tool | Description |
|------|-------------|
| `deploy_project` | Deploy current project and wait for completion |
| `init_project` | Link project to a Ploi site by domain |
| `get_project_deploy_status` | Check deployment status |

### Server Management

| Tool | Description |
|------|-------------|
| `list_servers` | List all servers |
| `get_server` | Get server details |
| `restart_server` | Restart a server |
| `get_server_logs` | Get server logs (auth, error, lastlog, syslog) |

### Site Management

| Tool | Description |
|------|-------------|
| `list_sites` | List sites on a server |
| `get_site` | Get site details |
| `deploy_site` | Deploy a site and wait for completion |
| `get_site_logs` | Get deployment logs |
| `suspend_site` | Suspend a site |
| `resume_site` | Resume a suspended site |
| `find_site_by_domain` | Search for a site by domain |

### Database Management

| Tool | Description |
|------|-------------|
| `list_databases` | List databases on a server |
| `create_database_backup` | Create a database backup |

## Example Commands

```
"List my servers"
"Deploy"
"Deploy mydomain.com"
"Link this project to staging.mydomain.com"
"Show deployment logs"
"Restart the server"
"Create a backup of the production database"
```

## Development

```bash
# Clone
git clone https://github.com/sudanese/ploi-mcp.git
cd ploi-mcp

# Install
npm install

# Build
npm run build

# Watch mode
npm run dev

# Link for local testing
npm link
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - see [LICENSE](LICENSE) for details.
