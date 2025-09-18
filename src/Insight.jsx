import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Chart from "chart.js/auto";
import darkIcon from "./assets/icons8-do-not-disturb-ios-48.png";
import lightIcon from "./assets/icons8-light-mode-50.png";

export default function Insight() {
  const [isDark, setIsDark] = useState(localStorage.getItem("smartstudy_theme") === "dark");

  useEffect(() => {
    const body = document.body;
    body.style.background = isDark ? "#1f1f1f" : "#f5f7ff";
    body.style.color = isDark ? "#c7cbd6" : "#222";

    localStorage.setItem("smartstudy_theme", isDark ? "dark" : "light");

    const taskEl = document.getElementById("taskChart");
    const studyEl = document.getElementById("studyChart");
    const taskCtx = taskEl ? taskEl.getContext("2d") : null;
    const studyCtx = studyEl ? studyEl.getContext("2d") : null;

    const taskChart = taskCtx
      ? new Chart(taskCtx, {
          type: "doughnut",
          data: {
            labels: ["Completed", "Pending"],
            datasets: [{ data: [76, 24], backgroundColor: ["#4e7cff", "#555"], borderWidth: 0 }],
          },
          options: {
            plugins: {
              legend: {
                position: "bottom",
                labels: { color: isDark ? "#c7cbd6" : "#000" },
              },
            },
          },
        })
      : null;

    const studyChart = studyCtx
      ? new Chart(studyCtx, {
          type: "bar",
          data: {
            labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
            datasets: [{ label: "Hours Studied", data: [4, 5, 6, 3, 5, 2, 4], backgroundColor: "#4e7cff" }],
          },
          options: {
            plugins: { legend: { labels: { color: isDark ? "#c7cbd6" : "#000" } } },
            scales: {
              x: { ticks: { color: isDark ? "#c7cbd6" : "#000" } },
              y: { ticks: { color: isDark ? "#c7cbd6" : "#000" } },
            },
          },
        })
      : null;

    return () => {
      if (taskChart) taskChart.destroy();
      if (studyChart) studyChart.destroy();
    };
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  const bg = isDark ? "#181a20" : "#f7f8fa";
  const secondaryBg = isDark ? "#23263a" : "#fff";
  const textColor = isDark ? "#e2e6f3" : "#222";
  const muted = isDark ? "#aaa" : "#6b7280";
  const borderColor = isDark ? "rgba(255,255,255,0.10)" : "rgba(0,0,0,0.08)";

  const styles = {
    body: { fontFamily: "'Poppins', sans-serif", background: bg, color: textColor, margin: 0, minHeight: "100vh" },
    insightsDashboard: {
      padding: "1.2rem 0.5rem 2rem 0.5rem",
      maxWidth: "900px",
      margin: "0 auto",
      display: "flex",
      flexDirection: "column",
      gap: "1.5rem",
      width: "100%"
    },
    statsCards: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
      gap: "1.2rem",
      marginBottom: "0.5rem"
    },
    card: {
      background: secondaryBg,
      borderRadius: "14px",
      padding: "1rem 1.2rem",
      boxShadow: isDark ? "0 2px 12px rgba(0,0,0,0.25)" : "0 2px 12px rgba(0,0,0,0.07)",
      border: `1.5px solid ${borderColor}`,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      minWidth: "0",
      minHeight: "90px",
      justifyContent: "center"
    },
    cardTitle: {
      fontSize: "1.1rem",
      fontWeight: 600,
      marginBottom: "0.3rem",
      color: isDark ? "#7aa0ff" : "#4e7cff"
    },
    cardStat: {
      fontSize: "1.7rem",
      fontWeight: 700,
      color: textColor
    },
    chartsSection: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "1.2rem",
      marginTop: "0.5rem"
    },
    chartCard: {
      background: secondaryBg,
      borderRadius: "14px",
      padding: "1rem 1.2rem",
      boxShadow: isDark ? "0 2px 12px rgba(0,0,0,0.25)" : "0 2px 12px rgba(0,0,0,0.07)",
      border: `1.5px solid ${borderColor}`,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      minWidth: "0",
      minHeight: "220px",
      justifyContent: "center"
    },
    chartTitle: {
      fontSize: "1rem",
      fontWeight: 600,
      marginBottom: "0.5rem",
      color: isDark ? "#7aa0ff" : "#4e7cff"
    },
    canvas: { width: "100%", maxHeight: 180, margin: "0 auto" },
    footer: {
      textAlign: "center",
      padding: "1rem 0",
      background: secondaryBg,
      color: muted,
      fontSize: "0.9rem",
      borderTop: `1.5px solid ${borderColor}`,
      marginTop: "2rem"
    },
    dashboardTitle: {
      fontSize: "1.7rem",
      fontWeight: 700,
      marginBottom: "0.5rem",
      textAlign: "center",
      color: isDark ? "#7aa0ff" : "#4e7cff"
    }
  };

  return (
    <div style={styles.body}>
      {/* Navigation Bar (ProgressPage style) */}
      <header style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 30px",
        backgroundColor: isDark ? "#1e1e1e" : "#fff",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}>
        <div style={{ fontWeight: 700, fontSize: "1.5rem", color: "#6a5acd" }}>SmartStudy</div>
        <nav>
          <ul style={{ listStyle: "none", display: "flex", gap: "20px", margin: 0, padding: 0, alignItems: "center" }}>
            <li><Link to="/" style={{ textDecoration: "none", color: isDark ? "#fff" : "#000", fontWeight: 400, display: "block", padding: "8px 16px", borderRadius: "6px", transition: "all 0.2s ease" }}>Home</Link></li>
            <li><Link to="/Planner" style={{ textDecoration: "none", color: isDark ? "#fff" : "#000", fontWeight: 400, display: "block", padding: "8px 16px", borderRadius: "6px", transition: "all 0.2s ease" }}>Planner</Link></li>
            <li><Link to="/insight" style={{ textDecoration: "none", color: "#6a5acd", fontWeight: 600, display: "block", padding: "8px 16px", borderRadius: "6px", transition: "all 0.2s ease" }}>Insights</Link></li>
            <li><Link to="/LearnLog" style={{ textDecoration: "none", color: isDark ? "#fff" : "#000", fontWeight: 400, display: "block", padding: "8px 16px", borderRadius: "6px", transition: "all 0.2s ease" }}>LearnLog</Link></li>
            <li><Link to="/Progress" style={{ textDecoration: "none", color: isDark ? "#fff" : "#000", fontWeight: 400, display: "block", padding: "8px 16px", borderRadius: "6px", transition: "all 0.2s ease" }}>Progress</Link></li>
          </ul>
        </nav>
        <button style={{ border: "none", background: "none", cursor: "pointer" }} onClick={toggleTheme}>
          <img style={{ width: "28px", height: "28px" }} src={isDark ? darkIcon : lightIcon} alt="Theme Icon" />
        </button>
        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          <span>{JSON.parse(localStorage.getItem("moodJournalUser"))?.username || "Guest"}</span>
          <button style={{ cursor: "pointer", border: "none", background: "transparent", fontSize: "1rem" }}>⚙️</button>
          <button style={{ cursor: "pointer", border: "none", background: "transparent", fontSize: "1rem" }} onClick={() => { localStorage.removeItem("moodJournalUser"); window.location.href = "/login"; }}>Logout</button>
        </div>
      </header>

      <section style={styles.insightsDashboard}>
        <div style={styles.dashboardTitle}>
          <i className="fa-solid fa-chart-line" style={{ color: isDark ? "#7aa0ff" : "#4e7cff", marginRight: 10 }}></i>
          Insights & Analytics
        </div>

        <div style={styles.statsCards}>
          <div style={styles.card}>
            <div style={styles.cardTitle}>Completed Tasks</div>
            <div style={styles.cardStat}>76%</div>
          </div>
          <div style={styles.card}>
            <div style={styles.cardTitle}>Pending Tasks</div>
            <div style={styles.cardStat}>12</div>
          </div>
          <div style={styles.card}>
            <div style={styles.cardTitle}>Weekly Focus</div>
            <div style={styles.cardStat}>32 hrs</div>
          </div>
        </div>

        <div style={styles.chartsSection}>
          <div style={styles.chartCard}>
            <div style={styles.chartTitle}>Task Completion</div>
            <canvas id="taskChart" style={styles.canvas}></canvas>
          </div>
          <div style={styles.chartCard}>
            <div style={styles.chartTitle}>Study Hours</div>
            <canvas id="studyChart" style={styles.canvas}></canvas>
          </div>
        </div>
      </section>

      <footer style={styles.footer}>
        <p>© 2025 SmartStudy Planner | Designed by Ami</p>
      </footer>
    </div>
  );
}