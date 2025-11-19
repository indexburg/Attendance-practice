import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Table from '../components/Table';
import './TakeAttendance.css';

interface Student {
  id: string;
  name: string;
  status: 'present' | 'absent' | 'pending';
}

const TakeAttendance: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [selectedClass, setSelectedClass] = useState<string>('');
  const [students, setStudents] = useState<Student[]>([]);
  const [classes, setClasses] = useState<Array<{ id: string; name: string; time: string }>>([]);
  const [attendanceTaken, setAttendanceTaken] = useState<boolean>(false);

  // Fetch all classes from backend
  useEffect(() => {
    fetch('http://localhost:3005/classes')
      .then((res) => res.json())
      .then((data) => {
        // Adjust field names if backend uses "title" and "datetime"
        const classList = data.map((c: any) => ({
          id: c.id.toString(),
          name: c.title, // Backend sends 'title'
          time: new Date(c.datetime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        }));
        setClasses(classList);
        
        // Check if classId was passed from navigation (from Dashboard)
        const classIdFromState = (location.state as any)?.classId;
        if (classIdFromState && classList.find((c: { id: string; name: string; time: string }) => c.id === classIdFromState)) {
          setSelectedClass(classIdFromState);
        } else if (classList.length > 0) {
          setSelectedClass(classList[0].id);
        }
      })
      .catch((err) => {
        console.error('Error fetching classes:', err);
        setClasses([]);
      });
  }, [location.state]);

  // Fetch students for selected class from backend and check attendance status
  useEffect(() => {
    if (selectedClass) {
      // Check if attendance is already taken and fetch students
      Promise.all([
        fetch(`http://localhost:3005/attendance/class/${selectedClass}/status`).then((res) => res.json()),
        fetch(`http://localhost:3005/classes/${selectedClass}/students`).then((res) => res.json()),
      ])
        .then(([statusData, studentData]) => {
          const isTaken = statusData.isTaken;
          setAttendanceTaken(isTaken);

          if (isTaken) {
            // Fetch actual attendance records
            fetch(`http://localhost:3005/attendance/class/${selectedClass}`)
              .then((res) => res.json())
              .then((attendanceData) => {
                const studentList: Student[] = studentData.map((s: any) => {
                  const attendanceRecord = attendanceData.find(
                    (a: any) => a.studentId === s.id
                  );
                  return {
                    id: s.id.toString(),
                    name: s.name,
                    status: attendanceRecord
                      ? (attendanceRecord.status.toLowerCase() as 'present' | 'absent' | 'pending')
                      : 'pending',
                  };
                });
                setStudents(studentList);
              })
              .catch((err) => {
                console.error('Error fetching attendance:', err);
                // Fallback to pending status
                const studentList: Student[] = studentData.map((s: any) => ({
                  id: s.id.toString(),
                  name: s.name,
                  status: 'pending' as const,
                }));
                setStudents(studentList);
              });
          } else {
            // Attendance not taken yet, all students start as pending
            const studentList: Student[] = studentData.map((s: any) => ({
              id: s.id.toString(),
              name: s.name,
              status: 'pending' as const,
            }));
            setStudents(studentList);
          }
        })
        .catch((err) => {
          console.error('Error fetching data:', err);
          setStudents([]);
        });
    }
  }, [selectedClass]);

  const setStatus = (studentId: string, status: 'present' | 'absent') => {
    setStudents((prev) =>
      prev.map((student) =>
        student.id === studentId ? { ...student, status } : student
      )
    );
  };

  // Save attendance to backend
  const handleSave = async () => {
    try {
      const attendanceData = students.map((student) => ({
        studentId: parseInt(student.id),
        classId: parseInt(selectedClass),
        status: student.status.toUpperCase() as 'PRESENT' | 'ABSENT' | 'PENDING',
      }));

      const response = await fetch('http://localhost:3005/attendance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(attendanceData),
      });

      if (!response.ok) throw new Error('Failed to save attendance');
      alert('Attendance saved successfully!');
      setAttendanceTaken(true);
      // Optionally navigate back to dashboard
      // navigate('/');
    } catch (error) {
      alert('Failed to save attendance. Please try again.');
    }
  };

  const getStatusButtons = (student: Student) => {
    if (attendanceTaken) {
      // View mode: show current status only
      const statusClass = `status-btn status-${student.status}`;
      const statusText =
        student.status === 'present'
          ? '✓ Present'
          : student.status === 'absent'
          ? '✗ Absent'
          : '○ Pending';
      return (
        <button className={statusClass} disabled style={{ opacity: 0.7, cursor: 'not-allowed' }}>
          {statusText}
        </button>
      );
    }

    // Edit mode: show two buttons
    return (
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <button
          className={`status-btn ${student.status === 'present' ? 'status-present' : ''}`}
          onClick={() => setStatus(student.id, 'present')}
          style={{
            backgroundColor: student.status === 'present' ? '#27ae60' : '#ecf0f1',
            color: student.status === 'present' ? 'white' : '#7f8c8d',
            border: 'none',
            padding: '0.5rem 1rem',
            borderRadius: '4px',
            cursor: 'pointer',
            fontWeight: '600',
            fontSize: '0.9rem',
            transition: 'all 0.3s',
          }}
        >
          ✓ Present
        </button>
        <button
          className={`status-btn ${student.status === 'absent' ? 'status-absent' : ''}`}
          onClick={() => setStatus(student.id, 'absent')}
          style={{
            backgroundColor: student.status === 'absent' ? '#e74c3c' : '#ecf0f1',
            color: student.status === 'absent' ? 'white' : '#7f8c8d',
            border: 'none',
            padding: '0.5rem 1rem',
            borderRadius: '4px',
            cursor: 'pointer',
            fontWeight: '600',
            fontSize: '0.9rem',
            transition: 'all 0.3s',
          }}
        >
          ✗ Absent
        </button>
      </div>
    );
  };

  const columns = [
    { header: 'Student ID', accessor: 'id' },
    { header: 'Student Name', accessor: 'name' },
    {
      header: 'Status',
      accessor: 'status',
      render: (_: any, row: Student) => getStatusButtons(row),
    },
  ];

  const selectedClassInfo = classes.find((c) => c.id === selectedClass);
  const presentCount = students.filter((s) => s.status === 'present').length;
  const absentCount = students.filter((s) => s.status === 'absent').length;
  const pendingCount = students.filter((s) => s.status === 'pending').length;

  return (
    <div className="take-attendance">
      <h1>Take Attendance</h1>

      <div className="class-selector">
        <label htmlFor="class-select">Select Class:</label>
        <select
          id="class-select"
          value={selectedClass}
          onChange={(e) => setSelectedClass(e.target.value)}
          className="class-select"
        >
          <option value="">-- Select a class --</option>
          {classes.map((cls) => (
            <option key={cls.id} value={cls.id}>
              {cls.name} - {cls.time}
            </option>
          ))}
        </select>
      </div>

      {selectedClass && (
        <>
          <div className="attendance-header">
            <h2>
              {selectedClassInfo?.name} - {selectedClassInfo?.time}
            </h2>
            <div className="attendance-stats">
              <span className="stat present">Present: {presentCount}</span>
              <span className="stat absent">Absent: {absentCount}</span>
              <span className="stat pending">Pending: {pendingCount}</span>
            </div>
          </div>

          <Table columns={columns} data={students} />

          {!attendanceTaken && (
            <div className="attendance-actions">
              <button className="btn-save" onClick={handleSave}>
                Save Attendance
              </button>
            </div>
          )}

          {attendanceTaken && (
            <div className="attendance-actions">
              <p style={{ color: '#27ae60', fontWeight: 'bold', marginBottom: '1rem' }}>
                ✓ Attendance has been taken for this class
              </p>
              <button className="btn-primary" onClick={() => navigate('/')}>
                Back to Dashboard
              </button>
            </div>
          )}
        </>
      )}

      {!selectedClass && (
        <p className="empty-message">Please select a class to take attendance.</p>
      )}
    </div>
  );
};

export default TakeAttendance;
