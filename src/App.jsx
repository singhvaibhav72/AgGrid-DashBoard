import React from 'react';
import Dashboard from './pages/Dashboard';

export default function App() {
  // Quartz is present in your node_modules
  const theme = 'ag-theme-quartz';

  return (
    <div className={`app-container ${theme}`}>
      <header className="app-header">
        <h1>FactWise – Advanced Employee Dashboard</h1>
      </header>
      <Dashboard theme={theme} />
    </div>
  );
}
