# Wikikonta

A React and Vite dashboard displaying live statistics for the Basque-language
Wikipedia. The interface is in Basque and receives updates through STOMP over
WebSocket.

The dashboard offers daily, monthly, yearly, and all-time statistics. Each period
shows the edit count, top edited articles, and top editors. Daily statistics
also show the 10 most recently modified articles.

The daily view displays these columns in order:

1. **Aldatutako Azken artikuluak**: the 10 most recently modified articles.
2. **Top Aldatutako artikuluak**: articles ranked by edit count.
3. **Top Aldatzaileak**: contributors ranked by edit count.

## Requirements

- **Node.js 22.12 or later** is recommended. The current build and lint commands
  have also been run successfully with Node.js 18.19.1, but Node.js 18 is
  end-of-life and should not be used for new deployments.
- **Yarn Classic 1.22.x**, matching the committed `yarn.lock`.
- A modern browser with WebSocket support.
- Access to a running STOMP backend to receive live statistics.

## Installation

```sh
git clone https://github.com/ferpinan/wikimedia-eu-web.git
cd wikimedia-eu-web
yarn install --frozen-lockfile
```

Keep `yarn.lock` committed when updating dependencies. Do not mix package-manager
lockfiles.

## Configuration

### WebSocket backend

Connection settings are currently defined in `src/useWebSocket.js`; no environment
variables or `.env` file are required or read by the application.

| Setting | Default |
| --- | --- |
| Broker URL | `wss://ferpinan.eus/stats-ws` |
| Subscription destinations | `/topic/daily-stats`, `/topic/monthly-stats`, `/topic/yearly-stats`, `/topic/alltime-stats` |
| Reconnection delay | `5000` ms |
| Incoming heartbeat | `10000` ms |
| Outgoing heartbeat | `10000` ms |

To use a different backend, update `brokerURL` and, if needed, the topic
destinations in that file. For local development, use a `ws://` URL pointing to
your local backend. Pages served over HTTPS must use `wss://`.

The client subscribes to `/topic/daily-stats`, `/topic/monthly-stats`,
`/topic/yearly-stats`, and `/topic/alltime-stats`. Each topic must publish a
complete statistics snapshot using the message format below. The monthly,
yearly, and all-time snapshots do not need a `recentArticles` field.

The endpoint must support STOMP over a native WebSocket connection. The frontend
does not use a SockJS transport or a REST fallback. Configure the backend to
accept the frontend's origin and ensure any reverse proxy supports WebSocket
upgrade requests.

### Message format

Each message must contain a complete JSON statistics snapshot:

```json
{
  "editCount": 42,
  "recentArticles": [
    { "name": "Bilbo", "score": 1796120400000 }
  ],
  "articleRanking": [
    { "name": "Bilbo", "score": 12 }
  ],
  "userRanking": [
    { "name": "ExampleUser", "score": 7 }
  ]
}
```

Names must be strings. Ranking scores represent edit counts. For
`recentArticles`, the score represents a timestamp and is not displayed. The
backend must send recent articles in the desired newest-first order: the
frontend preserves the received order and displays only the first 10 entries.

The loading indicator remains visible until the first JSON object is received,
not merely until the connection opens. After initial loading, the dashboard
keeps the previous statistics visible during reconnection attempts.

### Vite settings

Development server, build, and plugin settings belong in `vite.config.js`.
For deployment under a subpath, review both Vite's `base` option and the
root-relative `/icons.svg` and `/favicon.svg` asset references; changing `base`
alone is not sufficient for all current asset paths.

## Development

```sh
yarn dev
```

Open the URL printed in the terminal, normally `http://localhost:5173`.
Vite provides hot module replacement as source files change.

To expose the development server to other devices on your network:

```sh
yarn dev --host 0.0.0.0
```

Use the development server only on trusted networks; it is not a production
server. Starting it does not start the statistics backend.

## Production build

```sh
yarn build
```

The generated static site is written to `dist/`. Deploy the contents of that
directory to a static hosting provider or web server. Node.js is needed to
build the site, but not to serve the generated files.

Backend configuration is bundled at build time. After changing connection
settings, rebuild and redeploy the site.

## Previewing the build

```sh
yarn preview
```

Build first, then open the URL printed in the terminal, normally
`http://localhost:4173`. This command serves the existing `dist/` output for
local verification; it is not intended as a production server.

## Code quality

```sh
yarn lint
```

ESLint checks JavaScript, JSX, and React hook rules. There is currently no
automated test script configured.

## Available commands

| Command | Purpose |
| --- | --- |
| `yarn dev` | Start the development server |
| `yarn build` | Create the production build in `dist/` |
| `yarn preview` | Preview an existing production build |
| `yarn lint` | Run ESLint |

## Project structure

```text
public/                           Static icons and favicon
src/
  assets/                         Images and other imported assets
  components/
    Header/                       Logo and daily edit counter
    RankingSection/               Rankings and initial loading indicator
    Footer/                       Project and author links
  App.jsx                         Dashboard composition
  App.css                         Dashboard layout
  index.css                       Global styles and theme variables
  main.jsx                        React entry point
  useWebSocket.js                 STOMP connection and statistics state
index.html                        HTML entry point and metadata
vite.config.js                    Vite configuration
eslint.config.js                  ESLint configuration
```

Each main component has its own directory containing its JSX and CSS files.

## Troubleshooting

- **Loading never finishes:** inspect the browser's Network and Console panels.
  Verify that the WebSocket connects, the STOMP subscription succeeds, and the
  backend publishes a JSON object to `/topic/daily-stats`. A connected socket
  without a message will leave the loading indicator visible.
- **Connection fails after deployment:** check the broker URL, TLS certificate,
  allowed origins, and reverse proxy WebSocket support. An HTTPS page cannot
  connect to an insecure `ws://` endpoint.
- **Port already in use:** Vite normally selects another available port. Use the
  terminal's reported URL or set a port explicitly with `yarn dev --port 5174`.
- **Node.js compatibility errors:** switch to the recommended Node.js version,
  reinstall dependencies with `yarn install --frozen-lockfile`, and retry.
