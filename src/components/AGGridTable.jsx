// src/components/AGGridTable.jsx
import React, { useMemo, useRef, useState } from 'react';
import { AgGridReact } from 'ag-grid-react';

// Your install has Quartz theme
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-quartz.css';

export default function AGGridTable({ rows, theme }) {
  const [quickFilter, setQuickFilter] = useState('');
  const gridRef = useRef(null);

  const columnDefs = useMemo(() => [
    {
      headerName: 'Personal Info',
      children: [
        { field: 'id', headerName: 'Id', width: 90 },
        { field: 'firstName', headerName: 'First Name' },
        { field: 'lastName', headerName: 'Last Name' },
        { field: 'email', headerName: 'Email', flex: 1 }
      ]
    },
    {
      headerName: 'Job Details',
      children: [
        // Use Department for grouping, but HIDE the source column so it doesn't render twice
        { field: 'department', headerName: 'Department', rowGroup: true, hide: true },
        { field: 'position', headerName: 'Position', flex: 1 },
        { field: 'manager', headerName: 'Manager' }
      ]
    },
    {
      headerName: 'Performance',
      children: [
        { field: 'projectsCompleted', headerName: 'Projects Completed' },
        { field: 'performanceRating', headerName: 'Rating' }
      ]
    },
    {
      headerName: 'Misc',
      children: [
        { field: 'age', headerName: 'Age' },
        { field: 'location', headerName: 'Location' },
        {
          field: 'isActive',
          headerName: 'Active',
          cellRenderer: params =>
            params.value
              ? <span className="active-pill">Active</span>
              : <span className="inactive-pill">Inactive</span>
        },
        {
          field: 'salary',
          headerName: 'Salary',
          valueFormatter: params =>
            typeof params.value === 'number'
              ? `$${params.value.toLocaleString()}`
              : params.value,
          filter: 'agNumberColumnFilter'
        }
      ]
    },
    {
      headerName: 'Skills',
      children:[
        {
          field: 'skills',
          headerName: 'Skills',
          flex: 1,
          cellRenderer: params => (
            <div className="skills-wrapper">
              {(params.value || []).map((s, i) => (
                <span key={i} className="skill-chip">{s}</span>
              ))}
            </div>
          )
        }
      ]
    }
  ], []);

  const defaultColDef = useMemo(() => ({
    resizable: true,
    sortable: true,
    filter: true
  }), []);

  // Single “Department” group column on the left
  

  const onExport = () => {
    gridRef.current?.api?.exportDataAsCsv();
  };

  const onReset = () => {
    gridRef.current?.columnApi?.resetColumnState();
    gridRef.current?.api?.setFilterModel(null);
    gridRef.current?.api?.setSortModel(null);
  };

  return (
    <div className="table-container">
      <div className="top-bar">
        <input
          type="text"
          placeholder="Search…"
          value={quickFilter}
          onChange={e => setQuickFilter(e.target.value)}
        />
        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={onReset}>Reset Layout</button>
          <button onClick={onExport}>Export CSV</button>
        </div>
      </div>

      <div className={theme} style={{ height: '80vh', width: '100%' }}>
        <AgGridReact
          ref={gridRef}
          rowData={rows}
          columnDefs={columnDefs}
          defaultColDef={defaultColDef}
          // Show grouped rows in a single auto group column
          groupDisplayType="singleColumn"
        //   autoGroupColumnDef={autoGroupColumnDef}
          animateRows
          sideBar
          quickFilterText={quickFilter}
          // groupIncludeFooter
          // groupIncludeTotalFooter
        />
      </div>
    </div>
  );
}
