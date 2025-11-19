import React, { useState, useEffect } from 'react';
import Table from '../components/Table';
import './Reports.css';

interface AttendanceRecord {
  id: string;
  studentName: string;
  className: string;
  date: string;
  status: 'present' | 'absent';
}

const Reports: React.FC = () => {
  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [selectedClass, setSelectedClass] = useState<string>('all');
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [classes, setClasses] = useState<Array<{ id: string; name: string }>>([]);

  useEffect(() => {
    // Placeholder for future API call
    // fetch('/api/classes').then(...)
    
    const mockClasses = [
      { id: '1', name: 'Math Lecture' },
      { id: '2', name: 'Science Lab' },
    ];
    setClasses(mockClasses);
  }, []);

  useEffect(() => {
    // Placeholder for future API call
    // fetch(`/api/reports?class=${selectedClass}&start=${dateRange.start}&end=${dateRange.end}`).then(...)
    
    // Mock data
    const mockRecords: AttendanceRecord[] = [
      {
        id: '1',
        studentName: 'John Doe',
        className: 'Math Lecture',
        date: new Date().toLocaleDateString(),
        status: 'present',
      },
      {
        id: '2',
        studentName: 'Jane Smith',
        className: 'Math Lecture',
        date: new Date().toLocaleDateString(),
        status: 'present',
      },
      {
        id: '3',
        studentName: 'Bob Johnson',
        className: 'Math Lecture',
        date: new Date().toLocaleDateString(),
        status: 'absent',
      },
    ];
    
    let filtered = mockRecords;
    if (selectedClass !== 'all') {
      const classInfo = classes.find((c) => c.id === selectedClass);
      filtered = filtered.filter((r) => r.className === classInfo?.name);
    }
    
    setRecords(filtered);
  }, [selectedClass, dateRange, classes]);

  const handleExportCSV = () => {
    // Placeholder for future API call
    // fetch('/api/reports/export/csv', { ... }).then(...)
    
    const headers = ['Student Name', 'Class', 'Date', 'Status'];
    const csvContent = [
      headers.join(','),
      ...records.map((r) =>
        [r.studentName, r.className, r.date, r.status].join(',')
      ),
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `attendance-report-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const handleExportPDF = () => {
    // Placeholder for future API call
    // fetch('/api/reports/export/pdf', { ... }).then(...)
    
    alert('PDF export functionality will be implemented with backend integration.');
  };

  const columns = [
    { header: 'Student Name', accessor: 'studentName' },
    { header: 'Class', accessor: 'className' },
    { header: 'Date', accessor: 'date' },
    {
      header: 'Status',
      accessor: 'status',
      render: (status: string) => (
        <span className={`status-badge status-${status}`}>
          {status === 'present' ? '✓ Present' : '✗ Absent'}
        </span>
      ),
    },
  ];

  const presentCount = records.filter((r) => r.status === 'present').length;
  const absentCount = records.filter((r) => r.status === 'absent').length;

  return (
    <div className="reports">
      <h1>Attendance Reports</h1>

      <div className="report-filters">
        <div className="filter-group">
          <label htmlFor="class-filter">Filter by Class:</label>
          <select
            id="class-filter"
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Classes</option>
            {classes.map((cls) => (
              <option key={cls.id} value={cls.id}>
                {cls.name}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="start-date">Start Date:</label>
          <input
            id="start-date"
            type="date"
            value={dateRange.start}
            onChange={(e) =>
              setDateRange({ ...dateRange, start: e.target.value })
            }
            className="filter-input"
          />
        </div>

        <div className="filter-group">
          <label htmlFor="end-date">End Date:</label>
          <input
            id="end-date"
            type="date"
            value={dateRange.end}
            onChange={(e) =>
              setDateRange({ ...dateRange, end: e.target.value })
            }
            className="filter-input"
          />
        </div>
      </div>

      <div className="report-summary">
        <div className="summary-card">
          <h3>Total Records</h3>
          <p className="summary-value">{records.length}</p>
        </div>
        <div className="summary-card">
          <h3>Present</h3>
          <p className="summary-value present">{presentCount}</p>
        </div>
        <div className="summary-card">
          <h3>Absent</h3>
          <p className="summary-value absent">{absentCount}</p>
        </div>
        <div className="summary-card">
          <h3>Attendance Rate</h3>
          <p className="summary-value">
            {records.length > 0
              ? Math.round((presentCount / records.length) * 100)
              : 0}%
          </p>
        </div>
      </div>

      <div className="export-actions">
        <button className="btn-export btn-csv" onClick={handleExportCSV}>
          Export CSV
        </button>
        <button className="btn-export btn-pdf" onClick={handleExportPDF}>
          Export PDF
        </button>
      </div>

      <div className="report-table">
        <Table columns={columns} data={records} />
      </div>
    </div>
  );
};

export default Reports;

