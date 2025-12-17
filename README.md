# Edge AI Inference System

A modern web application for managing edge AI deployments, monitoring devices, and tracking inference performance. Built with React, Express, and in-memory storage for easy local development and deployment.

## Features

- 📊 Real-time device monitoring dashboard
- 🤖 AI model management and comparison
- 📈 Analytics and performance tracking
- ⚡ Live inference logging with WebSocket updates
- 🎨 Modern, responsive UI with dark mode support

## Tech Stack

- **Frontend**: React 18, Vite, TailwindCSS, shadcn/ui
- **Backend**: Node.js, Express
- **Storage**: In-memory (no database required)
- **Real-time**: WebSocket for live updates

## Prerequisites

Before you begin, ensure you have the following installed:

### For Local Development (Node.js)
- [Node.js](https://nodejs.org/) v20.x or higher
- npm v10.x or higher

### For Container Deployment (Podman)
- [Podman](https://podman.io/getting-started/installation) v4.x or higher
- [Podman Compose](https://github.com/containers/podman-compose#installation) v1.x or higher

## Setup and Installation

### Method 1: Local Development with Node.js

This is the fastest way to get started for development purposes.

#### 1. Clone the repository

```bash
git clone <repository-url>
cd edge-ai-inference-system
```

#### 2. Install dependencies

```bash
npm install
```

#### 3. Start the development server

```bash
npm run dev
```

The application will be available at `http://localhost:5000`

#### 4. Build for production

```bash
npm run build
npm start
```

### Method 2: Container Deployment with Podman

This method is ideal for production-like environments and ensures consistency across different systems.

#### What is Podman?

Podman is a daemonless container engine for developing, managing, and running containers. It's a drop-in replacement for Docker with better security features.

#### Installing Podman

##### On macOS

```bash
brew install podman
podman machine init
podman machine start
```

##### On Linux (Ubuntu/Debian)

```bash
sudo apt-get update
sudo apt-get install -y podman
```

##### On Linux (Fedora/RHEL/CentOS)

```bash
sudo dnf install -y podman
```

##### On Windows

Download and install from: https://podman.io/getting-started/installation

#### Installing Podman Compose

```bash
pip3 install podman-compose
```

Or on some systems:

```bash
sudo apt-get install podman-compose
```

#### Running with Podman

##### 1. Clone the repository

```bash
git clone <repository-url>
cd edge-ai-inference-system
```

##### 2. Build and start the container

Using podman-compose:

```bash
podman-compose up --build
```

Or using Podman directly:

```bash
# Build the image
podman build -t edge-ai-inference .

# Run the container
podman run -d \
  --name edge-ai-app \
  -p 5000:5000 \
  -e NODE_ENV=production \
  -e PORT=5000 \
  edge-ai-inference
```

##### 3. Access the application

Open your browser and navigate to `http://localhost:5000`

##### 4. View logs

```bash
# With podman-compose
podman-compose logs -f

# With podman directly
podman logs -f edge-ai-app
```

##### 5. Stop the application

```bash
# With podman-compose
podman-compose down

# With podman directly
podman stop edge-ai-app
podman rm edge-ai-app
```

##### 6. Restart the application

```bash
# With podman-compose
podman-compose restart

# With podman directly
podman restart edge-ai-app
```

#### Advanced Podman Configuration

##### Running in detached mode

```bash
podman-compose up -d
```

##### Rebuilding after code changes

```bash
podman-compose up --build --force-recreate
```

##### Using Docker instead of Podman

The provided configuration also works with Docker:

```bash
# Replace 'podman' with 'docker' in any command
docker build -t edge-ai-inference .
docker run -d -p 5000:5000 edge-ai-inference

# Or use docker-compose
docker-compose up --build
```

## Project Structure

```
.
├── client/              # Frontend React application
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── pages/       # Page components
│   │   ├── lib/         # Utility functions
│   │   └── hooks/       # Custom React hooks
│   └── public/          # Static assets
├── server/              # Backend Express server
│   ├── index.ts         # Server entry point
│   ├── routes.ts        # API routes
│   ├── storage.ts       # In-memory storage
│   ├── websocket.ts     # WebSocket server
│   └── inference.ts     # AI inference logic
├── shared/              # Shared types and schemas
│   └── schema.ts        # Data models and validation
├── Dockerfile           # Container build instructions
├── podman-compose.yml   # Container orchestration config
└── package.json         # Node.js dependencies
```

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run check` - Run TypeScript type checking

## Environment Variables

The application uses the following environment variables:

- `NODE_ENV` - Environment mode (`development` or `production`)
- `PORT` - Server port (default: `5000`)

## Storage

This application uses **in-memory storage** instead of a database. This means:

- ✅ No database setup required
- ✅ Fast development and testing
- ✅ Easy to run anywhere
- ⚠️ Data resets when the server restarts
- ⚠️ Not suitable for production data persistence

The in-memory storage comes pre-seeded with:
- 8 sample edge devices
- 4 AI models (MobileNetV2 variants)
- 50 sample inference logs

## API Endpoints

### Devices
- `GET /api/devices` - List all devices
- `GET /api/devices/:id` - Get device by ID
- `POST /api/devices` - Create new device
- `PATCH /api/devices/:id` - Update device
- `DELETE /api/devices/:id` - Delete device

### Models
- `GET /api/models` - List all models
- `GET /api/models/:id` - Get model by ID
- `POST /api/models` - Create new model
- `PATCH /api/models/:id` - Update model
- `DELETE /api/models/:id` - Delete model

### Deployments
- `GET /api/deployments` - List all deployments
- `POST /api/deployments` - Create new deployment
- `PATCH /api/deployments/:id` - Update deployment

### Analytics
- `GET /api/analytics/metrics` - Get system metrics
- `GET /api/analytics/latency-chart` - Get latency chart data

### Inference
- `POST /api/predict` - Run inference prediction
- `GET /api/model-info/:version` - Get model information

### Health
- `GET /api/health` - Health check endpoint

## Troubleshooting

### Port already in use

If port 5000 is already in use:

```bash
# Find the process using the port
lsof -i :5000

# Kill the process (macOS/Linux)
kill -9 <PID>

# Or use a different port
PORT=3000 npm run dev
```

### Podman machine issues (macOS)

```bash
# Restart Podman machine
podman machine stop
podman machine start

# Check machine status
podman machine list
```

### Container build fails

```bash
# Clean up old images and containers
podman system prune -a

# Rebuild from scratch
podman-compose build --no-cache
```

### WebSocket connection errors

Ensure your browser allows WebSocket connections and that no firewall is blocking the connection.

## Development Tips

1. **Hot Reload**: The development server supports hot module replacement for instant updates
2. **Type Safety**: TypeScript is configured for strict type checking
3. **Code Quality**: Use `npm run check` to verify types before committing
4. **Component Library**: Uses shadcn/ui for consistent, accessible components

## Production Deployment

For production deployment:

1. Build the application: `npm run build`
2. Use a process manager like PM2 or run in a container
3. Consider using a reverse proxy (nginx, Caddy) for SSL/TLS
4. Implement proper logging and monitoring
5. If you need data persistence, replace in-memory storage with a real database

## License

MIT

## Support

For issues, questions, or contributions, please open an issue on the repository.
