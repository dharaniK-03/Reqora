# Reqora
AI powered requirements engineering and management system

Reqora helps Business Analysts (BAs) manage the software requirements process, from collecting stakeholder requirements to analysis, documentation, development artifacts and UAT preparation. AI outputs are always reviewed and approved by a BA.

## Features (planned modules)

Each module has a matching folder in the backend (`Modules/`), the backend tests and the frontend (`features/`).

| # | Module | Folder |
|---|---|---|
| 1 | Project and stakeholder management | `Projects` |
| 2 | Stakeholder and BA requirement submission | `Submissions` |
| 3 | AI requirement extraction and analysis (classification, ambiguity, duplicates, quality) | `Requirements` |
| 4 | AI requirement prioritization (MoSCoW) | `Prioritization` |
| 5 | AI conflict detection and resolution | `Conflicts` |
| 6 | BRD and SRS generation and editing | `Documents` |
| 7 | Stakeholder review and approval | `Reviews` |
| 8 | Development artifacts (user stories, use cases, acceptance criteria, traceability matrix) | `Artifacts` |
| 9 | UAT scenario generation and requirement validation reports | `Uat` |

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React, TypeScript, Vite, Tailwind CSS, shadcn/ui, TanStack Query, React Router, Lexical |
| Backend | ASP.NET Core Web API (C#, .NET 10), Entity Framework Core, ASP.NET Core Identity |
| Database | PostgreSQL on Neon with pgvector |
| AI | Ollama (`qwen3:4b`, `all-minilm`), optional hosted API for document generation |
| Documents and diagrams | Open XML SDK (DOCX), browser print (PDF), DiffPlex, PlantUML, Mermaid.js |
| Tests | xUnit, Vitest |
| Tools | Git, GitHub, VS Code |

## Project structure

```
backend/
  src/Reqora.Api/
    Modules/        One folder per module: endpoints, services, DTOs
    Ai/             Providers (Ollama, hosted), Prompts, JSON Schemas
    Auth/           Identity setup, roles and policies
    Common/         Shared helpers and error handling
    Data/           DbContext, Entities, Migrations
    Jobs/           Background job queue and worker
  tests/Reqora.Api.Tests/
frontend/
  src/
    app/            Routes, providers, layout
    components/ui/  shadcn/ui components
    features/       One folder per module, plus auth
    lib/            API client and shared utilities
docs/               Proposal, architecture, decisions, diagrams
data/
  submissions/      Sample raw submissions (fake data only)
  labels/           Hand-labelled expected results for AI evaluation
```

Empty folders contain a `.gitkeep` file. Delete it when you add the first real file.

## Getting started

### Prerequisites

- .NET 10 SDK
- Node.js (LTS)
- Ollama
- A Neon PostgreSQL project

### Generate the projects (first time only)

Backend, run from `backend/`:

```
dotnet new sln -n Reqora
dotnet new webapi --use-controllers -f net10.0 -n Reqora.Api -o src/Reqora.Api
dotnet new xunit -f net10.0 -n Reqora.Api.Tests -o tests/Reqora.Api.Tests
dotnet sln add src/Reqora.Api tests/Reqora.Api.Tests
dotnet add tests/Reqora.Api.Tests reference src/Reqora.Api
```

Frontend, run from `frontend/`. When asked about existing files, choose **Ignore files and continue**, because the other option deletes them:

```
npm create vite@latest . -- --template react-ts
npm install
```

### Download the AI models

```
ollama pull qwen3:4b
ollama pull all-minilm
```

### Secrets

Never commit connection strings or API keys. Store them with `dotnet user-secrets`.

## Status

Early development: project setup and design
