import React, { useState, useRef } from 'react';
import './InputForm.css';

/** Convert YYYY-MM-DD to DD/MM/YYYY */
function toDdMmYyyy(iso) {
  if (!iso) return '';
  const [y, m, d] = iso.split('-');
  return `${d.padStart(2, '0')}/${m.padStart(2, '0')}/${y}`;
}

function InputForm({ onSubmit, onExportPdf, disabled, hasReport }) {
  const [dateValue, setDateValue] = useState('');
  const [fullName, setFullName] = useState('');
  const dateInputRef = useRef(null);

  const handleDateChange = (e) => {
    setDateValue(e.target.value);
  };

  const handleCalendarClick = () => {
    if (dateInputRef.current && !disabled) {
      dateInputRef.current.focus();
      if (typeof dateInputRef.current.showPicker === 'function') {
        dateInputRef.current.showPicker();
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!dateValue) return;
    onSubmit(toDdMmYyyy(dateValue), fullName.trim());
  };

  return (
    <form className="input-form" onSubmit={handleSubmit}>
      <div className="input-form-row">
        <div className="form-row">
          <label htmlFor="fullName">Full Name</label>
          <input
            id="fullName"
            type="text"
            placeholder="Enter full name (optional)"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            disabled={disabled}
          />
        </div>
        <div className="form-row">
          <label htmlFor="dob">
            Date of Birth <span className="required">*</span>
          </label>
          <div className="date-input-wrapper">
            <input
              ref={dateInputRef}
              id="dob"
              type="date"
              value={dateValue}
              onChange={handleDateChange}
              disabled={disabled}
              required
              max={new Date().toISOString().slice(0, 10)}
              title="Select date of birth"
            />
            <button
              type="button"
              className="calendar-btn"
              onClick={handleCalendarClick}
              disabled={disabled}
              aria-label="Open calendar"
              title="Pick date"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
            </button>
          </div>
        </div>
        <button type="submit" className="submit-btn" disabled={disabled}>
          Calculate
        </button>
      </div>
    </form>
  );
}

export default InputForm;
