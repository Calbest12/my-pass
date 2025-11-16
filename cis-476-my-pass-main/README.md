# MyPass

A secure web-based password management application that helps users store and
manage sensitive data including login credentials, credit cards, identities, and
secure notes. Built with enterprise design patterns including Singleton,
Observer, Mediator, Builder, Proxy, and Chain of Responsibility.

## Features

- **Secure Vault**: Store logins, credit cards, identities, and secure notes
- **Password Generator**: Create strong, customizable passwords
- **Data Masking**: Automatic masking of sensitive information with unmask
  option
- **Auto-Lock**: Session timeout after inactivity
- **Smart Notifications**: Alerts for weak passwords and expiring documents
- **Master Password Recovery**: Secure recovery using security questions
- **Clipboard Protection**: Auto-clear copied sensitive data

## Development Prerequisites

You will need to install Node.js. The best way to install Node.js is with
[Node Version Manager (nvm)](https://github.com/nvm-sh/nvm):

- On Linux & macOS: https://github.com/nvm-sh/nvm#installing-and-updating
- On Windows: https://github.com/coreybutler/nvm-windows#installation--upgrades
  (_IMPORTANT:_
  [run installer as Administrator](https://stackoverflow.com/questions/50563188/access-denied-issue-with-nvm-in-windows-10))

Once you have installed NVM, open a terminal and run:

```bash
nvm install 24 && corepack enable
pnpm install
```

## Getting Started

Run the backend and frontend in separate terminals:

**Backend (Fastify API):**

```bash
nx serve backend
```

The backend will run on `http://localhost:3000`

**Frontend (React UI):**

```bash
nx serve frontend
```

The frontend will run on `http://localhost:4200`

### Installing New Dependencies

**Add a dependency to the workspace:**

```bash
pnpm add <package-name>
```

**Add a dev dependency:**

```bash
pnpm add -D <package-name>
```

**Add a dependency to a specific project:**

```bash
pnpm add <package-name> --filter frontend
pnpm add <package-name> --filter backend
```
