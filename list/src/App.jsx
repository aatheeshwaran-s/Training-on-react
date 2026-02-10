import React, { useState } from "react";

function TodoList() {
  const [newTask, setNewTask] = useState("");
  const [showOptions, setShowOptions] = useState(false);
  const [taskToAdd, setTaskToAdd] = useState("");

  // Separate task lists for each category
  const [planTasks, setPlanTasks] = useState([]);
  const [developTasks, setDevelopTasks] = useState([]);
  const [testTasks, setTestTasks] = useState([]);
  const [deployTasks, setDeployTasks] = useState([]);

  // When Add clicked: show options if input not empty
  const handleAddClick = () => {
    if (newTask.trim() === "") return;
    setTaskToAdd(newTask.trim());
    setShowOptions(true);
    setNewTask("");
  };
  const addTaskToCategory = (category) => {
    switch (category) {
      case "plan":
        setPlanTasks([...planTasks, taskToAdd]);
        break;
      case "develop":
        setDevelopTasks([...developTasks, taskToAdd]);
        break;
      case "test":
        setTestTasks([...testTasks, taskToAdd]);
        break;
      case "deploy":
        setDeployTasks([...deployTasks, taskToAdd]);
        break;
      default:
        break;
    }
    setShowOptions(false);
    setTaskToAdd("");
  };
const renderTasks = (tasks) =>
    tasks.length === 0 ? (
      <em style={{ color: "#777" }}>No tasks</em>
    ) : (
      tasks.map((task, i) => (
        <div key={i} style={{ padding: "4px 0", borderBottom: "1px solid #ccc" }}>
          {task}
        </div>
      ))
    );

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "auto" }}>
      <h2>List</h2>
      <input
        type="text"
        value={newTask}
        placeholder="Enter task"
        onChange={(e) => setNewTask(e.target.value)}
        style={{ width: "70%" }}
      />
      <button onClick={handleAddClick} style={{ marginLeft: "10px" }}>
        Add
      </button>
      {showOptions && (
        <div style={{ marginTop: "15px" }}>
          <span style={{ marginRight: "10px" }}>Choose category:</span>
          <button onClick={() => addTaskToCategory("plan")} style={{ marginRight: "5px" }}>
            plan
          </button>
          <button onClick={() => addTaskToCategory("develop")} style={{ marginRight: "5px" }}>
            develop
          </button>
          <button onClick={() => addTaskToCategory("test")} style={{ marginRight: "5px" }}>
            test
          </button>
          <button onClick={() => addTaskToCategory("deploy")} style={{ marginRight: "5px" }}>
            deploy
          </button>
        </div>
      )}

      <table
        border="1"
        style={{ marginTop: "20px", width: "100%", borderCollapse: "collapse" }}
      >
        <thead>
          <tr>
            <th style={{ width: "25%" }}>planning</th>
            <th style={{ width: "25%" }}>developing</th>
            <th style={{ width: "25%" }}>testing</th>
            <th style={{ width: "25%" }}>deploy</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={{ verticalAlign: "top", padding: "10px" }}>
              {renderTasks(planTasks)}
            </td>
            <td style={{ verticalAlign: "top", padding: "10px" }}>
              {renderTasks(developTasks)}
            </td>
            <td style={{ verticalAlign: "top", padding: "10px" }}>
              {renderTasks(testTasks)}
            </td>
            <td style={{ verticalAlign: "top", padding: "10px" }}>
              {renderTasks(deployTasks)}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default TodoList;
