# Installation

## Requirements

| | |
|---|---|
| Node.js | 20.19 or newer (22 LTS recommended) |
| npm | 10 or newer, installed with Node.js |
| Disk space | ~250 MB once dependencies are installed |
| OS | Windows, macOS or Linux |

Check what you have:

```bash
node --version
npm --version
```

If Node is missing or older, install the LTS build from <https://nodejs.org>.

## 1. Install dependencies

Open a terminal in the project folder and run:

```bash
npm install
```

This downloads the packages listed in `package.json` into a local
`node_modules` folder. It takes a minute or two the first time. You only need
to do it once per machine.

## 2. Start the development server

```bash
npm run dev
```

Vite prints a local address, normally <http://localhost:5173>. Open it in a
browser. The site reloads automatically as you edit files, so you can keep it
running while you work through CUSTOMIZATION.md.

Press `Ctrl+C` in the terminal to stop it.

## 3. Build for production

```bash
npm run build
```

This writes optimised static files into a `dist` folder. That folder is what
you upload to your host — see DEPLOYMENT.md.

To check the production build locally before uploading:

```bash
npm run preview
```

## All available commands

| Command | What it does |
|---|---|
| `npm install` | Install dependencies. Run once, first. |
| `npm run dev` | Development server with live reload. |
| `npm run build` | Production build into `dist/`. |
| `npm run preview` | Serve the production build locally. |
| `npm run lint` | Check code style with Oxlint. |
| `npm run smoke` | Render every page and assert nothing is broken. |

`npm run smoke` is a quick self-check. It renders all four pages and fails
loudly if a page throws, if your business details aren't reaching the output,
or if a service is missing its icon or image paths. Worth running after you
edit `businessData.js`.

## Troubleshooting

**`npm` is not recognised** — Node.js isn't installed, or the terminal was open
before you installed it. Close and reopen the terminal.

**`EACCES` or permission errors on install** — you're likely in a protected
folder. Move the project somewhere under your own user directory.

**Port 5173 already in use** — another dev server is running. Stop it, or run
`npm run dev -- --port 3000`.

**A blank page after `npm run build`** — you're opening `dist/index.html`
directly from the filesystem. It needs to be served over HTTP; use
`npm run preview` instead.

**Install fails behind a corporate proxy** — set `npm config set proxy` and
`npm config set https-proxy` to your proxy address, then retry.
