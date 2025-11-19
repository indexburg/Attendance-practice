import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Table from '../components/Table';
import './Dashboard.css';

interface Class {
  id: string;
  name: string;
  time: string;
  date: string;
  datetime: string;
  attendanceTaken?: boolean;
}

interface AttendanceOverview {
  totalClasses: number;
  todayClasses: number;
  totalStudents: number;
}

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [classes, setClasses] = useState<Class[]>([]);
  const [overview, setOverview] = useState<AttendanceOverview>({
    totalClasses: 0,
    todayClasses: 0,
    totalStudents: 0,
  });

  useEffect(() => {
    // Fetch classes
    fetch('http://localhost:3005/classes')
      .then((response) => response.json())
      .then((result) => {
        const today = new Date().toLocaleDateString();

        const classData = Array.isArray(result)
          ? result.map((cls) => ({
              id: cls.id.toString(),
              name: cls.title,
              time: new Date(cls.datetime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              date: new Date(cls.datetime).toLocaleDateString(),
              datetime: cls.datetime,
            }))
          : [];

        setClasses(classData);
        setOverview((prev) => ({
          ...prev,
          totalClasses: classData.length,
          todayClasses: classData.filter((c) => c.date === today).length,
        }));

        // Check attendance status for each class
        classData.forEach((cls) => {
          fetch(`http://localhost:3005/attendance/class/${cls.id}/status`)
            .then((res) => res.json())
            .then((data) => {
              setClasses((prev) =>
                prev.map((c) => (c.id === cls.id ? { ...c, attendanceTaken: data.isTaken } : c))
              );
            })
            .catch((err) => {
              console.error(`Error checking attendance for class ${cls.id}:`, err);
            });
        });
      })
      .catch((error) => {
        console.error('Error fetching classes:', error);
      });

    // Fetch students count
    fetch('http://localhost:3005/students')
      .then((response) => response.json())
      .then((result) => {
        const studentCount = Array.isArray(result) ? result.length : 0;
        setOverview((prev) => ({
          ...prev,
          totalStudents: studentCount,
        }));
      })
      .catch((error) => {
        console.error('Error fetching students:', error);
      });
  }, []);

  const handleAttendanceAction = (classItem: Class) => {
    const classDateTime = new Date(classItem.datetime);
    const now = new Date();
    
    // Simple check: if class time hasn't come yet
    if (classDateTime > now) {
      alert(`This class hasn't started yet. Class time: ${classItem.time}`);
      return;
    }

    // Navigate to Take Attendance page with class pre-selected
    navigate('/take-attendance', { state: { classId: classItem.id } });
  };

  const columns = [
    { header: 'Class Name', accessor: 'name' },
    { header: 'Time', accessor: 'time' },
    { header: 'Date', accessor: 'date' },
    {
      header: 'Actions',
      accessor: 'id',
      render: (_: string, row: Class) => (
        <button
          className={row.attendanceTaken ? 'btn-view' : 'btn-primary'}
          onClick={() => handleAttendanceAction(row)}
        >
          {row.attendanceTaken ? 'View Attendance' : 'Take Attendance'}
        </button>
      ),
    },
  ];

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      
      <div className="overview-cards">
        <div className="card">
          <h3>Total Classes</h3>
          <p className="card-value">{overview.totalClasses}</p>
        </div>
        <div className="card">
          <h3>Today's Classes</h3>
          <p className="card-value">{overview.todayClasses}</p>
        </div>
        <div className="card">
          <h3>Total Students</h3>
          <p className="card-value">{overview.totalStudents}</p>
        </div>
      </div>

      <div className="section">
        <h2>All Classes</h2>
        {classes.length > 0 ? (
          <Table columns={columns} data={classes} />
        ) : (
          <p className="empty-message">No classes scheduled.</p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
