import React, { useState } from 'react';
import './App.css'; // Make sure this path matches where your CSS file is located

export default function StudentManagementSystem() {
  // --- State Management ---
  const [students, setStudents] = useState([
    { id: '1', rollNo: '101', name: 'Alex Mercer', marks: 88 },
    { id: '2', rollNo: '102', name: 'Seraphina Vale', marks: 95 },
    { id: '3', rollNo: '103', name: 'Marcus Brody', marks: 42 }
  ]);

  const [formData, setFormData] = useState({ rollNo: '', name: '', marks: '' });
  const [errors, setErrors] = useState({});
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  // --- Calculations ---
  const totalStudents = students.length;
  const averageMarks = totalStudents 
    ? Math.round(students.reduce((acc, curr) => acc + Number(curr.marks), 0) / totalStudents) 
    : 0;
  const topScorer = students.length 
    ? students.reduce((max, s) => (Number(s.marks) > Number(max.marks) ? s : max), students[0]) 
    : null;

  // --- Handlers ---
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: '' });
  };

  const validateForm = () => {
    let localErrors = {};
    if (!formData.rollNo.trim()) localErrors.rollNo = 'Roll Number is required';
    else if (students.some(s => s.rollNo === formData.rollNo.trim())) {
      localErrors.rollNo = 'This Roll Number already exists';
    }

    if (!formData.name.trim()) localErrors.name = 'Student Name is required';
    
    if (!formData.marks.trim()) localErrors.marks = 'Marks are required';
    else if (isNaN(formData.marks) || formData.marks < 0 || formData.marks > 100) {
      localErrors.marks = 'Marks must be a number between 0 and 100';
    }

    setErrors(localErrors);
    return Object.keys(localErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const newStudent = {
      id: Date.now().toString(),
      rollNo: formData.rollNo.trim(),
      name: formData.name.trim(),
      marks: parseInt(formData.marks, 10)
    };

    setStudents([newStudent, ...students]);
    setFormData({ rollNo: '', name: '', marks: '' });
  };

  const deleteStudent = (id) => {
    setStudents(students.filter(student => student.id !== id));
  };

  // --- Filtering Pipeline ---
  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          student.rollNo.includes(searchTerm);
    if (filterStatus === 'pass') return matchesSearch && student.marks >= 50;
    if (filterStatus === 'fail') return matchesSearch && student.marks < 50;
    return matchesSearch;
  });

  return (
    <div className="app-container">
      <div className="blob-1"></div>
      <div className="blob-2"></div>

      <div className="content-wrapper">
        <header className="header">
          <div style={{ fontSize: '2.5rem' }}>🎓</div>
          <h1 className="main-title">Academia<span>Hub</span></h1>
          <p className="subtitle">Student Management System</p>
        </header>

        {/* Dashboard Analytics Panel */}
        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-icon-wrapper">👥</span>
            <div>
              <p className="stat-label">Total Students</p>
              <h3 className="stat-value">{totalStudents}</h3>
            </div>
          </div>
          <div className="stat-card">
            <span className="stat-icon-wrapper">📈</span>
            <div>
              <p className="stat-label">Class Average</p>
              <h3 className="stat-value">{averageMarks}%</h3>
            </div>
          </div>
          <div className="stat-card">
            <span className="stat-icon-wrapper">👑</span>
            <div>
              <p className="stat-label">Top Performer</p>
              <h3 className="stat-value">{topScorer ? `${topScorer.name} (${topScorer.marks}%)` : 'N/A'}</h3>
            </div>
          </div>
        </div>

        {/* Core Workspace Layout */}
        <div className="main-grid">
          
          <section className="glass-panel">
            <h2 className="section-title">📝 Register New Student</h2>
            <form onSubmit={handleSubmit} className="student-form">
              
              <div className="input-group">
                <label>Roll Number</label>
                <input 
                  type="text" 
                  name="rollNo"
                  value={formData.rollNo}
                  onChange={handleInputChange}
                  placeholder="e.g. 101"
                  className={errors.rollNo ? "input-error" : ""}
                />
                {errors.rollNo && <span className="error-text">⚠️ {errors.rollNo}</span>}
              </div>

              <div className="input-group">
                <label>Student Full Name</label>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="e.g. John Doe"
                  className={errors.name ? "input-error" : ""}
                />
                {errors.name && <span className="error-text">⚠️ {errors.name}</span>}
              </div>

              <div className="input-group">
                <label>Marks Obtained (%)</label>
                <input 
                  type="number" 
                  name="marks"
                  value={formData.marks}
                  onChange={handleInputChange}
                  placeholder="e.g. 85"
                  className={errors.marks ? "input-error" : ""}
                />
                {errors.marks && <span className="error-text">⚠️ {errors.marks}</span>}
              </div>

              <button type="submit" className="submit-btn">
                Add Student Record
              </button>
            </form>
          </section>

          {/* Directory Module Container */}
          <section className="directory-section">
            <div className="utility-bar">
              <div className="search-wrapper">
                <span className="search-icon-text">🔍</span>
                <input 
                  type="text" 
                  placeholder="Search name or roll number..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input"
                />
              </div>
              
              <div className="filter-group">
                <button 
                  onClick={() => setFilterStatus('all')} 
                  className={`filter-btn ${filterStatus === 'all' ? 'active' : ''}`}
                >All</button>
                <button 
                  onClick={() => setFilterStatus('pass')} 
                  className={`filter-btn ${filterStatus === 'pass' ? 'active' : ''}`}
                >Pass</button>
                <button 
                  onClick={() => setFilterStatus('fail')} 
                  className={`filter-btn ${filterStatus === 'fail' ? 'active' : ''}`}
                >Fail</button>
              </div>
            </div>

            <div className="card-grid">
              {filteredStudents.length > 0 ? (
                filteredStudents.map((student) => {
                  const isPassing = student.marks >= 50;
                  return (
                    <div key={student.id} className="student-card">
                      <div 
                        className="card-status-indicator" 
                        style={{ backgroundColor: isPassing ? '#10b981' : '#ef4444' }} 
                      />

                      <div className="card-header">
                        <span className="card-roll">Roll #{student.rollNo}</span>
                        <span className={`status-badge ${isPassing ? 'status-pass' : 'status-fail'}`}>
                          {isPassing ? 'Pass' : 'Fail'}
                        </span>
                      </div>

                      <h3 className="card-name">{student.name}</h3>
                      
                      <div className="card-footer">
                        <div>
                          <span className="card-score-label">Score</span>
                          <div className="card-score-value">
                            {student.marks}<span style={{ fontSize: '14px', fontWeight: 'normal' }}>%</span>
                          </div>
                        </div>
                        
                        <button
                          onClick={() => deleteStudent(student.id)}
                          className="delete-btn"
                          title="Delete Student"
                        >
                          🗑️ Delete
                        </button>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="no-data-state">
                  No matching student records found.
                </div>
              )}
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}