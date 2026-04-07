import { useState } from "react";
import "../styles/dashboard.css";

function StudentDashboard() {
  const [activeModule, setActiveModule] = useState("courses");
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

  // ================= COURSES =================
  const renderCourses = () => (
    <div>
      <h2>My Courses</h2>
      <button>View Courses</button>
    </div>
  );

  // ================= TIMETABLE =================
  const renderTimetable = () => (
    <div>
      <h2>Timetable</h2>
      <button>View Timetable</button>
    </div>
  );

  // ================= MARKS =================
  const renderMarks = () => (
    <div>
      <h2>Marks</h2>
      <button>View Marks</button>
    </div>
  );

  // ================= ATTENDANCE =================
  const renderAttendance = () => (
    <div>
      <h2>Attendance</h2>
      <button>View Attendance</button>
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

  // ================= MATERIAL =================
  const renderMaterial = () => (
    <div>
      <h2>Study Materials</h2>
      <form>
        <input placeholder="Course ID" />
        <button>View Materials</button>
      </form>
    </div>
  );

  // ================= ASSIGNMENT =================
  const renderAssignment = () => (
    <div>
      <h2>Assignments</h2>
      <form>
        <input placeholder="Course ID" />
        <button>View Assignments</button>
      </form>
    </div>
  );

  // ================= SWITCH =================
  const renderContent = () => {
    switch (activeModule) {
      case "courses": return renderCourses();
      case "timetable": return renderTimetable();
      case "marks": return renderMarks();
      case "attendance": return renderAttendance();
      case "notification": return renderNotification();
      case "library": return renderLibrary();
      case "material": return renderMaterial();
      case "assignment": return renderAssignment();
      default: return <h2>Welcome Student</h2>;
    }
  };

  return (
    <div className="dashboard">
      <div className="sidebar">
        <h3>Student Panel</h3>

        <button onClick={() => setActiveModule("courses")}>Courses</button>
        <button onClick={() => setActiveModule("timetable")}>Timetable</button>
        <button onClick={() => setActiveModule("marks")}>Marks</button>
        <button onClick={() => setActiveModule("attendance")}>Attendance</button>
        <button onClick={() => setActiveModule("notification")}>Notifications</button>
        <button onClick={() => setActiveModule("library")}>Library</button>
        <button onClick={() => setActiveModule("material")}>Materials</button>
        <button onClick={() => setActiveModule("assignment")}>Assignments</button>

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

export default StudentDashboard;