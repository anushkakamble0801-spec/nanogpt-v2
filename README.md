# nanoGPT-v2

A full-stack GPT text generation application built using PyTorch, FastAPI, React, and Docker.

The project combines a GPT language model trained on Shakespeare's text with a web interface that allows users to interact with the model and generate text.

## Features

- GPT-based text generation using PyTorch
- Custom FastAPI backend for model inference
- React-based interactive frontend
- Nginx reverse proxy for API communication
- Dockerized frontend and backend
- Docker Compose for running the complete application

## Architecture

```text
              User
               |
               v
        React Frontend
               |
               v
          Nginx Proxy
               |
               v
         FastAPI Backend
               |
               v
        PyTorch GPT Model
               |
               v
        Generated Text
```

## Tech Stack

| Technology | Purpose |
|---|---|
| Python | Backend and model development |
| PyTorch | GPT model implementation |
| FastAPI | Inference API |
| React | Frontend interface |
| JavaScript | Frontend functionality |
| Nginx | Reverse proxy and frontend serving |
| Docker | Containerization |
| Docker Compose | Multi-container orchestration |

## Getting Started

### Prerequisites

- Docker Desktop
- Git

### Clone the repository

```bash
git clone https://github.com/anushkakamble0801-spec/nanogpt-v2.git

cd nanogpt-v2
```

### Run with Docker Compose

Build and start the application:

```bash
docker compose up --build -d
```

### Access the application

- Frontend: http://localhost:8080
- Backend API: http://localhost:8000
- API Documentation: http://localhost:8000/docs

### Stop the application

```bash
docker compose down
```

## Project Structure

```text
nanogpt-v2/
│
├── backend/
│   ├── app/
│   │   └── main.py
│   └── Dockerfile
│
├── frontend/
│   ├── src/
│   ├── Dockerfile
│   ├── nginx.conf
│   └── vite.config.js
│
├── docker-compose.yml
└── README.md
```

## Learning Objectives

This project explores:

- Transformer-based language models
- GPT inference and text generation
- Building REST APIs with FastAPI
- Connecting frontend applications with ML backends
- Containerizing machine learning applications
- Managing communication between Docker containers

## Limitations

- The model is trained on Shakespeare's text and generates Shakespeare-style text.
- It is an educational language model, not a general-purpose conversational AI.
- Generated text may be incoherent or grammatically incorrect.

## Future Improvements

- Experiment with different model architectures.
- Improve generation quality.
- Add configurable generation parameters.
- Deploy the application to a cloud platform.

---

**Built as a learning project exploring the intersection of Deep Learning and Software Engineering.**