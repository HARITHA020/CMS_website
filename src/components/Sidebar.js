import { useNavigate } from "react-router-dom";
import "./sidebar.css"; // Make sure path is correct

function Sidebar() {
  const navigate = useNavigate();

  return (
    <div className="sidebar">
      <h3>Admin Panel</h3>

      <button onClick={() => navigate("/manage-admin")}>Manage Admin</button>
      <button onClick={() => navigate("/manage-student")}>Manage Student</button>
      <button onClick={() => navigate("/manage-faculty")}>Manage Faculty</button>
      <button onClick={() => navigate("/manage-course")}>Manage Course</button>
      <button onClick={() => navigate("/timetable")}>Timetable</button>
      <button onClick={() => navigate("/exam")}>Exam</button>
      <button onClick={() => navigate("/notification")}>Notification</button>
      <button onClick={() => navigate("/library")}>Library</button>
      <button onClick={() => navigate("/result")}>Result</button>
    </div>
  );
}

export default Sidebar;