# DocuMind AI – AI Document Assistant

An AI-powered document assistant designed to help users upload, manage, and interact with PDF documents through natural language.

## About the Project

DocuMind AI is a portfolio project focused on combining modern web development technologies with Artificial Intelligence.

The goal is to build an application where users can upload PDF documents, ask questions about their content, and receive contextual answers supported by document references.

## Current Features

- Modern dashboard interface.
- PDF document upload interface.
- Drag-and-drop file selection.
- PDF file validation.
- File size validation (10 MB).
- Document processing status visualization.
- Document history interface.
- Responsive application layout.

*Note: Document upload and processing are currently simulated on the frontend. Backend integration is planned.*

## Tech Stack

**Frontend**
- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Axios
- Lucide React
- React Dropzone

**Planned Backend**
- Node.js
- Express
- PostgreSQL
- AI / Large Language Models
- Retrieval-Augmented Generation (RAG)

## Project Structure

```text
ai-document-assistant/
├── frontend/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── hooks/
│       ├── services/
│       └── types/
├── backend/
├── database/
├── docs/
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/Payrouse/ai-document-assistant.git
```

Navigate to the frontend:

```bash
cd ai-document-assistant/frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the application at:

`http://localhost:5173`

## Development Roadmap

- [x] Dashboard interface
- [x] PDF upload interface
- [x] Drag-and-drop functionality
- [x] Document validation
- [x] Document history interface
- [ ] Interactive document chat
- [ ] Backend API with Node.js and Express
- [ ] PostgreSQL database integration
- [ ] PDF text extraction
- [ ] AI-powered document question answering
- [ ] RAG implementation with document references
- [ ] Authentication and user management
- [ ] Deployment

## Project Status

**Currently in development.**

This project is being developed as part of my professional portfolio to demonstrate full-stack development and practical AI integration skills.

## Author

**Leonardo Bone**

GitHub: [@Payrouse](https://github.com/Payrouse)