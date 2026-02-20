import { useState } from "react";
//todo app
const initialTodos = [
  { id: 1, text: "Learn React Basics", category: "study", done: true, priority: "high" },
  { id: 2, text: "Practice CSS Styling", category: "study", done: false, priority: "medium" },
  { id: 3, text: "Build a Project", category: "work", done: false, priority: "high" },
  { id: 4, text: "Morning Exercise", category: "health", done: false, priority: "low" },
];

const CATEGORIES = [
  { id: "all",    label: "All",     emoji: "📋" },
  { id: "work",   label: "Work",    emoji: "💼" },
  { id: "study",  label: "Study",   emoji: "📚" },
  { id: "health", label: "Health",  emoji: "💪" },
  { id: "other",  label: "Other",   emoji: "✨" },
];

const PRIORITIES = [
  { id: "high",   label: "High",   color: "#ef4444" },
  { id: "medium", label: "Medium", color: "#f59e0b" },
  { id: "low",    label: "Low",    color: "#22c55e" },
];

export default function TodoApp() {
  const [dark, setDark] = useState(true);
  const [todos, setTodos] = useState(initialTodos);
  const [input, setInput] = useState("");
  const [category, setCategory] = useState("other");
  const [priority, setPriority] = useState("medium");
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const t = dark
    ? {
        bg:        "#0f0f13",
        surface:   "#1a1a24",
        card:      "#22222f",
        border:    "#2e2e40",
        text:      "#f0eefc",
        muted:     "#7a78a0",
        accent:    "#7c6af5",
        accentHov: "#6b58e8",
        inputBg:   "#16161f",
        badge:     "#2a2a3d",
      }
    : {
        bg:        "#f4f3ff",
        surface:   "#ffffff",
        card:      "#fafafa",
        border:    "#e4e2f8",
        text:      "#1a1830",
        muted:     "#8e8aaa",
        accent:    "#7c6af5",
        accentHov: "#6b58e8",
        inputBg:   "#eeedf8",
        badge:     "#ede9ff",
      };

  const filtered = todos.filter((td) => {
    const matchCat = filter === "all" || td.category === filter;
    const matchSearch = td.text.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const done  = todos.filter((t) => t.done).length;
  const total = todos.length;
  const pct   = total ? Math.round((done / total) * 100) : 0;

  function addTodo() {
    if (!input.trim()) return;
    setTodos([
      ...todos,
      { id: Date.now(), text: input.trim(), category, priority, done: false },
    ]);
    setInput("");
  }

  function toggle(id) {
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  function remove(id) {
    setTodos(todos.filter((t) => t.id !== id));
  }

  function clearDone() {
    setTodos(todos.filter((t) => !t.done));
  }

  const prioColor = (p) => PRIORITIES.find((x) => x.id === p)?.color || "#888";

  const s = {
    wrap: {
      minHeight: "100vh",
      background: t.bg,
      display: "flex",
      justifyContent: "center",
      alignItems: "flex-start",
      padding: "40px 16px 80px",
      transition: "background .3s",
      fontFamily: "'Segoe UI', system-ui, sans-serif",
    },
    app: { width: "100%", maxWidth: 520 },
    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 28,
    },
    logo: {
      fontSize: 26,
      fontWeight: 800,
      color: t.text,
      letterSpacing: -1,
    },
    logoSpan: { color: t.accent },
    themeBtn: {
      background: t.surface,
      border: `1.5px solid ${t.border}`,
      borderRadius: 50,
      width: 44,
      height: 44,
      fontSize: 20,
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: t.text,
    },
    progressCard: {
      background: t.surface,
      border: `1.5px solid ${t.border}`,
      borderRadius: 18,
      padding: "20px 22px",
      marginBottom: 20,
    },
    progressRow: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 12,
    },
    progressLabel: { color: t.muted, fontSize: 13, fontWeight: 600 },
    progressPct: { color: t.accent, fontSize: 22, fontWeight: 800 },
    progressBar: {
      height: 8,
      background: t.border,
      borderRadius: 99,
      overflow: "hidden",
    },
    progressFill: {
      height: "100%",
      width: `${pct}%`,
      background: `linear-gradient(90deg, ${t.accent}, #a78bfa)`,
      borderRadius: 99,
      transition: "width .4s ease",
    },
    inputCard: {
      background: t.surface,
      border: `1.5px solid ${t.border}`,
      borderRadius: 18,
      padding: "20px 22px",
      marginBottom: 16,
    },
    inputRow: { display: "flex", gap: 10, marginBottom: 14 },
    input: {
      flex: 1,
      background: t.inputBg,
      border: `1.5px solid ${t.border}`,
      borderRadius: 12,
      padding: "11px 16px",
      fontSize: 15,
      color: t.text,
      outline: "none",
    },
    addBtn: {
      background: t.accent,
      color: "#fff",
      border: "none",
      borderRadius: 12,
      padding: "11px 22px",
      fontSize: 15,
      fontWeight: 700,
      cursor: "pointer",
    },
    optRow: { display: "flex", gap: 10, flexWrap: "wrap" },
    select: {
      background: t.inputBg,
      border: `1.5px solid ${t.border}`,
      borderRadius: 10,
      padding: "8px 12px",
      fontSize: 13,
      color: t.text,
      cursor: "pointer",
      outline: "none",
      flex: 1,
    },
    searchRow: { marginBottom: 14 },
    searchInput: {
      width: "100%",
      background: t.surface,
      border: `1.5px solid ${t.border}`,
      borderRadius: 12,
      padding: "11px 16px",
      fontSize: 14,
      color: t.text,
      outline: "none",
      boxSizing: "border-box",
    },
    filterRow: { display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" },
    filterBtn: (active) => ({
      background: active ? t.accent : t.surface,
      color:      active ? "#fff"   : t.muted,
      border: `1.5px solid ${active ? t.accent : t.border}`,
      borderRadius: 10,
      padding: "7px 14px",
      fontSize: 13,
      fontWeight: 600,
      cursor: "pointer",
    }),
    list: { display: "flex", flexDirection: "column", gap: 10 },
    item: (done) => ({
      background: t.card,
      border: `1.5px solid ${t.border}`,
      borderRadius: 14,
      padding: "14px 16px",
      display: "flex",
      alignItems: "center",
      gap: 12,
      opacity: done ? 0.6 : 1,
    }),
    checkbox: (done) => ({
      width: 22,
      height: 22,
      borderRadius: 7,
      border: `2px solid ${done ? t.accent : t.border}`,
      background: done ? t.accent : "transparent",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      flexShrink: 0,
      fontSize: 12,
      color: "#fff",
    }),
    itemText: (done) => ({
      flex: 1,
      fontSize: 15,
      color: t.text,
      textDecoration: done ? "line-through" : "none",
      opacity: done ? 0.6 : 1,
    }),
    badge: (color) => ({
      background: `${color}22`,
      color: color,
      border: `1px solid ${color}44`,
      borderRadius: 7,
      padding: "2px 9px",
      fontSize: 11,
      fontWeight: 700,
      flexShrink: 0,
    }),
    catBadge: {
      background: t.badge,
      color: t.muted,
      borderRadius: 7,
      padding: "2px 9px",
      fontSize: 11,
      fontWeight: 600,
      flexShrink: 0,
    },
    delBtn: {
      background: "transparent",
      border: "none",
      color: t.muted,
      fontSize: 20,
      cursor: "pointer",
      padding: "2px 6px",
      borderRadius: 7,
      flexShrink: 0,
    },
    footer: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginTop: 20,
      padding: "0 4px",
    },
    footerText: { color: t.muted, fontSize: 13 },
    clearBtn: {
      background: "transparent",
      border: `1px solid ${t.border}`,
      borderRadius: 8,
      padding: "6px 14px",
      fontSize: 13,
      color: t.muted,
      cursor: "pointer",
    },
    empty: {
      textAlign: "center",
      padding: "50px 0",
      color: t.muted,
      fontSize: 15,
    },
    emptyIcon: { fontSize: 40, marginBottom: 10 },
  };

  return (
    <div style={s.wrap}>
      <div style={s.app}>

        {/* HEADER */}
        <div style={s.header}>
          <div style={s.logo}>
            Task<span style={s.logoSpan}>Flow</span>
          </div>
          <button style={s.themeBtn} onClick={() => setDark(!dark)}>
            {dark ? "☀️" : "🌙"}
          </button>
        </div>

        {/* PROGRESS */}
        <div style={s.progressCard}>
          <div style={s.progressRow}>
            <span style={s.progressLabel}>{done} of {total} tasks done</span>
            <span style={s.progressPct}>{pct}%</span>
          </div>
          <div style={s.progressBar}>
            <div style={s.progressFill} />
          </div>
        </div>

        {/* ADD TASK */}
        <div style={s.inputCard}>
          <div style={s.inputRow}>
            <input
              style={s.input}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addTodo()}
              placeholder="Add a new task..."
            />
            <button style={s.addBtn} onClick={addTodo}>
              + Add
            </button>
          </div>
          <div style={s.optRow}>
            <select
              style={s.select}
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {CATEGORIES.filter((c) => c.id !== "all").map((c) => (
                <option key={c.id} value={c.id}>
                  {c.emoji} {c.label}
                </option>
              ))}
            </select>
            <select
              style={s.select}
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              {PRIORITIES.map((p) => (
                <option key={p.id} value={p.id}>
                  🔥 {p.label} Priority
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* SEARCH */}
        <div style={s.searchRow}>
          <input
            style={s.searchInput}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="🔍 Search tasks..."
          />
        </div>

        {/* FILTER TABS */}
        <div style={s.filterRow}>
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              style={s.filterBtn(filter === c.id)}
              onClick={() => setFilter(c.id)}
            >
              {c.emoji} {c.label}
            </button>
          ))}
        </div>

        {/* TASK LIST */}
        <div style={s.list}>
          {filtered.length === 0 ? (
            <div style={s.empty}>
              <div style={s.emptyIcon}>🎉</div>
              <div>No tasks found!</div>
            </div>
          ) : (
            filtered.map((todo) => {
              const cat = CATEGORIES.find((c) => c.id === todo.category);
              return (
                <div key={todo.id} style={s.item(todo.done)}>
                  <div
                    style={s.checkbox(todo.done)}
                    onClick={() => toggle(todo.id)}
                  >
                    {todo.done && "✓"}
                  </div>
                  <span style={s.itemText(todo.done)}>{todo.text}</span>
                  <span style={s.catBadge}>{cat?.emoji} {cat?.label}</span>
                  <span style={s.badge(prioColor(todo.priority))}>
                    {todo.priority}
                  </span>
                  <button style={s.delBtn} onClick={() => remove(todo.id)}>×</button>
                </div>
              );
            })
          )}
        </div>

        {/* FOOTER */}
        {todos.some((t) => t.done) && (
          <div style={s.footer}>
            <span style={s.footerText}>{done} task{done > 1 ? "s" : ""} completed</span>
            <button style={s.clearBtn} onClick={clearDone}>Clear Done</button>
          </div>
        )}

      </div>
    </div>
  );
}