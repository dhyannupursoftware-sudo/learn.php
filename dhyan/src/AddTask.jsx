import { useState } from "react";

export default function AddTask({ onAddTask }) {
  const [text, setText] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!text.trim()) return;
    onAddTask(text);
    setText("");
  }

  return (
    <form onSubmit={handleSubmit} >
      <input
        type="text"
        placeholder="Enter task..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{}}
      />
      <button style={styles}>
        Add
      </button>
    </form>
  );
}

const styles = {
  form: {
    marginBottom: "20px",
  },
  input: {
    padding: "8px",
    width: "70%",
    marginRight: "8px",
  },
  button: {
    padding: "8px 12px",
    width:"60px",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
};
