# Elementum

This project now includes a complete, working Docker setup as required by the submission guidelines.

## Run with Docker (recommended)

### Option 1: Docker Compose

```bash
docker compose up --build
```

Open: http://localhost:8080

### Option 2: Docker CLI

```bash
docker build -t elementum-app .
docker run --rm -p 8080:80 elementum-app
```

Open: http://localhost:8080

## Docker files included

- [Dockerfile](Dockerfile)
- [docker-compose.yml](docker-compose.yml)
- [nginx.conf](nginx.conf)
- [.dockerignore](.dockerignore)
