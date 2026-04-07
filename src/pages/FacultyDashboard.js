import { useState } from "react";
import "../styles/dashboard.css";

function FacultyDashboard() {
  const [activeModule, setActiveModule] = useState("students");
  const [activeTab, setActiveTab] = useState("view");

  const Tabs = ({ tabs }) => (
    <div className="tabs">
      {tabs.map((tab) => (
        <button
          key={tab}
          className={activeTab === tab ? "active" : ""}
          onClick={() => setActiveTab(tab)}
        >
          {tab}
        </button>
      ))}
    </div>
  );

  // ================= STUDENTS =================
  const renderStudents = () => (
    <div>
      <h2>My Students</h2>
      <button>View Students</button>
    </div>
  );

  // ================= COURSES =================
  const renderCourses = () => (
    <div>
      <h2>My Courses</h2>
      <button>View Courses</button>
    </div>
  );

  // ================= ATTENDANCE =================
  const renderAttendance = () => (
    <div>
      <h2>Mark Attendance</h2>
      <form>
        <input placeholder="Student ID" type="number" />
        <input placeholder="Course ID" type="number" />
        <select>
          <option>true</option>
          <option>false</option>
        </select>
        <button>Submit</button>
      </form>
    </div>
  );

  // ================= MARKS =================
  const renderMarks = () => (
    <div>
      <h2>Enter Marks</h2>
      <form>
        <input placeholder="Student ID" type="number" />
        <input placeholder="Course ID" type="number" />
        <input placeholder="Marks" type="number" />
        <button>Submit</button>
      </form>
    </div>
  );

  // ================= TIMETABLE =================
  const renderTimetable = () => (
    <div>
      <h2>Timetable</h2>
      <button>View Timetable</button>
    </div>
  );

  // ================= MATERIAL =================
  const renderMaterial = () => (
    <div>
      <h2>Manage Material</h2>
      <Tabs tabs={["upload", "view", "delete"]} />

      {activeTab === "upload" && (
        <form>
          <input placeholder="Course ID" />
          <input placeholder="Title" />
          <input placeholder="Content" />
          <button>Upload</button>
        </form>
      )}

      {activeTab === "view" && <button>View Materials</button>}

      {activeTab === "delete" && (
        <form>
          <input placeholder="Material ID" />
          <button>Delete</button>
        </form>
      )}
    </div>
  );

  // ================= ASSIGNMENT =================
  const renderAssignment = () => (
    <div>
      <h2>Manage Assignment</h2>
      <Tabs tabs={["upload", "view", "delete"]} />

      {activeTab === "upload" && (
        <form>
          <input placeholder="Course ID" />
          <input placeholder="Title" />
          <input placeholder="Description" />
          <button>Upload</button>
        </form>
      )}

      {activeTab === "view" && <button>View Assignments</button>}

      {activeTab === "delete" && (
        <form>
          <input placeholder="Assignment ID" />
          <button>Delete</button>
        </form>
      )}
    </div>
  );

  // ================= NOTIFICATION =================
  const renderNotification = () => (
    <div>
      <h2>Notifications</h2>
      <button>View Notifications</button>
    </div>
  );

  // ================= LIBRARY =================
  const renderLibrary = () => (
    <div>
      <h2>Library</h2>
      <Tabs tabs={["search", "borrow", "return"]} />

      {activeTab === "search" && (
        <form>
          <input placeholder="Keyword" />
          <button>Search</button>
        </form>
      )}

      {activeTab === "borrow" && (
        <form>
          <input placeholder="Book ID" />
          <button>Borrow</button>
        </form>
      )}

      {activeTab === "return" && (
        <form>
          <input placeholder="Book ID" />
          <button>Return</button>
        </form>
      )}
    </div>
  );

  // ================= SWITCH =================
  const renderContent = () => {
    switch (activeModule) {
      case "students": return renderStudents();
      case "courses": return renderCourses();
      case "attendance": return renderAttendance();
      case "marks": return renderMarks();
      case "timetable": return renderTimetable();
      case "material": return renderMaterial();
      case "assignment": return renderAssignment();
      case "notification": return renderNotification();
      case "library": return renderLibrary();
      default: return <h2>Welcome Faculty</h2>;
    }
  };

  return (
    <div className="dashboard">
      <div className="sidebar">
        <h3>Faculty Panel</h3>

        <button onClick={() => setActiveModule("students")}>My Students</button>
        <button onClick={() => setActiveModule("courses")}>My Courses</button>
        <button onClick={() => setActiveModule("attendance")}>Attendance</button>
        <button onClick={() => setActiveModule("marks")}>Marks</button>
        <button onClick={() => setActiveModule("timetable")}>Timetable</button>
        <button onClick={() => setActiveModule("material")}>Material</button>
        <button onClick={() => setActiveModule("assignment")}>Assignment</button>
        <button onClick={() => setActiveModule("notification")}>Notifications</button>
        <button onClick={() => setActiveModule("library")}>Library</button>

        <button 
          className="logout-btn"
          onClick={() => {
            localStorage.clear();
            window.location.href = "/";
          }}
        >
          Logout
        </button>
      </div>

      <div className="content">{renderContent()}</div>
    </div>
  );
}

export default FacultyDashboard;