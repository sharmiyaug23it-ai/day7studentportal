import React, { useState, useEffect, createContext, useContext } from "react";

const ThemeContext = createContext();

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", dept: "", year: "" });
  const [feedback, setFeedback] = useState({ good: 0, avg: 0, bad: 0 });
  const [time, setTime] = useState(new Date());

  // Live Clock
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Theme (Light/Dark)
  const [theme, setTheme] = useState("light");

  const addStudent = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.dept || !form.year) {
      alert("All fields are required!");
      return;
    }
    setStudents([...students, form]);
    setForm({ name: "", email: "", dept: "", year: "" });
    alert("Registration Successful ✅");
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <div className={theme === "light" ? "light-mode" : "dark-mode"}>
        <header>
          <h1>🎓 Student Portal</h1>
          <p>{time.toLocaleTimeString()}</p>
          <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
            Toggle {theme === "light" ? "Dark" : "Light"} Mode
          </button>
        </header>

        {/* Student Registration */}
        <section className="card">
          <h2>📌 Student Registration</h2>
          <form onSubmit={addStudent}>
            <input
              type="text"
              placeholder="Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <input
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <input
              type="text"
              placeholder="Department"
              value={form.dept}
              onChange={(e) => setForm({ ...form, dept: e.target.value })}
            />
            <input
              type="text"
              placeholder="Year"
              value={form.year}
              onChange={(e) => setForm({ ...form, year: e.target.value })}
            />
            <button type="submit">Register</button>
          </form>

          <h3>📋 Registered Students</h3>
          <ul>
            {students.map((s, i) => (
              <li key={i}>
                {s.name} ({s.year}, {s.dept}) – {s.email}
              </li>
            ))}
          </ul>
        </section>

        {/* Feedback Collector */}
        <section className="card">
          <h2>⭐ Feedback Collector</h2>
          <button onClick={() => setFeedback({ ...feedback, good: feedback.good + 1 })}>Good</button>
          <button onClick={() => setFeedback({ ...feedback, avg: feedback.avg + 1 })}>Average</button>
          <button onClick={() => setFeedback({ ...feedback, bad: feedback.bad + 1 })}>Bad</button>
          <p>
            Good: {feedback.good} | Average: {feedback.avg} | Bad: {feedback.bad}
          </p>
        </section>
      </div>
    </ThemeContext.Provider>
  );
}

export default App;

