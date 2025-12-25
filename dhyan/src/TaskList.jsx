import { useState } from "react";

export default function TaskList({ tasks, onChangeTask, onDeleteTask }) {
  const [editingTaskId, setEditingTaskId] = useState(null);

  return (
    <div>
      <ul style={styles.list}>
       {tasks.map((task) => (
           <li key={task.id} style={styles.listItem}>
            <label style={{ flex: 1 }}>
              <input
                type="checkbox"
                checked={task.done}
                onChange={(e) =>
                  onChangeTask({ ...task, done: e.target.checked })
                }
              />
              <input
                type="text"
                value={task.text}
                disabled={editingTaskId !== task.id}
                onChange={(e) =>
                  onChangeTask({ ...task, text: e.target.value })
                }
                style={{
                  ...styles.input,
                  backgroundColor:
                    editingTaskId === task.id ? "white" : "#f0f0f0",
                  border:
                    editingTaskId === task.id
                      ? "1px solid #ccc"
                      : "1px solid transparent",
                }}
              />
            </label>

            {editingTaskId === task.id ? (
              <button
                onClick={() => setEditingTaskId(null)}
                style={styles.saveButton}
              >
                Save
              </button>
            ) : (
              <button
                onClick={() => setEditingTaskId(task.id)}
                style={styles.editButton}
              >
                Edit
              </button>
            )}

            <button
              onClick={() => onDeleteTask(task.id)}
              style={styles.deleteButton}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

const styles = {
  list: {
    listStyle: "none",
    padding: 0,
  },
  listItem: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "10px",
  },
  input: {
    marginLeft: "8px",
    padding: "4px",
    width: "340px",
  },
  editButton: {
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    padding: "4px 8px",
    marginRight: "5px",
    cursor: "pointer",
  },
  saveButton: {
    backgroundColor: "#28a745",
    color: "white",
    border: "none",
    padding: "4px 8px",
    marginRight: "5px",
    cursor: "pointer",
  },
  deleteButton: {
    backgroundColor: "#dc3545",
    color: "white",
    border: "none",
    padding: "4px 8px",
    cursor: "pointer",
  },
};
