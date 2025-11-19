import React, { ReactNode } from 'react';
import './Form.css';

interface FormField {
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  options?: { value: string; label: string }[];
}

interface FormProps {
  fields: FormField[];
  onSubmit: (data: Record<string, any>) => void;
  submitLabel?: string;
  initialValues?: Record<string, any>;
  children?: ReactNode;
}

const Form: React.FC<FormProps> = ({
  fields,
  onSubmit,
  submitLabel = 'Submit',
  initialValues = {},
  children,
}) => {
  const [formData, setFormData] = React.useState<Record<string, any>>(initialValues);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const renderField = (field: FormField) => {
    if (field.type === 'select' && field.options) {
      return (
        <select
          name={field.name}
          value={formData[field.name] || ''}
          onChange={handleChange}
          required={field.required}
          className="form-input"
        >
          <option value="">Select {field.label}</option>
          {field.options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      );
    }

    if (field.type === 'textarea') {
      return (
        <textarea
          name={field.name}
          value={formData[field.name] || ''}
          onChange={handleChange}
          placeholder={field.placeholder}
          required={field.required}
          className="form-input"
          rows={4}
        />
      );
    }

    return (
      <input
        type={field.type || 'text'}
        name={field.name}
        value={formData[field.name] || ''}
        onChange={handleChange}
        placeholder={field.placeholder}
        required={field.required}
        className="form-input"
      />
    );
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      {fields.map((field) => (
        <div key={field.name} className="form-group">
          <label htmlFor={field.name} className="form-label">
            {field.label}
            {field.required && <span className="required">*</span>}
          </label>
          {renderField(field)}
        </div>
      ))}
      {children}
      <button type="submit" className="form-submit">
        {submitLabel}
      </button>
    </form>
  );
};

export default Form;

