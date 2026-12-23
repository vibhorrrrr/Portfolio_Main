import React from 'react';
import { createRoot } from 'react-dom/client';
import NotebookApp from './notebook/NotebookApp';

const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(
    <React.StrictMode>
      <NotebookApp />
    </React.StrictMode>
  );
}
