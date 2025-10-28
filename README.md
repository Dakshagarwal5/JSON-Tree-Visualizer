# JSON Tree Visualizer

A full-stack application for visualizing JSON data as an interactive hierarchical tree structure.

## Project Structure

```
json-tree-visualizer/
├── frontend/          # React + Vite frontend application
└── backend/           # Backend API (to be implemented)
```

## Frontend

The frontend is a React application built with Vite that provides an interactive JSON tree visualizer with the following features:

- **JSON Input & Parsing**: Paste or type JSON data with validation
- **Tree Visualization**: Uses React Flow to display hierarchical structures
- **Search Functionality**: Search by JSON path (e.g., `$.user.address.city`)
- **Interactive Features**: Zoom controls, pan, and drag canvas
- **Theme Toggle**: Light/Dark mode support
- **Export**: Download tree as PNG image
- **Copy Path**: Click nodes to copy their JSON path

### Getting Started (Frontend)

Navigate to the frontend directory and install dependencies:

```bash
cd frontend
npm install
```

Run the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

For more details, see the [frontend README](frontend/README.md).

## Backend

Backend implementation will be added here to provide API endpoints for enhanced functionality.

## Features

- ✅ JSON validation
- ✅ Tree visualization with React Flow
- ✅ Search by JSON path with highlighting
- ✅ Dark/Light mode
- ✅ Download tree as PNG
- ✅ Copy JSON path on node click
- ✅ Zoom, pan, and view controls

## Tech Stack

**Frontend:**
- React 18
- Vite
- React Flow
- html-to-image

**Backend:**
- To be implemented


