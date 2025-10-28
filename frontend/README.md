# JSON Tree Visualizer

A small React + Vite app that visualizes JSON as a hierarchical tree using **React Flow**.

Features
- Paste JSON or load a sample and visualize.
- Search by JSON path (e.g. `$.user.address.city` or `items[0].name`).
- Highlights matched node and centers the view.
- Zoom / Pan / MiniMap via React Flow controls.
- Dark / Light mode.
- Clear / Reset and Download PNG (export).
- Click a node to copy its JSON path to clipboard.

How to run
1. Install dependencies:
   ```
   npm install
   ```
2. Run dev server:
   ```
   npm run dev
   ```

Build for production:
```
npm run build
```

Notes
- Uses React Flow for layout and rendering.
- The path search matches paths created by the builder (dot notation and array indices).
