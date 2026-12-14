# Reqora
AI powered requirements engineering and management system

Reqora helps Business Analysts (BAs) manage the software requirements process, from collecting stakeholder requirements to analysis, documentation, development artifacts and UAT preparation. AI outputs are always reviewed and approved by a BA.

## Features (planned modules)

1. Project and stakeholder management
2. Stakeholder and BA requirement submission
3. AI requirement extraction and analysis (classification, ambiguity, duplicates, quality)
4. AI requirement prioritization (MoSCoW)
5. AI conflict detection and resolution
6. BRD and SRS generation and editing
7. Stakeholder review and approval
8. Development artifacts (user stories, use cases, acceptance criteria, traceability matrix)
9. UAT scenario generation and requirement validation reports

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React, TypeScript, Tailwind CSS, Lexical |
| Backend | ASP.NET Core Web API (C#), Entity Framework Core, ASP.NET Core Identity |
| Database | PostgreSQL with pgvector |
| AI | Ollama (local pre-trained models), embedding model |
| Documents and diagrams | Open XML SDK, LibreOffice, PlantUML, Mermaid.js |
| Tools | Docker, Git, GitHub |

## Project structure

```
backend/    ASP.NET Core API
frontend/   React app
docs/       Design documents and diagrams
data/       Labelled test data for AI evaluation
```

## Getting started

### Prerequisites

- Docker Desktop
- .NET SDK
- Node.js
- Ollama

### Start the database

```
docker compose up -d
```

### Run the backend

Instructions will be added when the backend is created.

## Status

Early development: project setup and design