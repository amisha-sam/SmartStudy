import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchPlans, createPlan, deletePlan, testBackend, getCurrentUserId } from "./api";
import lightIcon from "./assets/icons8-light-mode-50.png";
import darkIcon from "./assets/icons8-do-not-disturb-ios-48.png";
import heroImg from "./assets/undraw_calendar_76t8.png";

export default function Planner() {
  const [isDark, setIsDark] = useState(false);
  const [plans, setPlans] = useState([]);
  const [formData, setFormData] = useState({
    subject: "",
    startDate: "",
    examDate: "",
    hoursPerDay: "",
    priority: "High",
    topics: ""
  });

  // Load theme & plans
  useEffect(() => {
    if (localStorage.getItem("smartstudy_theme") === "dark") {
      setIsDark(true);
      document.body.classList.add("dark");
    } else {
      setIsDark(false);
      document.body.classList.remove("dark");
    }
    // Test backend and fetch plans
    (async () => {
      try {
        const backendOk = await testBackend();
        if (!backendOk) return;
        
        const serverPlans = await fetchPlans();
        setPlans(serverPlans || []);
      } catch (error) {
        console.error("Failed to fetch plans:", error);
        setPlans([]);
      }
    })();
  }, []);

  // Theme toggle
  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    if (newTheme) {
      document.body.classList.add("dark");
      localStorage.setItem("smartstudy_theme", "dark");
    } else {
      document.body.classList.remove("dark");
      localStorage.setItem("smartstudy_theme", "light");
    }
  };

  // Handle form input change
  const handleChange = e => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  // Calculate days left
  const calcDaysLeft = examDate => {
    const today = new Date();
    const exam = new Date(examDate + "T00:00:00");
    const ms = exam - new Date(today.getFullYear(), today.getMonth(), today.getDate());
    return Math.ceil(ms / (1000 * 60 * 60 * 24));
  };

  // Handle form submit
  const handleSubmit = async e => {
    e.preventDefault();
    const { subject, startDate, examDate, hoursPerDay, priority, topics } = formData;
    if (!subject || !startDate || !examDate || !hoursPerDay) return;

    const draftPlan = {
      userId: getCurrentUserId(),
      subject,
      startDate,
      examDate,
      hoursPerDay: Number(hoursPerDay),
      priority,
      topics,
      daysLeft: calcDaysLeft(examDate)
    };

    try {
      const created = await createPlan(draftPlan);
      setPlans(prev => [...prev, created]);
      setFormData({ subject: "", startDate: "", examDate: "", hoursPerDay: "", priority: "High", topics: "" });
    } catch (error) {
      console.error("Failed to create plan:", error);
    }
  };

  // Delete plan
  const removePlan = async id => {
    try {
      await deletePlan(id);
      setPlans(prev => prev.filter(p => p.id !== id));
    } catch (error) {
      console.error("Failed to delete plan:", error);
    }
  };

  // Escape HTML
  const escapeHtml = s =>
    String(s).replace(/[&<>"']/g, m =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m])
    );

  // Inline styles
  const styles = {
    container: {
      fontFamily: "'Poppins', sans-serif",
      backgroundColor: isDark ? "#1e1e1e" : "#ffffff",
      color: isDark ? "#ffffff" : "#222222",
      transition: "all 0.3s ease"
    },
    navbar: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0.8rem 4%",
      height: "60px",
      background: isDark ? "#2b2b2b" : "#f5f7ff",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      position: "sticky",
      top: 0,
      zIndex: 100
    },
    logo: { fontSize: "1.5rem", fontWeight: 700, color: "#4e7cff" },
    navLinks: { listStyle: "none", display: "flex", gap: "1.75rem" },
    navLink: { textDecoration: "none", color: isDark ? "#fff" : "#222", fontWeight: 600, padding: "6px 10px", borderRadius: "8px" },
    navLinkActive: { background: "#4e7cff", color: "#fff" },
    themeBtn: { background: "transparent", border: "none", cursor: "pointer" },
    themeIcon: { width: "28px", height: "28px" },
    userAccount: { display: "flex", alignItems: "center", gap: "0.75rem", marginLeft: "1rem" },
    userBtn: { cursor: "pointer", border: "none", background: "transparent", fontSize: "1rem" },
    plannerHero: { display: "flex", justifyContent: "space-between", gap: "2rem", padding: "5% 8%", flexWrap: "wrap" },
    plannerForm: {
      flex: "1 1 420px",
      padding: "2rem 1.5rem",
      minWidth: "320px",
      maxWidth: "420px",
      borderRadius: "16px",
      boxShadow: isDark ? "0 4px 18px rgba(0,0,0,0.25)" : "0 4px 18px rgba(0,0,0,0.10)",
      background: isDark ? "#23263a" : "#fff",
      display: "flex",
      flexDirection: "column",
      gap: "1.2rem",
      alignItems: "stretch"
    },
    plannerIllustration: { flex: "1 1 420px", display: "grid", placeItems: "center", minWidth: "320px" },
    heroImg: { maxWidth: "520px", width: "100%", height: "auto", borderRadius: "16px", boxShadow: "0 10px 30px rgba(0,0,0,0.1)" },
    input: {
      width: "100%",
      padding: "12px 16px",
      borderRadius: "10px",
      border: `1.5px solid ${isDark ? "#3b3b3b" : "#e0e0e0"}`,
      background: isDark ? "#23263a" : "#f7f8fa",
      color: isDark ? "#fff" : "#222",
      fontSize: "1rem",
      marginBottom: "0.8rem",
      boxSizing: "border-box"
    },
    ctaBtn: {
      display: "inline-block",
      padding: "0.9rem 1.25rem",
      background: "linear-gradient(135deg, #6a5acd, #4e7cff)",
      color: "#fff",
      textDecoration: "none",
      borderRadius: "10px",
      fontWeight: 700,
      boxShadow: "0 4px 12px rgba(78,124,255,0.10)",
      border: "none",
      cursor: "pointer",
      width: "100%",
      textAlign: "center",
      marginTop: "1rem",
      fontSize: "1.08rem"
    },
    tableCard: { padding: "20px", borderRadius: "18px", boxShadow: "0 10px 30px rgba(0,0,0,0.1)", background: isDark ? "#2b2b2b" : "#f5f7ff" },
    table: { width: "100%", borderCollapse: "separate", borderSpacing: 0, border: `3px solid ${isDark ? "rgba(255,255,255,0.22)" : "rgba(0,0,0,0.15)"}`, borderRadius: "16px", overflow: "hidden", background: isDark ? "#1e1e1e" : "#fff", color: isDark ? "#fff" : "#222" },
    th: { background: "#4e7cff", color: "#fff", textAlign: "left", padding: "14px 16px", fontWeight: 700, fontSize: "0.95rem" },
    td: { padding: "14px 16px", borderBottom: `1.8px solid ${isDark ? "rgba(255,255,255,0.22)" : "rgba(0,0,0,0.15)"}` },
    btnDelete: { background: "linear-gradient(180deg, #ff6b6b, #ff4040)", color: "#fff", border: "none", padding: "8px 14px", borderRadius: "10px", fontWeight: 700, cursor: "pointer", boxShadow: "0 6px 14px rgba(255,64,64,0.25)" }
  };

  return (
    <div style={styles.container}>
      {/* Navbar */}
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
            <li><a href="/" style={{ textDecoration: "none", color: isDark ? "#fff" : "#000", fontWeight: 400, display: "block", padding: "8px 16px", borderRadius: "6px", transition: "all 0.2s ease" }}>Home</a></li>
            <li><a href="/Planner" style={{ textDecoration: "none", color: "#6a5acd", fontWeight: 600, display: "block", padding: "8px 16px", borderRadius: "6px", transition: "all 0.2s ease" }}>Planner</a></li>
            <li><a href="/insight" style={{ textDecoration: "none", color: isDark ? "#fff" : "#000", fontWeight: 400, display: "block", padding: "8px 16px", borderRadius: "6px", transition: "all 0.2s ease" }}>Insights</a></li>
            <li><a href="/LearnLog" style={{ textDecoration: "none", color: isDark ? "#fff" : "#000", fontWeight: 400, display: "block", padding: "8px 16px", borderRadius: "6px", transition: "all 0.2s ease" }}>LearnLog</a></li>
            <li><a href="/Progress" style={{ textDecoration: "none", color: isDark ? "#fff" : "#000", fontWeight: 400, display: "block", padding: "8px 16px", borderRadius: "6px", transition: "all 0.2s ease" }}>Progress</a></li>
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

      {/* Planner Hero */}
      <section style={styles.plannerHero}>
        <div style={styles.plannerIllustration}>
          <img style={styles.heroImg} src={heroImg} alt="Planner Illustration" />
        </div>

        <div style={styles.plannerForm}>
          <h2 style={{
            display: "flex",
            alignItems: "center",
            fontSize: "1.35rem",
            fontWeight: 700,
            marginBottom: "0.5rem",
            color: isDark ? "#7aa0ff" : "#4e7cff"
          }}>
            <i className="fa-solid fa-calendar-days" style={{ color: isDark ? "#7aa0ff" : "#4e7cff", fontSize: "22px", marginRight: "8px" }}></i>
            Create Your Study Plan
          </h2>

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "0.7rem" }}>
            <label style={{ fontWeight: 500, marginBottom: "0.2rem" }}>Subject</label>
            <input style={styles.input} type="text" id="subject" placeholder="Subject name" value={formData.subject} onChange={handleChange} required />

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.7rem" }}>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <label style={{ fontWeight: 500, marginBottom: "0.2rem" }}>Start Date</label>
                <input style={styles.input} type="date" id="startDate" value={formData.startDate} onChange={handleChange} required />
              </div>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <label style={{ fontWeight: 500, marginBottom: "0.2rem" }}>Deadline / Exam Date</label>
                <input style={styles.input} type="date" id="examDate" value={formData.examDate} onChange={handleChange} required />
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.7rem" }}>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <label style={{ fontWeight: 500, marginBottom: "0.2rem" }}>Hours per Day</label>
                <input style={styles.input} type="number" id="hoursPerDay" value={formData.hoursPerDay} min="1" max="24" onChange={handleChange} placeholder="e.g., 3" required />
              </div>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <label style={{ fontWeight: 500, marginBottom: "0.2rem" }}>Priority</label>
                <select style={styles.input} id="priority" value={formData.priority} onChange={handleChange}>
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </div>
            </div>

            <label style={{ fontWeight: 500, marginBottom: "0.2rem" }}>Topics to Cover (Optional)</label>
            <textarea style={styles.input} id="topics" value={formData.topics} onChange={handleChange} placeholder="List topics separated by commas…" />

            <button type="submit" style={styles.ctaBtn}>➕ Add Plan</button>
          </form>
        </div>
      </section>

      {/* Planner Table */}
      <section style={{ padding: "2rem 8% 4rem" }}>
        <div style={styles.tableCard}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
            <h3 style={{ color: "#4e7cff" }}>Your Study Plans</h3>
            <a href="progress.html" style={{ ...styles.ctaBtn, backgroundColor: "transparent", color: "#4e7cff", border: "2px solid #4e7cff", width: "auto" }}>
              <i className="fa-solid fa-chart-line" style={{ fontSize: "24px", marginRight: "8px" }}></i> View Progress
            </a>
          </div>

          <div style={{ overflowX: "auto" }}>
            <table style={styles.table}>
              <thead>
                <tr>
                  {["Subject","Start","Deadline","Days Left","Hours/Day","Priority","Topics","Action"].map(h => <th style={styles.th} key={h}>{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {plans.map(p => (
                  <tr key={p.id}>
                    <td style={styles.td}><strong>{escapeHtml(p.subject)}</strong></td>
                    <td style={styles.td}>{p.startDate}</td>
                    <td style={styles.td}>{p.examDate}</td>
                    <td style={styles.td}>{p.daysLeft < 0 ? "Passed" : p.daysLeft + " days"}</td>
                    <td style={styles.td}>{p.hoursPerDay}</td>
                    <td style={styles.td}>{escapeHtml(p.priority)}</td>
                    <td style={styles.td}>{escapeHtml(p.topics || "—")}</td>
                    <td style={styles.td}>
                      <button style={styles.btnDelete} onClick={() => removePlan(p.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ textAlign: "center", padding: "1rem", backgroundColor: isDark ? "#2b2b2b" : "#f5f7ff" }}>
        <p>© 2025 SmartStudy Planner | Designed by Ami</p>
      </footer>
    </div>
  );
}