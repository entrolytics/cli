<div align="center">
- <img src="https://raw.githubusercontent.com/entrolytics/.github/main/media/entrov2.png" alt="Entrolytics" width="64" height="64">

[![npm](https://img.shields.io/npm/v/@entrolytics/cli.svg?logo=npm)](https://www.npmjs.com/package/@entrolytics/cli)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-24.22.3+-339933.svg?logo=node.js&logoColor=white)](https://nodejs.org/)

</div>

---

## Overview

**@entrolytics/cli** is the official command-line interface for Entrolytics - first-party growth analytics for the edge. Set up projects, verify tracking, and view analytics directly from your terminal.

**Why use this CLI?**

- One-command project setup with `entrolytics init`
- Auto-detects Next.js, React, Vue, Svelte, and Astro
- Verify tracking is working without leaving terminal
- View real-time analytics and manage short links

## Key Features

<table>
<tr>
<td width="50%">

### Setup & Management

- `entrolytics init` - One-command setup
- Auto framework detection
- Safe .env management
- OAuth authentication

</td>
<td width="50%">

### Analytics & Tools

- Real-time visitor count
- Top pages, referrers, countries
- Link shortener management
- Framework-specific snippets

</td>
</tr>
</table>

## Quick Start

<table>
<tr>
<td align="center" width="25%">
<img src="https://api.iconify.design/lucide:download.svg?color=%236366f1" width="48"><br>
<strong>1. Install</strong><br>
<code>npm i -g @entrolytics/cli</code>
</td>
<td align="center" width="25%">
<img src="https://api.iconify.design/lucide:terminal.svg?color=%236366f1" width="48"><br>
<strong>2. Initialize</strong><br>
<code>entrolytics init</code>
</td>
<td align="center" width="25%">
<img src="https://api.iconify.design/lucide:check-circle.svg?color=%236366f1" width="48"><br>
<strong>3. Verify</strong><br>
<code>entrolytics verify</code>
</td>
<td align="center" width="25%">
<img src="https://api.iconify.design/lucide:bar-chart-3.svg?color=%236366f1" width="48"><br>
<strong>4. View Stats</strong><br>
<code>entrolytics stats</code>
</td>
</tr>
</table>

## Installation

```bash
npm install -g @entrolytics/cli

# or

pnpm add -g @entrolytics/cli
```

```bash

# Initialize Entrolytics in your project (recommended)

cd your-project
entrolytics init

# Verify tracking is working

entrolytics verify

# View analytics

entrolytics stats <website-id>
```

## Features

- 🚀 **One-command setup** - `entrolytics init` configures everything automatically
- 🔍 **Auto framework detection** - Detects Next.js, React, Vue, Svelte, Astro
- ⚙️ **Safe environment management** - Preserves existing .env variables and comments
- ✅ **Verification tools** - Test tracking without leaving terminal
- 🔄 **Configuration updates** - Easy credential refresh with `entrolytics update`
- 🔐 **OAuth authentication** - Secure token storage
- 📊 **Real-time analytics** - View stats directly in terminal
- 🔗 **Link management** - Create and track short links
- 📝 **Code snippets** - Generate framework-specific integration code

## Commands

### Setup & Initialization

```bash

# Initialize Entrolytics in your project

entrolytics init                          # Auto-detect everything

entrolytics init --framework nextjs       # Specify framework

entrolytics init --domain example.com     # Set domain

entrolytics init --website-id abc-123     # Use existing website

entrolytics init --skip-install           # Don't install package

# Verify tracking is working

entrolytics verify                        # Check current project

entrolytics verify --website-id abc-123   # Check specific website

# Update configuration

entrolytics update                        # Refresh current config

entrolytics update --website-id new-id    # Switch website

entrolytics update --host https://custom  # Change API host

```

### Authentication

```bash
entrolytics login                # Authenticate with Entrolytics

entrolytics logout               # Clear local credentials

entrolytics whoami               # Display current user

entrolytics switch <org>         # Switch active organization

```

### Website Management

```bash
entrolytics sites list                  # List all websites

entrolytics sites add <domain>          # Add new website

entrolytics sites remove <website-id>   # Remove website

entrolytics sites verify <website-id>   # Verify tracking installation

entrolytics sites info <website-id>     # Show website details

```

### Analytics

```bash
entrolytics stats [website-id]                 # Today's overview

entrolytics stats --period 7d                  # Last 7 days

entrolytics stats --period 30d                 # Last 30 days

entrolytics realtime [website-id]              # Live visitor count

entrolytics top pages [website-id]             # Top pages by views

entrolytics top referrers [website-id]         # Top referral sources

entrolytics top countries [website-id]         # Geographic breakdown

```

### Link Shortener

```bash
entrolytics links list                    # List all short links

entrolytics links create <url>            # Create short link

entrolytics links create <url> --slug x   # Create with custom slug

entrolytics links stats <link-id>         # Link click analytics

entrolytics links delete <link-id>        # Delete link

```

### Integration Helpers

```bash
entrolytics snippet --framework next      # Get Next.js snippet

entrolytics snippet --framework react     # Get React snippet

entrolytics snippet --framework astro     # Get Astro snippet

entrolytics snippet --framework vue       # Get Vue snippet

entrolytics snippet --framework html      # Get plain HTML snippet

entrolytics test-event --site <id>        # Send test event

```

## Workflows

### New Project Setup

```bash

# Start a new Next.js project

npx create-next-app@latest my-app
cd my-app

# Set up Entrolytics (one command does it all!)

npx @entrolytics/cli init

# Start your dev server

npm run dev

# Verify tracking is working

npx @entrolytics/cli verify
```

The `init` command will:

1. Authenticate you (opens browser)
2. Detect your framework automatically
3. Create or find your website
4. Add credentials to `.env.local`
5. Optionally install the appropriate package
6. Show you the integration code

### Existing Project

```bash

# Navigate to your project

cd existing-project

# Initialize Entrolytics

entrolytics init

# If you already have a website ID

entrolytics init --website-id abc-123-def --skip-install

# Verify it's working

entrolytics verify
```

### Team Collaboration

```bash

# Team member clones repo

git clone https://github.com/company/project.git
cd project

# Credentials are already in .env.local, just login

entrolytics login

# Verify their setup works

entrolytics verify

# View shared analytics

entrolytics stats
```

### Configuration

```bash
entrolytics config list                   # List all config

entrolytics config get <key>              # Get config value

entrolytics config set <key> <value>      # Set config option

```

**Available config keys:**

- `apiHost` - Entrolytics API URL (default: <https://api.entrolytics.dev>)
- `defaultSiteId` - Default website ID for commands
- `outputFormat` - Output format: `table` or `json`

## Programmatic Usage

You can also use the CLI as a library:

```typescript
import { api, isAuthenticated } from '@entrolytics/cli';

if (isAuthenticated()) {
  const websites = await api.getWebsites();
  console.log(websites.data);
}
```

## Development

```bash

# Install dependencies

pnpm install

# Watch mode

pnpm dev

# Build

pnpm build

# Run locally

node dist/cli.js --help
```

## License

MIT License - see [LICENSE](LICENSE) file for details.
