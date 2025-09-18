import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

// ✅ Import your images from src/assets
import lightIcon from "./assets/icons8-light-mode-50.png";
import darkIcon from "./assets/icons8-do-not-disturb-ios-48.png";
import heroImg from "./assets/undraw_road-to-knowledge_f9zn.png";

export default function Home() {
  const [isDark, setIsDark] = useState(false);

  // Theme state management
  useEffect(() => {
    const savedTheme = localStorage.getItem("smartstudy_theme");
    if (savedTheme === "dark") {
      setIsDark(true);
      document.body.classList.add("dark");
    } else {
      setIsDark(false);
      document.body.classList.remove("dark");
    }
  }, []);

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

  // ✅ Centralized styles object
  const styles = {
    container: {
      fontFamily: "'Poppins', sans-serif",
      backgroundColor: isDark ? "#1e1e1e" : "#ffffff",
      color: isDark ? "#ffffff" : "#222222",
      transition: "background 0.3s ease, color 0.3s ease",
    },
    navbar: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0.8rem 4%",
      height: "60px",
      background: isDark ? "#2b2b2b" : "#f5f7ff",
      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
      position: "sticky",
      top: 0,
      zIndex: 100,
    },
    logo: {
      fontSize: "1.5rem",
      fontWeight: 700,
      color: isDark ? "#7aa0ff" : "#1a237e", // More visible in light theme
      letterSpacing: "1px"
    },
    navLinks: {
      listStyle: "none",
      display: "flex",
      gap: "1.75rem",
    },
    navLink: {
      textDecoration: "none",
      color: isDark ? "#ffffff" : "#222222",
      fontWeight: 600,
      padding: "6px 10px",
      borderRadius: "8px",
      transition: "background 0.25s",
    },
    navLinkHover: {
      background: "#4e7cff",
      color: "#fff",
    },
    themeBtn: {
      background: "transparent",
      border: "none",
      cursor: "pointer",
    },
    themeIcon: {
      width: "28px",
      height: "28px",
    },
     hero: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "5% 8%",
    gap: "2rem",
    flexDirection: "column", // 📱 Mobile: stacked layout
  },
  heroContent: {
    maxWidth: "600px",
    textAlign: "center", // 📱 Mobile center
  },
  heroImgWrapper: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
  },
  heroImg: {
    maxWidth: "450px",
    width: "100%",
    borderRadius: "15px",
    boxShadow: "0 5px 15px rgba(0, 0, 0, 0.1)",
  },
  // ✅ Desktop view: Override stacking to side-by-side
  "@media(min-width: 768px)": {
    hero: {
      flexDirection: "row", // 💻 Desktop: side by side
    },
    heroContent: {
      textAlign: "left",
    },
    heroImgWrapper: {
      justifyContent: "flex-end",
    },
  },
    about: {
      textAlign: "center",
      padding: "4rem 10%",
      backgroundColor: isDark ? "#2b2b2b" : "#f5f7ff",
      borderRadius: "20px",
      margin: "3rem 5%",
      boxShadow: "0 5px 15px rgba(0, 0, 0, 0.1)",
    },
    aboutHeading: {
      color: "#4e7cff",
      fontSize: "2rem",
      marginBottom: "1rem",
    },
    footer: {
      textAlign: "center",
      padding: "1rem",
      backgroundColor: isDark ? "#2b2b2b" : "#f5f7ff",
      marginTop: "3rem",
    },

    userAccount: {
    display: "flex",
    alignItems: "center",
    gap: "0.75rem", // ✅ Gap between username, settings, logout
    marginLeft: "1rem",
  },
  userName: {
    fontWeight: 500,
  },
  userBtn: {
    cursor: "pointer",
    border: "none",
    background: "transparent",
    fontSize: "1rem",
  },
  heroHeading: {
    fontSize: "3rem",
    fontWeight: "700",
    marginBottom: "1rem",
    color: isDark ? "#ffffff" : "#222222",
    lineHeight: "1.2",
  },
  highlight: {
    color: "#4e7cff",
  },
  heroText: {
    fontSize: "1.2rem",
    color: isDark ? "#cccccc" : "#666666",
    marginBottom: "2rem",
    lineHeight: "1.6",
  },
  ctaBtn: {
    display: "inline-block",
    padding: "12px 24px",
    backgroundColor: "#4e7cff",
    color: "white",
    textDecoration: "none",
    borderRadius: "8px",
    fontWeight: "600",
    transition: "all 0.3s ease",
    fontSize: "1.1rem",
  },
  };


  return (
    <div style={styles.container}>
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
            <li><Link to="/" style={{ textDecoration: "none", color: "#6a5acd", fontWeight: 600, display: "block", padding: "8px 16px", borderRadius: "6px", transition: "all 0.2s ease" }}>Home</Link></li>
            <li><Link to="/Planner" style={{ textDecoration: "none", color: isDark ? "#fff" : "#000", fontWeight: 400, display: "block", padding: "8px 16px", borderRadius: "6px", transition: "all 0.2s ease" }}>Planner</Link></li>
             <li><Link to="/insight" style={{ textDecoration: "none", color: isDark ? "#fff" : "#000", fontWeight: 400, display: "block", padding: "8px 16px", borderRadius: "6px", transition: "all 0.2s ease" }}>Insights</Link></li>
            <li><Link to="/LearnLog" style={{ textDecoration: "none", color: isDark ? "#fff" : "#000", fontWeight: 400, display: "block", padding: "8px 16px", borderRadius: "6px", transition: "all 0.2s ease" }}>LearnLog</Link></li>
            <li><Link to="/Progress" style={{ textDecoration: "none", color: isDark ? "#fff" : "#000", fontWeight: 400, display: "block", padding: "8px 16px", borderRadius: "6px", transition: "all 0.2s ease" }}>Progress</Link></li> 
          </ul>
        </nav>
        <button style={{ border: "none", background: "none", cursor: "pointer" }} onClick={toggleTheme}>
          <img style={{ width: "28px", height: "28px" }} src={isDark ? darkIcon : lightIcon} alt="Theme Icon" />
        </button>
        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          <span>{JSON.parse(localStorage.getItem("smartstudyUser"))?.username || "Guest"}</span>
          <button style={{ cursor: "pointer", border: "none", background: "transparent", fontSize: "1rem" }}>⚙️</button>
          <button style={{ cursor: "pointer", border: "none", background: "transparent", fontSize: "1rem" }} onClick={() => { localStorage.removeItem("smartstudyUser"); window.location.href = "/login"; }}>Logout</button>
        </div>
      </header>

     {/* Hero Section */}
<section style={styles.hero}>
  {/* Left Side - Text */}
  <div style={styles.heroContent}>
    <h1 style={styles.heroHeading}>
      Plan Smart.<br />
      Learn Better.<br />
      <span style={styles.highlight}>Track Progress.</span>
    </h1>
    <p style={styles.heroText}>
      Organize your studies, stay on track, and achieve your goals effortlessly.
    </p>
    <Link to="/planner" style={styles.ctaBtn}>
  Start Planning
</Link>
  </div>

  {/* Right Side - Image */}
  <div style={styles.heroImgWrapper}>
    <img
      style={styles.heroImg}
      src={heroImg}
      alt="Study Planner Illustration"
    />
  </div>
</section>

      {/* About Section */}
      <section style={styles.about}>
        <h2 style={styles.aboutHeading}>About SmartStudy</h2>
        <p>
          SmartStudy helps you plan your study schedule, track your progress, and stay productive.
          With a clean interface and insightful analytics, learning becomes smarter and more effective.
        </p>
      </section>

      {/* Footer */}
      <footer style={styles.footer}>
        <p>© 2025 SmartStudy Planner | Designed by Ami</p>
      </footer>
    </div>



  );
}