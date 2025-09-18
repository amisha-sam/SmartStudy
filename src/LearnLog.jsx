import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getCurrentUserId, fetchNotesByUser, createNote, deleteNoteById } from "./api";
import lightIcon from "./assets/icons8-light-mode-50.png";
import darkIcon from "./assets/icons8-do-not-disturb-ios-48.png";

export default function LearnLog() {
  // Theme state
  const [isDark, setIsDark] = useState(false);

  // Notes state (from backend)
  const [notes, setNotes] = useState([]);
  const [noteTitle, setNoteTitle] = useState("");
  const [noteContent, setNoteContent] = useState("");
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  // Load theme from localStorage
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

  // Load notes from backend
  useEffect(() => {
    const userId = getCurrentUserId();
    (async () => {
      try {
        const data = await fetchNotesByUser(userId);
        setNotes(data);
      } catch (err) {
        console.error("Failed to fetch notes", err);
        setError("Unable to load notes. Check API and CORS.");
      }
    })();
  }, []);

  // Toggle theme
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

  // Add note
  const addNote = async () => {
    if (!noteTitle.trim() || !noteContent.trim()) {
      alert("Please enter both a title and content for the note!");
      return;
    }
    try {
      const userId = getCurrentUserId();
      const created = await createNote({ userId, title: noteTitle, content: noteContent });
      setNotes(prev => [...prev, created]);
      setNoteTitle("");
      setNoteContent("");
    } catch (err) {
      console.error("Failed to create note", err);
      setError("Unable to save note. Verify POST /notes");
    }
  };

  // Delete note
  const deleteNote = async (index) => {
    const note = notes[index];
    try {
      await deleteNoteById(note.id);
      setNotes(prev => prev.filter((_, i) => i !== index));
    } catch (err) {
      console.error("Failed to delete note", err);
      setError("Unable to delete note. Verify DELETE /notes/{id}");
    }
  };

  // Filtered notes
  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(search.toLowerCase())
  );

  // Styles object
  const styles = {
    container: {
      fontFamily: "'Poppins', sans-serif",
      backgroundColor: isDark ? "#1e1e1e" : "#f4f6fc",
      color: isDark ? "#f4f4f4" : "#222",
      minHeight: "100vh",
      margin: 0,
      padding: 0,
      transition: "background 0.3s ease, color 0.3s ease",
      display: "flex",
      flexDirection: "column",
      width: "100%", // ✅ Fixes blank space issue
      overflowX: "hidden", // ✅ Prevents unwanted scrolling
    },
    navbar: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0.8rem 2%",
      height: "60px",
      background: isDark ? "#2b2b2b" : "#f5f7ff",
      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
      position: "sticky",
      top: 0,
      zIndex: 100,
      width: "100%", // ✅ Ensure navbar spans full width
    },
    logo: {
      fontSize: "1.5rem",
      fontWeight: 700,
      color: "#4e7cff",
    },
    navLinks: {
      listStyle: "none",
      display: "flex",
      gap: "1.75rem",
      padding: 0,
      margin: 0,
    },
    navLink: {
      textDecoration: "none",
      color: isDark ? "#fff" : "#222",
      fontWeight: 600,
      padding: "6px 10px",
      borderRadius: "8px",
      transition: "background 0.25s",
    },
    navLinkActive: {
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
    userAccount: {
      display: "flex",
      alignItems: "center",
      gap: "0.75rem",
    },
    userName: {
      fontWeight: 500,
      color: isDark ? "#fff" : "#222", // ✅ Always visible
    },
    userBtn: {
      cursor: "pointer",
      border: "none",
      background: "transparent",
      fontSize: "1rem",
      color: isDark ? "#fff" : "#222", // ✅ Fix for logout visibility
    },
    diaryContainer: {
  width: "100%",
  maxWidth: "1200px",
  margin: "20px auto",
  padding: "25px",
  backgroundColor: isDark ? "#2b2b2b" : "#fff",
  borderRadius: "16px",
  boxShadow: "0 8px 25px rgba(0, 0, 0, 0.15)",
  boxSizing: "border-box",
},
input: {
  width: "100%",
  boxSizing: "border-box",
  padding: "12px 15px",
  borderRadius: "10px",
  border: `1.5px solid ${isDark ? "#3b3b3b" : "#e0e0e0"}`,
  backgroundColor: isDark ? "#333" : "#fff",
  color: isDark ? "#fff" : "#222",
  fontSize: "1rem",
},
textarea: {
  width: "100%",
  boxSizing: "border-box",
  padding: "14px",
  borderRadius: "10px",
  border: `1.5px solid ${isDark ? "#3b3b3b" : "#e0e0e0"}`,
  backgroundColor: isDark ? "#333" : "#fff",
  color: isDark ? "#fff" : "#222",
  minHeight: "180px",
  fontSize: "1rem",
  resize: "none",
},
    saveBtn: {
      padding: "12px 20px",
      fontSize: "1.1rem",
      fontWeight: 600,
      color: "#fff",
      background: "linear-gradient(135deg, #6a5acd, #3b82f6)",
      border: "none",
      borderRadius: "10px",
      cursor: "pointer",
      boxShadow: "0 5px 15px rgba(59, 130, 246, 0.3)",
    },
    searchBar: {
      marginBottom: "20px",
      display: "flex",
      gap: "10px",
    },
    searchInput: {
      flex: 1,
      padding: "12px 15px",
      borderRadius: "10px",
      border: `1.5px solid ${isDark ? "#3b3b3b" : "#e0e0e0"}`,
      backgroundColor: isDark ? "#333" : "#fff",
      color: isDark ? "#fff" : "#222",
      fontSize: "1rem",
    },
    notesList: {
      display: "flex",
      flexDirection: "column",
      gap: "15px",
    },
    noteItem: {
      backgroundColor: isDark ? "#333" : "#f5f5f5",
      color: isDark ? "#fff" : "#222",
      padding: "15px",
      borderRadius: "10px",
      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
      display: "flex",
      flexDirection: "column",
      gap: "8px",
    },
    deleteBtn: {
      alignSelf: "flex-end",
      padding: "6px 12px",
      backgroundColor: "#ef4444",
      color: "#fff",
      border: "none",
      borderRadius: "6px",
      cursor: "pointer",
      fontSize: "0.9rem",
    },
    footer: {
      textAlign: "center",
      padding: "15px",
      backgroundColor: isDark ? "#2b2b2b" : "#f5f7ff",
      color: isDark ? "#f4f4f4" : "#222",
      borderTop: `1px solid ${isDark ? "#3b3b3b" : "#e0e0e0"}`,
      marginTop: "auto",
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
            <li><Link to="/" style={{ textDecoration: "none", color: isDark ? "#fff" : "#000", fontWeight: 400, display: "block", padding: "8px 16px", borderRadius: "6px", transition: "all 0.2s ease" }}>Home</Link></li>
            <li><Link to="/Planner" style={{ textDecoration: "none", color: isDark ? "#fff" : "#000", fontWeight: 400, display: "block", padding: "8px 16px", borderRadius: "6px", transition: "all 0.2s ease" }}>Planner</Link></li>
            <li><Link to="/insight" style={{ textDecoration: "none", color: isDark ? "#fff" : "#000", fontWeight: 400, display: "block", padding: "8px 16px", borderRadius: "6px", transition: "all 0.2s ease" }}>Insights</Link></li>
            <li><Link to="/LearnLog" style={{ textDecoration: "none", color: "#6a5acd", fontWeight: 600, display: "block", padding: "8px 16px", borderRadius: "6px", transition: "all 0.2s ease" }}>LearnLog</Link></li>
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

    {/* Diary Section */}
    <main style={{ display: "flex", justifyContent: "center", width: "100%" }}>
      <section style={{ ...styles.diaryContainer, width: "100%", maxWidth: "900px" }}>
        <h1 style={styles.heading}>My Study Notes</h1>
        <p style={styles.subtitle}>
          Store your important concepts, difficulties, and key points securely
        </p>

        {/* Note Form */}
        <div style={styles.noteForm}>
          <input
            type="text"
            placeholder="Enter topic title (e.g. Java OOPs)"
            value={noteTitle}
            onChange={(e) => setNoteTitle(e.target.value)}
            style={styles.input}
          />
          <textarea
            placeholder="Write your notes, key points, or doubts here..."
            value={noteContent}
            onChange={(e) => setNoteContent(e.target.value)}
            style={styles.textarea}
          ></textarea>
          <button style={styles.saveBtn} onClick={addNote}>
            Save Note
          </button>
        </div>

        {/* Search */}
        <div style={styles.searchBar}>
          <input
            type="text"
            placeholder="Search notes by title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={styles.searchInput}
          />
        </div>

        {/* Notes List */}
        <div style={styles.notesList}>
          {filteredNotes.length === 0 ? (
            <p>No notes found</p>
          ) : (
            filteredNotes.map((note, index) => (
              <div key={index} style={styles.noteItem}>
                <h3>{note.title}</h3>
                <p>{note.content}</p>
                <button
                  style={styles.deleteBtn}
                  onClick={() => deleteNote(index)}
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      </section>
    </main>

    {/* Footer */}
    <footer style={styles.footer}>
      <p>© 2025 SmartStudy Planner | Designed by Ami</p>
    </footer>
  </div>
);
}