import React, { useState, useEffect } from "react";
import { useNavigate as usenavigate } from "react-router-dom";
import axios from "axios";
import "./AdminDashboard.css";

/**
 * AdminDashboard.jsx
 * - Uses axios.get(URL) style for requests (URL constructed in a variable).
 * - Tries to fetch from backend: http://localhost:5000/api/<endpoint>
 * - Falls back to mock data on error and displays an error message.
 */

/* -------------------------
  Base API endpoints
   - we'll build the full URL string in each component and call axios.get(URL)
-------------------------- */
const BASE = "http://localhost:5000/api";

const AdminDashboard = () => {
  const [section, setSection] = useState("Attendance");
  const navigate = usenavigate();

    const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };
  return (
    <div className="dashboard">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="portal-title">Admin Portal</h2>
        <nav>
          <ul>
            {[
              "Attendance",
              "Exam Results",
              "Exam Papers",
              "School Notices",
              "Fee Structure",
              "Course Schedule",
              "Class Schedule",
              "Parent Feedback",
              "Student Feedback",
            ].map((name) => (
              <li
                key={name}
                className={section === name ? "active" : ""}
                onClick={() => setSection(name)}
              >
                {name}
              </li>
            ))}
          </ul>
        </nav>
        <button className="logout" onClick={handleLogout}>Logout</button>    
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="header">
          <h2>{section}</h2>
          <p>Welcome, Admin</p>
        </header>

        {section === "Attendance" && <Attendance />}
        {section === "Exam Results" && <ExamResults />}
        {section === "Exam Papers" && <ExamPapers />}
        {section === "School Notices" && <SchoolNotices />}
        {section === "Fee Structure" && <FeeStructure />}
        {section === "Course Schedule" && <CourseSchedule />}
        {section === "Class Schedule" && <ClassSchedule />}
        {section === "Parent Feedback" && <ParentFeedback />}
        {section === "Student Feedback" && <StudentFeedback />}
      </main>
    </div>
  );
};

/* ====================================================
   Attendance component (fetch with axios.get(URL))
   - URL constructed in a variable then used in await axios.get(URL)
   - fallback mock data
==================================================== */
const Attendance = () => {
  const [selectedClass, setSelectedClass] = useState("Class 5");
  const [date, setDate] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const mockData = {
    total: 12,
    present: ["Riya", "Amit", "Suresh", "Rohit", "Priya", "Anjali", "Tina", "Arjun", "Ravi"],
    absent: ["Deepak", "Pooja", "Meena"],
  };

  useEffect(() => {
    let cancelled = false;
    const fetchData = async () => {
      setLoading(true);
      setErrorMsg("");
      // build the full URL string (simple variable used in axios.get)
      const URL = `${BASE}/attendance?class=${encodeURIComponent(selectedClass)}${date ? `&date=${encodeURIComponent(date)}` : ""}`;

      try {
        const res = await axios.get(URL);
        if (!cancelled) {
          // expect res.data to be { total, present: [], absent: [] }
          setData(res.data);
        }
      } catch (err) {
        console.error("Attendance fetch failed:", err);
        setErrorMsg("Failed to load attendance — showing sample data.");
        if (!cancelled) setData(mockData);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchData();
    return () => {
      cancelled = true;
    };
  }, [selectedClass, date]);

  if (loading && !data) return <div className="card"><p>Loading attendance...</p></div>;
  if (!data) return <div className="card"><p>No attendance data.</p></div>;

  const presentCount = data.present.length;
  const absentCount = data.absent.length;
  const rate = ((presentCount / data.total) * 100).toFixed(1);

  return (
    <div className="card">
      <h3>Attendance Overview</h3>

      <div className="filters">
        <label>Date:</label>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        <label>Class:</label>
        <select value={selectedClass} onChange={(e) => setSelectedClass(e.target.value)}>
          {["Class 5", "Class 6", "Class 7", "Class 8", "Class 9", "Class 10"].map((cls) => (
            <option key={cls}>{cls}</option>
          ))}
        </select>
      </div>

      {errorMsg && <p className="error-note">{errorMsg}</p>}

      <div className="attendance-stats">
        <div className="stat total">Total Students: {data.total}</div>
        <div className="stat present">Present: {presentCount}</div>
        <div className="stat absent">Absent: {absentCount}</div>
        <div className="stat rate">Attendance Rate: {rate}%</div>
      </div>

      <div className="student-lists">
        <div>
          <h4>✅ Present Students</h4>
          <ul>
            {data.present.map((name, i) => <li key={i}>{name}</li>)}
          </ul>
        </div>
        <div>
          <h4>❌ Absent Students</h4>
          <ul>
            {data.absent.map((name, i) => <li key={i}>{name}</li>)}
          </ul>
        </div>
      </div>
    </div>
  );
};

/* ====================================================
   ExamResults component
==================================================== */
const ExamResults = () => {
  const [selectedClass, setSelectedClass] = useState("Class 5");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const mockResults = [
    { name: "Riya", subject: "Math", score: 92, grade: "A+" },
    { name: "Amit", subject: "Science", score: 85, grade: "A" },
  ];

  useEffect(() => {
    let cancelled = false;
    const fetchResults = async () => {
      setLoading(true);
      setErrorMsg("");
      const URL = `${BASE}/exam-results?class=${encodeURIComponent(selectedClass)}`;
      try {
        const res = await axios.get(URL);
        if (!cancelled) setResults(res.data);
      } catch (err) {
        console.error("Exam Results fetch failed:", err);
        setErrorMsg("Failed to load exam results — showing sample data.");
        if (!cancelled) setResults(mockResults);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    fetchResults();
    return () => { cancelled = true; };
  }, [selectedClass]);

  return (
    <div className="card">
      <h3>Exam Results</h3>

      <div className="filters">
        <label>Class:</label>
        <select value={selectedClass} onChange={(e) => setSelectedClass(e.target.value)}>
          {["Class 5", "Class 6", "Class 7", "Class 8", "Class 9", "Class 10"].map((cls) => (
            <option key={cls}>{cls}</option>
          ))}
        </select>
      </div>

      {errorMsg && <p className="error-note">{errorMsg}</p>}
      {loading && <p>Loading results...</p>}

      <table>
        <thead>
          <tr>
            <th>Student</th>
            <th>Subject</th>
            <th>Score</th>
            <th>Grade</th>
          </tr>
        </thead>
        <tbody>
          {results.map((s, i) => (
            <tr key={i}>
              <td>{s.name}</td>
              <td>{s.subject}</td>
              <td>{s.score}%</td>
              <td>{s.grade}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="button-group">
        <button className="upload">Upload Marks</button>
        <button className="edit">Edit Marks</button>
      </div>
    </div>
  );
};

/* ====================================================
   ExamPapers component (updated; uses axios.get(URL) style)
==================================================== */
const ExamPapers = () => {
  const [selectedClass, setSelectedClass] = useState("5A");
  const [examData, setExamData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const mockExamData = [
    { roll: 1, name: "Amit Sharma" },
    { roll: 2, name: "Priya Patel" },
    { roll: 3, name: "Rohan Singh" },
    { roll: 4, name: "Sneha Das" },
    { roll: 5, name: "Vikram Rao" },
    { roll: 6, name: "Kavya Nair" },
    { roll: 7, name: "Arjun Mehta" },
  ];

  useEffect(() => {
    let cancelled = false;
    const fetchPapers = async () => {
      setLoading(true);
      setErrorMsg("");
      const URL = `${BASE}/exam-papers?class=${encodeURIComponent(selectedClass)}`;
      try {
        const res = await axios.get(URL);
        if (!cancelled) setExamData(res.data);
      } catch (err) {
        console.error("Exam Papers fetch failed:", err);
        setErrorMsg("Failed to load exam papers — showing sample data.");
        if (!cancelled) setExamData(mockExamData);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    fetchPapers();
    return () => { cancelled = true; };
  }, [selectedClass]);

  return (
    <div className="card exam-paper-section">
      <h3>Exam Papers of Class</h3>

      <select value={selectedClass} onChange={(e) => setSelectedClass(e.target.value)} className="class-dropdown">
        {["5A", "6A", "7A", "8A", "9A", "10A"].map((cls) => <option key={cls}>{cls}</option>)}
      </select>

      {errorMsg && <p className="error-note">{errorMsg}</p>}
      {loading && <p>Loading exam papers...</p>}

      <table className="exam-table">
        <thead>
          <tr>
            <th>Roll No</th>
            <th>Name</th>
            <th>Monthly Test</th>
            <th>Half-Yearly</th>
            <th>Annual Exam</th>
          </tr>
        </thead>
        <tbody>
          {examData.map((student) => (
            <tr key={student.roll}>
              <td>{student.roll}</td>
              <td>{student.name}</td>
              <td><button className="upload-btn">Upload</button></td>
              <td><button className="upload-btn">Upload</button></td>
              <td><button className="upload-btn">Upload</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

/* ====================================================
   SchoolNotices component
   (attempts fetch; fallback to mock)
==================================================== */
const SchoolNotices = () => {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const mockNotices = [
    { title: "Annual Sports Day Postponed", date: "2025-11-01", detail: "Moved to November 15 due to rain." },
    { title: "Parent-Teacher Meeting", date: "2025-10-28", detail: "Meeting on Nov 5th, 9:00 AM." },
    { title: "Library New Timings", date: "2025-10-25", detail: "Library closes at 5 PM from now." },
  ];

  useEffect(() => {
    let cancelled = false;
    const fetchNotices = async () => {
      setLoading(true);
      setErrorMsg("");
      const URL = `${BASE}/notices`;
      try {
        const res = await axios.get(URL);
        if (!cancelled) setNotices(res.data);
      } catch (err) {
        console.error("Notices fetch failed:", err);
        setErrorMsg("Failed to load notices — showing sample data.");
        if (!cancelled) setNotices(mockNotices);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    fetchNotices();
    return () => { cancelled = true; };
  }, []);

  return (
    <div className="card">
      <h3>School Notices</h3>
      {errorMsg && <p className="error-note">{errorMsg}</p>}
      {loading && !notices.length && <p>Loading notices...</p>}
      <ul className="notice-list">
        {notices.map((n, i) => (
          <li key={i}>
            <strong>{n.title}</strong> <span>({n.date})</span>
            <p>{n.detail}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

/* ====================================================
   FeeStructure component
==================================================== */
const FeeStructure = () => {
  const [fees, setFees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const mockFees = [
    { class: "Class 5", tuition: 35000, transport: 6000 },
    { class: "Class 6", tuition: 37000, transport: 6500 },
    { class: "Class 7", tuition: 39000, transport: 7000 },
    { class: "Class 8", tuition: 41000, transport: 7500 },
    { class: "Class 9", tuition: 43000, transport: 8000 },
    { class: "Class 10", tuition: 45000, transport: 8500 },
  ];

  useEffect(() => {
    let cancelled = false;
    const fetchFees = async () => {
      setLoading(true);
      setErrorMsg("");
      const URL = `${BASE}/fees`;
      try {
        const res = await axios.get(URL);
        if (!cancelled) setFees(res.data);
      } catch (err) {
        console.error("Fees fetch failed:", err);
        setErrorMsg("Failed to load fee structure — showing sample data.");
        if (!cancelled) setFees(mockFees);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    fetchFees();
    return () => { cancelled = true; };
  }, []);

  return (
    <div className="card">
      <h3>Fee Structure</h3>
      {errorMsg && <p className="error-note">{errorMsg}</p>}
      {loading && !fees.length && <p>Loading fee structure...</p>}
      <table>
        <thead>
          <tr>
            <th>Class</th>
            <th>Tuition Fee</th>
            <th>Transport Fee</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody className="fee-table-body">
          {fees.map((f, i) => (
            <tr key={i}>
              <td>{f.class}</td>
              <td>{f.tuition}</td>
              <td>{f.transport}</td>
              <td>{f.tuition + f.transport}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

/* ====================================================
   CourseSchedule component (new)
==================================================== */
const CourseSchedule = () => {
  const [courses, setCourses] = useState([]);
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const mockCourses = [
    { course: "Mathematics", teacher: "Mr. Rao", time: "9:00 AM - 10:00 AM" },
    { course: "Science", teacher: "Mrs. Sharma", time: "10:15 AM - 11:15 AM" },
    { course: "English", teacher: "Ms. Roy", time: "11:30 AM - 12:15 PM" },
  ];

  useEffect(() => {
    let cancelled = false;
    const fetchCourses = async () => {
      setLoading(true);
      setErrorMsg("");
      const URL = `${BASE}/course-schedule`;
      try {
        const res = await axios.get(URL);
        if (!cancelled) setCourses(res.data);
      } catch (err) {
        console.error("Course schedule fetch failed:", err);
        setErrorMsg("Failed to load course schedule — showing sample data.");
        if (!cancelled) setCourses(mockCourses);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    fetchCourses();
    return () => { cancelled = true; };
  }, []);

  return (
    <div className="card">
      <h3>Course Schedule</h3>
      {errorMsg && <p className="error-note">{errorMsg}</p>}
      {loading && !courses.length && <p>Loading course schedule...</p>}
      <table className="small-table">
        <thead>
          <tr>
            <th>Course</th>
            <th>Teacher</th>
            <th>Time</th>
          </tr>
        </thead>
        <tbody>
          {courses.map((c, i) => (
            <tr key={i}>
              <td>{c.course}</td>
              <td>{c.teacher}</td>
              <td>{c.time}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

/* ====================================================
   ClassSchedule component (new)
==================================================== */
const ClassSchedule = () => {
  const [classes, setClasses] = useState([]);
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const mockClasses = [
    { class: "5A", teacher: "Mr. Sharma", room: "101", time: "9:00 - 10:00" },
    { class: "6A", teacher: "Mrs. Gupta", room: "102", time: "10:15 - 11:15" },
    { class: "7A", teacher: "Mr. Verma", room: "103", time: "11:30 - 12:30" },
  ];

  useEffect(() => {
    let cancelled = false;
    const fetchClasses = async () => {
      setLoading(true);
      setErrorMsg("");
      const URL = `${BASE}/class-schedule`;
      try {
        const res = await axios.get(URL);
        if (!cancelled) setClasses(res.data);
      } catch (err) {
        console.error("Class schedule fetch failed:", err);
        setErrorMsg("Failed to load class schedule — showing sample data.");
        if (!cancelled) setClasses(mockClasses);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    fetchClasses();
    return () => { cancelled = true; };
  }, []);

  return (
    <div className="card">
      <h3>Class Schedule</h3>
      {errorMsg && <p className="error-note">{errorMsg}</p>}
      {loading && !classes.length && <p>Loading class schedule...</p>}
      <table className="small-table">
        <thead>
          <tr>
            <th>Class</th>
            <th>Teacher</th>
            <th>Room</th>
            <th>Time</th>
          </tr>
        </thead>
        <tbody>
          {classes.map((c, i) => (
            <tr key={i}>
              <td>{c.class}</td>
              <td>{c.teacher}</td>
              <td>{c.room}</td>
              <td>{c.time}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

/* ====================================================
   ParentFeedback component (new)
==================================================== */
const ParentFeedback = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const mockFeedbacks = [
    { name: "Mrs. Patel", student: "Riya Patel", message: "Great improvement in grades!" },
    { name: "Mr. Singh", student: "Rohan Singh", message: "Needs more focus on homework." },
  ];

  useEffect(() => {
    let cancelled = false;
    const fetchFeedback = async () => {
      setLoading(true);
      setErrorMsg("");
      const URL = `${BASE}/parent-feedback`;
      try {
        const res = await axios.get(URL);
        if (!cancelled) setFeedbacks(res.data);
      } catch (err) {
        console.error("Parent feedback fetch failed:", err);
        setErrorMsg("Failed to load parent feedback — showing sample data.");
        if (!cancelled) setFeedbacks(mockFeedbacks);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    fetchFeedback();
    return () => { cancelled = true; };
  }, []);

  return (
    <div className="card">
      <h3>Parent Feedback</h3>
      {errorMsg && <p className="error-note">{errorMsg}</p>}
      {loading && !feedbacks.length && <p>Loading parent feedback...</p>}
      <ul className="notice-list">
        {feedbacks.map((f, i) => (
          <li key={i}>
            <strong>{f.name}</strong> <small>(Parent of {f.student})</small>
            <p>{f.message}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

/* ====================================================
   StudentFeedback component (new)
==================================================== */
const StudentFeedback = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const mockFeedbacks = [
    { name: "Riya", message: "Loved the new library books!" },
    { name: "Amit", message: "Can we have more sports periods?" },
  ];

  useEffect(() => {
    let cancelled = false;
    const fetchFeedback = async () => {
      setLoading(true);
      setErrorMsg("");
      const URL = `${BASE}/student-feedback`;
      try {
        const res = await axios.get(URL);
        if (!cancelled) setFeedbacks(res.data);
      } catch (err) {
        console.error("Student feedback fetch failed:", err);
        setErrorMsg("Failed to load student feedback — showing sample data.");
        if (!cancelled) setFeedbacks(mockFeedbacks);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    fetchFeedback();
    return () => { cancelled = true; };
  }, []);

  return (
    <div className="card">
      <h3>Student Feedback</h3>
      {errorMsg && <p className="error-note">{errorMsg}</p>}
      {loading && !feedbacks.length && <p>Loading student feedback...</p>}
      <ul className="notice-list">
        {feedbacks.map((f, i) => (
          <li key={i}>
            <strong>{f.name}</strong>
            <p>{f.message}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AdminDashboard;
