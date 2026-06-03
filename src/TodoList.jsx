import { useState, useEffect } from "react";

export default function TodoList() {
  const [todos, setTodos] = useState(() => {
  const savedTodos = localStorage.getItem("todos");
  return savedTodos ? JSON.parse(savedTodos) : [];
});
  const [inputText, setInputText] = useState("");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  function handleTambah() {
    if (inputText.trim() === "") {
      alert("Tugas tidak boleh kosong!");
      return;
    }
    const todoBaruObj = {
      id: Date.now(),
      text: inputText,
      selesai: false,
    };
    setTodos([...todos, todoBaruObj]);
    setInputText("");
  }

  function handleToggle(id) {
    const updatedTodos = todos.map((todo) => {
      if (todo.id === id) {
        return { ...todo, selesai: !todo.selesai };
      }
      return todo;
    });
    setTodos(updatedTodos);
  }

  function handleHapus(id) {
    const filteredTodos = todos.filter((todo) => todo.id !== id);
    setTodos(filteredTodos);
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") {
      handleTambah();
    }
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.judul}>📝 Todo List</h1>

      <div style={styles.inputArea}>
        <input
          type="text"
          placeholder="Masukkan tugas baru..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={handleKeyDown}
          style={styles.input}
        />
        <button onClick={handleTambah} style={styles.tombolTambah}>
          Tambah
        </button>
      </div>

      <p style={styles.info}>
        Total: {todos.length} tugas | Selesai:{" "}
        {todos.filter((t) => t.selesai).length}
      </p>

      {todos.length === 0 ? (
        <p style={styles.kosong}>Belum ada tugas. Tambahkan sekarang!</p>
      ) : (
        <ul style={styles.daftarList}>
          {todos.map((todo) => (
            <li key={todo.id} style={styles.itemTodo}>
              <input
                type="checkbox"
                checked={todo.selesai}
                onChange={() => handleToggle(todo.id)}
                style={styles.checkbox}
              />
              <span
                style={{
                  ...styles.teksItem,
                  textDecoration: todo.selesai ? "line-through" : "none",
                  color: todo.selesai ? "#999" : "#333",
                }}
              >
                {todo.text}
              </span>
              <button
                onClick={() => handleHapus(todo.id)}
                style={styles.tombolHapus}
              >
                Hapus
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "500px",
    margin: "40px auto",
    padding: "24px",
    backgroundColor: "#ffffff",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
    fontFamily: "Arial, sans-serif",
  },
  judul: {
    textAlign: "center",
    color: "#2c3e50",
    marginBottom: "20px",
  },
  inputArea: {
    display: "flex",
    gap: "8px",
    marginBottom: "12px",
  },
  input: {
    flex: 1,
    padding: "10px",
    fontSize: "14px",
    border: "1px solid #ccc",
    borderRadius: "4px",
    outline: "none",
  },
  tombolTambah: {
    padding: "10px 16px",
    backgroundColor: "#3498db",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "14px",
  },
  info: {
    fontSize: "13px",
    color: "#777",
    marginBottom: "12px",
  },
  kosong: {
    textAlign: "center",
    color: "#aaa",
    fontStyle: "italic",
  },
  daftarList: {
    listStyle: "none",
    padding: 0,
    margin: 0,
  },
  itemTodo: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "10px",
    marginBottom: "8px",
    backgroundColor: "#f9f9f9",
    borderRadius: "4px",
    border: "1px solid #eee",
  },
  checkbox: {
    width: "16px",
    height: "16px",
    cursor: "pointer",
  },
  teksItem: {
    flex: 1,
    fontSize: "14px",
  },
  tombolHapus: {
    padding: "6px 10px",
    backgroundColor: "#e74c3c",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "12px",
  },
};