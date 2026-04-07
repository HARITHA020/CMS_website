import { useState } from "react";
import "../styles/dashboard.css";

function AdminDashboard() {
    const [activeModule, setActiveModule] = useState("admin");
    const [activeTab, setActiveTab] = useState("add");

    const Tabs = () => (
        <div className="tabs">

            <button
                className={activeTab === "add" ? "active" : ""}
                onClick={() => setActiveTab("add")}
            >
                Add
            </button>
            <button
                className={activeTab === "update" ? "active" : ""}
                onClick={() => setActiveTab("update")}
            >
                Update
            </button>
            <button
                className={activeTab === "delete" ? "active" : ""}
                onClick={() => setActiveTab("delete")}
            >
                Delete
            </button>
            <button
                className={activeTab === "view" ? "active" : ""}
                onClick={() => setActiveTab("view")}
            >
                View
            </button>

            {activeModule === "course" && (
                <>
                    <button
                        className={activeTab === "assignFaculty" ? "active" : ""}
                        onClick={() => setActiveTab("assignFaculty")}
                    >
                        Assign Faculty
                    </button>
                    <button
                        className={activeTab === "assignStudent" ? "active" : ""}
                        onClick={() => setActiveTab("assignStudent")}
                    >
                        Assign Student
                    </button>
                    <button
                        className={activeTab === "viewEnrollment" ? "active" : ""}
                        onClick={() => setActiveTab("viewEnrollment")}
                    >
                        Enrollment
                    </button>
                    <button
                        className={activeTab === "add" ? "active" : ""}
                        onClick={() => setActiveTab("add")}
                    >
                        Add
                    </button>
                    <button
                        className={activeTab === "update" ? "active" : ""}
                        onClick={() => setActiveTab("update")}
                    >
                        Update
                    </button>
                    <button
                        className={activeTab === "delete" ? "active" : ""}
                        onClick={() => setActiveTab("delete")}
                    >
                        Delete
                    </button>
                    <button
                        className={activeTab === "view" ? "active" : ""}
                        onClick={() => setActiveTab("view")}
                    >
                        View
                    </button>

                </>
            )}

            {activeModule === "timetable" && (
                <>
                    <button
                        className={activeTab === "viewByDate" ? "active" : ""}
                        onClick={() => setActiveTab("viewByDate")}
                    >
                        View by Date
                    </button>
                </>
            )}
        </div>
    );

    const renderContent = () => {
        switch (activeModule) {
            case "admin":
                return renderAdmin();
            case "student":
                return renderStudent();
            case "faculty":
                return renderFaculty();
            case "course":
                return renderCourse();
            case "timetable":
                return renderTimetable();
            case "exam":
                return renderExam();
            case "notification":
                return renderNotification();
            case "library":
                return renderLibrary();
            case "results":
                return renderResults();
            default:
                return <h2>Welcome Admin</h2>;
        }
    };

    // --- Admin Module ---
    const renderAdmin = () => (
        <div>
            <h2>Manage Admin</h2>
            <Tabs />
            {activeTab === "add" && (
                <form>
                    <input placeholder="Email" />
                    <input placeholder="Password" />
                    <input placeholder="Name" />
                    <input type="date" />
                    <input placeholder="Contact" />
                    <button>Add Admin</button>
                </form>
            )}
            {activeTab === "update" && (
                <form>
                    <input placeholder="Admin ID" />
                    <select>
                        <option>Name</option>
                        <option>DOB</option>
                        <option>Contact</option>
                    </select>
                    <input placeholder="New Value" />
                    <button>Update</button>
                </form>
            )}
            {activeTab === "delete" && (
                <form>
                    <input placeholder="Admin ID" />
                    <button>Delete</button>
                </form>
            )}
            {activeTab === "view" && (
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>1</td>
                            <td>John</td>
                            <td>john@gmail.com</td>
                        </tr>
                        <tr>
                            <td>2</td>
                            <td>Mary</td>
                            <td>mary@gmail.com</td>
                        </tr>
                    </tbody>
                </table>
            )}
        </div>
    );

    // --- Student Module ---
    const renderStudent = () => (
        <div>
            <h2>Manage Student</h2>
            <Tabs />
            {activeTab === "add" && (
                <form>
                    <input placeholder="Email" />
                    <input placeholder="Password" />
                    <input placeholder="Name" />
                    <input placeholder="Department" />
                    <input type="date" />
                    <input placeholder="Contact" />
                    <input placeholder="Section" />
                    <button>Add Student</button>
                </form>
            )}
            {activeTab === "update" && (
                <form>
                    <input placeholder="Student ID" />
                    <select>
                        <option>Name</option>
                        <option>Department</option>
                        <option>DOB</option>
                        <option>Contact</option>
                        <option>Section</option>
                    </select>
                    <input placeholder="New Value" />
                    <button>Update</button>
                </form>
            )}
            {activeTab === "delete" && (
                <form>
                    <input placeholder="Student ID" />
                    <button>Delete</button>
                </form>
            )}
            {activeTab === "view" && (
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Dept</th>
                            <th>Section</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>1</td>
                            <td>Alice</td>
                            <td>alice@gmail.com</td>
                            <td>CSE</td>
                            <td>A</td>
                        </tr>
                        <tr>
                            <td>2</td>
                            <td>Bob</td>
                            <td>bob@gmail.com</td>
                            <td>ECE</td>
                            <td>B</td>
                        </tr>
                    </tbody>
                </table>
            )}
        </div>
    );

    // --- Faculty Module ---
    const renderFaculty = () => (
        <div>
            <h2>Manage Faculty</h2>
            <Tabs />
            {activeTab === "add" && (
                <form>
                    <input placeholder="Email" />
                    <input placeholder="Password" />
                    <input placeholder="Name" />
                    <input placeholder="Department" />
                    <input type="date" />
                    <input placeholder="Contact" />
                    <button>Add Faculty</button>
                </form>
            )}
            {activeTab === "update" && (
                <form>
                    <input placeholder="Faculty ID" />
                    <select>
                        <option>Name</option>
                        <option>Department</option>
                        <option>DOB</option>
                        <option>Contact</option>
                    </select>
                    <input placeholder="New Value" />
                    <button>Update</button>
                </form>
            )}
            {activeTab === "delete" && (
                <form>
                    <input placeholder="Faculty ID" />
                    <button>Delete</button>
                </form>
            )}
            {activeTab === "view" && (
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Department</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>1</td>
                            <td>Dr. Smith</td>
                            <td>smith@gmail.com</td>
                            <td>CSE</td>
                        </tr>
                        <tr>
                            <td>2</td>
                            <td>Dr. Jane</td>
                            <td>jane@gmail.com</td>
                            <td>ECE</td>
                        </tr>
                    </tbody>
                </table>
            )}
        </div>
    );

    // --- Course Module ---
    const renderCourse = () => (
        <div>
            <h2>Manage Course</h2>
            <Tabs />
            {activeTab === "add" && (
                <form>
                    <input placeholder="Course Name" />
                    <input placeholder="Credits" />
                    <input placeholder="Duration" />
                    <input placeholder="Department" />
                    <input placeholder="Faculty ID" />
                    <input placeholder="Description" />
                    <input placeholder="Semester" />
                    <button>Add Course</button>
                </form>
            )}
            {activeTab === "update" && (
                <form>
                    <input placeholder="Course ID" />
                    <select>
                        <option>Course Name</option>
                        <option>Credits</option>
                        <option>Duration</option>
                        <option>Department</option>
                        <option>Faculty ID</option>
                        <option>Description</option>
                        <option>Semester</option>
                    </select>
                    <input placeholder="New Value" />
                    <button>Update</button>
                </form>
            )}
            {activeTab === "assignFaculty" && (
                <form>
                    <input placeholder="Course ID" />
                    <input placeholder="Faculty ID" />
                    <button>Assign Faculty</button>
                </form>
            )}
            {activeTab === "assignStudent" && (
                <form>
                    <input placeholder="Student ID" />
                    <input placeholder="Course ID" />
                    <button>Assign Student</button>
                </form>
            )}
            {activeTab === "view" && (
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Credits</th>
                            <th>Department</th>
                            <th>Faculty ID</th>
                            <th>Semester</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>1</td>
                            <td>Mathematics</td>
                            <td>4</td>
                            <td>CSE</td>
                            <td>1</td>
                            <td>1</td>
                        </tr>
                        <tr>
                            <td>2</td>
                            <td>Physics</td>
                            <td>3</td>
                            <td>ECE</td>
                            <td>2</td>
                            <td>1</td>
                        </tr>
                    </tbody>
                </table>
            )}
            {activeTab === "viewEnrollment" && (
                <table>
                    <thead>
                        <tr>
                            <th>Student ID</th>
                            <th>Student Name</th>
                            <th>Course ID</th>
                            <th>Course Name</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>1</td>
                            <td>Alice</td>
                            <td>1</td>
                            <td>Mathematics</td>
                        </tr>
                        <tr>
                            <td>2</td>
                            <td>Bob</td>
                            <td>2</td>
                            <td>Physics</td>
                        </tr>
                    </tbody>
                </table>
            )}
            {activeTab === "delete" && (
                <form>
                    <input placeholder="Course ID / Student ID for enrollment" />
                    <button>Delete Course / Enrollment</button>
                </form>
            )}
        </div>
    );

    // --- Timetable Module ---
    const renderTimetable = () => (
        <div>
            <h2>Manage Timetable</h2>
            <Tabs />

            {activeTab === "add" && (
                <form>
                    <input placeholder="Day" />
                    <input placeholder="Period" type="number" />
                    <input placeholder="Room" />
                    <input placeholder="Course ID" />
                    <input placeholder="Faculty ID" />
                    <input placeholder="Section" />
                    <button>Add Timetable</button>
                </form>
            )}

            {activeTab === "update" && (
                <form>
                    <input placeholder="Timetable ID" />
                    <select>
                        <option>Day</option>
                        <option>Period</option>
                        <option>Room</option>
                        <option>Course ID</option>
                        <option>Faculty ID</option>
                        <option>Section</option>
                    </select>
                    <input placeholder="New Value" />
                    <button>Update</button>
                </form>
            )}

            {activeTab === "delete" && (
                <form>
                    <input placeholder="Timetable ID" />
                    <button>Delete</button>
                </form>
            )}

            {activeTab === "view" && (
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Day</th>
                            <th>Period</th>
                            <th>Room</th>
                            <th>Course ID</th>
                            <th>Faculty ID</th>
                            <th>Section</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>1</td>
                            <td>Monday</td>
                            <td>1</td>
                            <td>101</td>
                            <td>1</td>
                            <td>1</td>
                            <td>A</td>
                        </tr>
                        <tr>
                            <td>2</td>
                            <td>Tuesday</td>
                            <td>2</td>
                            <td>102</td>
                            <td>2</td>
                            <td>2</td>
                            <td>B</td>
                        </tr>
                    </tbody>
                </table>
            )}

            {activeTab === "viewByDate" && (
                <form>
                    <input placeholder="Date (YYYY-MM-DD)" type="date" />
                    <input placeholder="Section" />
                    <button>View</button>
                </form>
            )}
        </div>
    );
    // ================= EXAM MODULE =================
    const renderExam = () => (
        <div>
            <h2>Manage Exams</h2>
            <Tabs />

            {activeTab === "add" && (
                <form>
                    <input placeholder="Course ID" type="number" />
                    <input placeholder="Exam Date (YYYY-MM-DD)" type="date" />
                    <input placeholder="Max Marks" type="number" />
                    <button>Add Exam</button>
                </form>
            )}

            {activeTab === "update" && (
                <form>
                    <input placeholder="Exam ID" type="number" />
                    <select>
                        <option>Course ID</option>
                        <option>Exam Date</option>
                        <option>Max Marks</option>
                    </select>
                    <input placeholder="New Value" />
                    <button>Update Exam</button>
                </form>
            )}

            {activeTab === "delete" && (
                <form>
                    <input placeholder="Exam ID" type="number" />
                    <button>Delete Exam</button>
                </form>
            )}

            {activeTab === "view" && (
                <table>
                    <thead>
                        <tr>
                            <th>Exam ID</th>
                            <th>Course ID</th>
                            <th>Exam Date</th>
                            <th>Max Marks</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>1</td>
                            <td>101</td>
                            <td>2026-05-01</td>
                            <td>100</td>
                        </tr>
                        <tr>
                            <td>2</td>
                            <td>102</td>
                            <td>2026-05-03</td>
                            <td>50</td>
                        </tr>
                    </tbody>
                </table>
            )}
        </div>
    );

    // ================= NOTIFICATION MODULE =================
    const renderNotification = () => (
        <div>
            <h2>Manage Notifications</h2>
            <div className="tabs">
                <button
                    className={activeTab === "add" ? "active" : ""}
                    onClick={() => setActiveTab("add")}
                >
                    Add
                </button>
                <button
                    className={activeTab === "view" ? "active" : ""}
                    onClick={() => setActiveTab("view")}
                >
                    View
                </button>
                <button
                    className={activeTab === "delete" ? "active" : ""}
                    onClick={() => setActiveTab("delete")}
                >
                    Delete
                </button>
            </div>

            {activeTab === "add" && (
                <form>
                    <input placeholder="Message" />
                    <input type="date" placeholder="Date" />
                    <select>
                        <option>ALL</option>
                        <option>STUDENT</option>
                        <option>FACULTY</option>
                        <option>ADMIN</option>
                    </select>
                    <input placeholder="Target ID (optional)" type="number" />
                    <button>Add Notification</button>
                </form>
            )}

            {activeTab === "view" && (
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Message</th>
                            <th>Date</th>
                            <th>Role</th>
                            <th>Target ID</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>1</td>
                            <td>Exam on Monday</td>
                            <td>2026-05-01</td>
                            <td>STUDENT</td>
                            <td>0</td>
                        </tr>
                        <tr>
                            <td>2</td>
                            <td>Faculty Meeting</td>
                            <td>2026-05-02</td>
                            <td>FACULTY</td>
                            <td>0</td>
                        </tr>
                    </tbody>
                </table>
            )}

            {activeTab === "delete" && (
                <form>
                    <input placeholder="Notification ID" type="number" />
                    <button>Delete Notification</button>
                </form>
            )}
        </div>
    );

    // ================= LIBRARY MODULE =================
    const renderLibrary = () => (
        <div>
            <h2>Manage Library</h2>

            <div className="tabs">
                <button
                    className={activeTab === "add" ? "active" : ""}
                    onClick={() => setActiveTab("add")}
                >
                    Add Book
                </button>
                <button
                    className={activeTab === "update" ? "active" : ""}
                    onClick={() => setActiveTab("update")}
                >
                    Update Book
                </button>
                <button
                    className={activeTab === "delete" ? "active" : ""}
                    onClick={() => setActiveTab("delete")}
                >
                    Remove Book
                </button>
                <button
                    className={activeTab === "view" ? "active" : ""}
                    onClick={() => setActiveTab("view")}
                >
                    View Books
                </button>
                <button
                    className={activeTab === "borrow" ? "active" : ""}
                    onClick={() => setActiveTab("borrow")}
                >
                    Borrow Records
                </button>
            </div>

            {activeTab === "add" && (
                <form>
                    <input placeholder="Title" />
                    <input placeholder="Author" />
                    <input placeholder="ISBN" />
                    <input type="number" placeholder="Total Copies" />
                    <button>Add Book</button>
                </form>
            )}

            {activeTab === "update" && (
                <form>
                    <input placeholder="Book ID" type="number" />
                    <select>
                        <option>Title</option>
                        <option>Author</option>
                        <option>ISBN</option>
                        <option>Total Copies</option>
                    </select>
                    <input placeholder="New Value" />
                    <button>Update Book</button>
                </form>
            )}

            {activeTab === "delete" && (
                <form>
                    <input placeholder="Book ID" type="number" />
                    <button>Remove Book</button>
                </form>
            )}

            {activeTab === "view" && (
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Title</th>
                            <th>Author</th>
                            <th>ISBN</th>
                            <th>Total Copies</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>1</td>
                            <td>Java Basics</td>
                            <td>Haritha</td>
                            <td>12345</td>
                            <td>10</td>
                        </tr>
                        <tr>
                            <td>2</td>
                            <td>React Guide</td>
                            <td>John</td>
                            <td>67890</td>
                            <td>5</td>
                        </tr>
                    </tbody>
                </table>
            )}

            {activeTab === "borrow" && (
                <table>
                    <thead>
                        <tr>
                            <th>Borrow ID</th>
                            <th>Book Title</th>
                            <th>Student</th>
                            <th>Borrow Date</th>
                            <th>Return Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>1</td>
                            <td>Java Basics</td>
                            <td>Mary</td>
                            <td>2026-04-01</td>
                            <td>2026-04-15</td>
                        </tr>
                        <tr>
                            <td>2</td>
                            <td>React Guide</td>
                            <td>John</td>
                            <td>2026-04-05</td>
                            <td>2026-04-20</td>
                        </tr>
                    </tbody>
                </table>
            )}
        </div>
    );

    // ================= RESULTS MODULE =================
    const renderResults = () => (
        <div>
            <h2>Manage Results</h2>

            <div className="tabs">
                <button
                    className={activeTab === "publish" ? "active" : ""}
                    onClick={() => setActiveTab("publish")}
                >
                    Publish Result
                </button>
                <button
                    className={activeTab === "view" ? "active" : ""}
                    onClick={() => setActiveTab("view")}
                >
                    View Results
                </button>
            </div>

            {activeTab === "publish" && (
                <form>
                    <input type="number" placeholder="Result ID" />
                    <input type="number" placeholder="Extra Marks (optional)" />
                    <button>Publish Result</button>
                </form>
            )}

            {activeTab === "view" && (
                <table>
                    <thead>
                        <tr>
                            <th>Result ID</th>
                            <th>Student Name</th>
                            <th>Course Name</th>
                            <th>Marks</th>
                            <th>Grade</th>
                            <th>Published</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>1</td>
                            <td>Mary</td>
                            <td>Maths</td>
                            <td>85</td>
                            <td>A</td>
                            <td>YES</td>
                        </tr>
                        <tr>
                            <td>2</td>
                            <td>John</td>
                            <td>Science</td>
                            <td>78</td>
                            <td>B+</td>
                            <td>NO</td>
                        </tr>
                    </tbody>
                </table>
            )}
        </div>
    );
    return (
        <div className="dashboard">
            <div className="sidebar">
                <h3>Admin Panel</h3>
                <button onClick={() => { setActiveModule("admin"); setActiveTab("add"); }}>Manage Admin</button>
                <button onClick={() => { setActiveModule("student"); setActiveTab("add"); }}>Manage Student</button>
                <button onClick={() => { setActiveModule("faculty"); setActiveTab("add"); }}>Manage Faculty</button>
                <button onClick={() => { setActiveModule("course"); setActiveTab("add"); }}>Manage Course</button>
                <button onClick={() => { setActiveModule("timetable"); setActiveTab("add"); }}>Manage Timetable</button>
                <button onClick={() => { setActiveModule("exam"); setActiveTab("add"); }}>Manage Exams</button>
                <button onClick={() => { setActiveModule("notification"); setActiveTab("add"); }}> Manage Notifications</button>
                <button onClick={() => { setActiveModule("library"); setActiveTab("add"); }}>Manage Library</button>
                <button onClick={() => { setActiveModule("results"); setActiveTab("add"); }}>Manage Results</button>
                {/* Logout Button */}
                <button
                    className="logout-btn"
                    onClick={() => window.location.href = "/"}
                >
                    Logout
                </button>
            </div>
            <div className="content">{renderContent()}</div>
        </div>
    );
}

export default AdminDashboard;