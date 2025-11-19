import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Form from '../components/Form';
import './AddClass.css';

const AddClass: React.FC = () => {
  const navigate = useNavigate();
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

 const handleSubmit = async (data: Record<string, any>) => {
  try {
    // Combine date and time into ISO datetime string
    const datetime =
      data.date && data.time
        ? new Date(`${data.date}T${data.time}`).toISOString()
        : null;

    const payload = {
      title: data.name,
      datetime: datetime,
      description: data.description,
    };

    // Send POST request to your backend
    const response = await fetch('http://localhost:3005/classes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error('Failed to add class');
    }

    setMessage({ type: 'success', text: `Class "${data.name}" added successfully!` });
    setTimeout(() => {
      navigate('/');
    }, 1500);
  } catch (error) {
    setMessage({ type: 'error', text: 'Failed to add class. Please try again.' });
  }
};


  const formFields = [
    {
      name: 'name',
      label: 'Class Name',
      type: 'text',
      placeholder: 'e.g., Math Lecture',
      required: true,
    },
    {
      name: 'time',
      label: 'Class Time',
      type: 'time',
      required: true,
    },
    {
      name: 'date',
      label: 'Class Date',
      type: 'date',
      required: true,
    },
    {
      name: 'description',
      label: 'Description (Optional)',
      type: 'textarea',
      placeholder: 'Add any additional notes about this class...',
    },
  ];

  return (
    <div className="add-class">
      <h1>Add New Class</h1>
      <p className="subtitle">Create a new class for attendance tracking</p>
      
      {message && (
        <div className={`message message-${message.type}`}>
          {message.text}
        </div>
      )}

      <Form
        fields={formFields}
        onSubmit={handleSubmit}
        submitLabel="Add Class"
      />
    </div>
  );
};

export default AddClass;

