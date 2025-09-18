import React, { useState, useEffect } from "react";
import { Link } from 'react-router-dom';
import { getCurrentUserId, fetchTasksByUser, createTask, updateTaskProgress, deleteTaskById } from "./api";
export default function ProgressPage() {
  // Default tasks and streak
  const defaultTasks = [];

  const [tasks, setTasks] = useState(() => {
    return JSON.parse(localStorage.getItem("tasks")) || defaultTasks;
  });

  const [streak, setStreak] = useState(() => {
    return parseInt(localStorage.getItem("streak")) || 5;
  });

  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const userId = getCurrentUserId();
    (async () => {
      try {
        const data = await fetchTasksByUser(userId);
        setTasks(data);
      } catch (err) {
        console.error("Failed to fetch tasks", err);
      }
    })();
  }, []);

  // Toggle dark mode
  const toggleTheme = () => setIsDark((prev) => !prev);

  // Update task progress
  const handleTaskClick = async (index) => {
    const newProgress = prompt(
      `Update progress for "${tasks[index].name}" (0-100)`,
      tasks[index].progress
    );
    if (newProgress !== null) {
      const progress = Math.min(100, Math.max(0, parseInt(newProgress)));
      try {
        const id = tasks[index].id;
        if (id) await updateTaskProgress(id, progress);
        const updated = [...tasks];
        updated[index].progress = progress;
        setTasks(updated);
      } catch (err) {
        console.error("Failed to update task", err);
      }
    }
  };

  // Inline styles
  const styles = {
    body: {
      fontFamily: "'Poppins', sans-serif",
      backgroundColor: isDark ? "#121212" : "#f5f5f5",
      color: isDark ? "#fff" : "#000",
      margin: 0,
      padding: 0,
    },
    navbar: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "15px 30px",
      backgroundColor: isDark ? "#1e1e1e" : "#fff",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      position: "sticky",
      top: 0,
      zIndex: 100,
    },
    logo: { fontWeight: 700, fontSize: "1.5rem", color: "#6a5acd" },
    navLinks: { 
      listStyle: "none", 
      display: "flex", 
      gap: "20px", 
      margin: 0, 
      padding: 0,
      alignItems: "center",
    },
    navLink: (active) => ({
      textDecoration: "none",
      color: active ? "#6a5acd" : (isDark ? "#fff" : "#000"),
      fontWeight: active ? 600 : 400,
      display: "block",
      padding: "8px 16px",
      borderRadius: "6px",
      transition: "all 0.2s ease",
    }),
    themeBtn: { border: "none", background: "none", cursor: "pointer" },
    userAccount: { display: "flex", gap: "10px", alignItems: "center" },
    container: {
      maxWidth: "1100px",
      margin: "50px auto",
      padding: "30px",
      borderRadius: "20px",
      boxShadow: "0 12px 35px rgba(0,0,0,0.15)",
      backgroundColor: isDark ? "#1e1e1e" : "#fff",
    },
    heading: { textAlign: "center", fontSize: "2.5rem", marginBottom: "30px", color: "#6a5acd" },
    streakCard: {
      textAlign: "center",
      background: "linear-gradient(135deg, #6a5acd, #3b82f6)",
      color: "#fff",
      padding: "25px 20px",
      borderRadius: "18px",
      boxShadow: "0 6px 18px rgba(0,0,0,0.2)",
      marginBottom: "40px",
    },
    streakCount: { fontSize: "2rem", fontWeight: 700 },
    taskSectionHeading: { fontSize: "2rem", marginBottom: "20px", color: "#6a5acd" },
    task: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: "18px",
      padding: "15px 20px",
      borderRadius: "12px",
      backgroundColor: isDark ? "#2a2a2a" : "#fff",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      transition: "transform 0.2s ease, box-shadow 0.2s ease",
      cursor: "pointer",
    },
    taskName: { fontWeight: 600 },
    progressBar: {
      flex: 1,
      height: "12px",
      backgroundColor: "#e0e0e0",
      borderRadius: "12px",
      margin: "0 15px",
      overflow: "hidden",
    },
    progress: (width) => ({
      height: "100%",
      width: `${width}%`,
      background: "linear-gradient(90deg, #6a5acd, #3b82f6)",
      borderRadius: "12px 0 0 12px",
    }),
    progressPercent: { fontWeight: 600, minWidth: "40px", textAlign: "right" },
    footer: {
      textAlign: "center",
      padding: "15px 0",
      marginTop: "50px",
      backgroundColor: isDark ? "#1e1e1e" : "#f0f0f0",
      color: isDark ? "#fff" : "#000",
    },
  };

  return (
    <div style={styles.body}>
      {/* Navigation Bar */}
      <header style={styles.navbar}>
        <div style={styles.logo}>SmartStudy</div>
        <nav>
          <ul style={styles.navLinks}>
            
            <li><Link to="/" style={styles.navLink(false)}>Home</Link></li>
          <li><Link to="/Planner" style={styles.navLink(false)}>Planner</Link></li>
          <li><Link to="/insight" style={styles.navLink(false)}>Insights</Link></li>
          <li><Link to="/LearnLog" style={styles.navLink(false)}>LearnLog</Link></li>
          <li><Link to="/Progress" style={styles.navLink(true)}>Progress</Link></li>
          
          </ul>
        </nav>
        <button style={styles.themeBtn} onClick={toggleTheme}>
          {isDark ? "☀️" : "🌙"}
        </button>
        <div style={styles.userAccount}>
          <span>student@user</span>
          <button>⚙</button>
          <button>Logout</button>
        </div>
      </header>

      {/* Main Progress Container */}
      <main style={styles.container}>
        <h1 style={styles.heading}>My Progress</h1>

        {/* Streak Card */}
        <div style={styles.streakCard}>
          <h2>🔥 Current Streak</h2>
          <p>
            <span style={styles.streakCount}>{streak}</span> days in a row!
          </p>
        </div>

        {/* Task Section */}
        <div>
          <h2 style={styles.taskSectionHeading}>Task Progress</h2>
          {tasks.map((task, index) => (
            <div
              key={index}
              style={styles.task}
              onClick={() => handleTaskClick(index)}
              onMouseOver={(e) => (e.currentTarget.style.transform = "translateY(-2px)")}
              onMouseOut={(e) => (e.currentTarget.style.transform = "translateY(0)")}
            >
              <span style={styles.taskName}>{task.name}</span>
              <div style={styles.progressBar}>
                <div style={styles.progress(task.progress)}></div>
              </div>
              <span style={styles.progressPercent}>{task.progress}%</span>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer style={styles.footer}>
        <p>© 2025 SmartStudy Planner | Designed by Ami</p>
      </footer>
    </div>
  );
}