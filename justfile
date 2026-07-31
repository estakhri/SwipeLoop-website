set dotenv-load := true

default:
    @just --list

# Install dependencies for local development
install:
    npm ci

# Run the development server
dev:
    npm run dev

# Install dependencies and launch locally with one command
launch: install
    npm run dev

# Run every local quality gate
check:
    npm run check

# Build and run the production container
docker-up:
    docker compose up --build

# Stop the production container
docker-down:
    docker compose down

# Build the production image without starting it
docker-build:
    docker build -t swipeloop-website .
