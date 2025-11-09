import React, { useEffect, useState } from 'react';
import AGGridTable from '../components/AGGridTable';
import localData from '../data/employees.json';

export default function Dashboard({ theme }) {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [source, setSource] = useState('api');

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const res = await fetch('/api/employees');
        if (!res.ok) throw new Error('API not ok');
        const data = await res.json();
        if (!cancelled) {
          setRows(data.employees || []);
          setSource('api');
          setLoading(false);
        }
      } catch {
        // Fallback to local JSON if MSW didn’t start
        if (!cancelled) {
          setRows(localData.employees || []);
          setSource('local');
          setLoading(false);
        }
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="dashboard-wrapper">
      {loading ? (
        <p className="loading">Loading data…</p>
      ) : (
        <>
          <div style={{ marginBottom: 8, fontSize: 12, opacity: 0.7 }}>
            Data source: <b>{source === 'api' ? 'MSW /api/employees' : 'Local JSON fallback'}</b> · Rows: <b>{rows.length}</b>
          </div>
          <AGGridTable rows={rows} theme={theme} />
        </>
      )}
    </div>
  );
}
