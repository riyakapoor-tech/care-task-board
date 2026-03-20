import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Input from "./components/Input";
import Header from "./components/Header";
import { useState } from "react";

function App() {
  const [taskList, setTaskList] = useState([]);

  const [task, setTask] = useState("");
  const [date, setDate] = useState("");
  const [patient, setPatient] = useState("");
  const handleChange = () => {
    if (!task) return;
    const newTask = {
      task: task,
      date: date,
      patient: patient,
      status: "pending",
    };
    setTaskList([...taskList, newTask]);

    setTask("");
    setDate("");
    setPatient("");
  };
  const markCompleted = (index) => {
    const updated = [...taskList];
    updated[index].status = "completed";
    setTaskList(updated);
  };
  const deleteTask = (index) => {
    const newList = taskList.filter((_, i) => i !== index);
    setTaskList(newList);
  };

  return (
    <>
      <Header></Header>
      <Input
        handleChange={handleChange}
        task={task}
        date={date}
        patient={patient}
        setTask={setTask}
        setDate={setDate}
        setPatient={setPatient}
      ></Input>
      {taskList.length === 0 ? (
        <p className="enjoy">No care tasks scheduled</p>
      ) : (
        <>
          <h3> Pending Tasks</h3>
          {taskList
            .filter((item) => item.status === "pending")
            .map((item, index) => (
              <div key={index} className="todo-row">
                <li>
                  {item.task} | {item.patient} | {item.date}
                </li>
                <button
                  className="btn btn-success"
                  onClick={() => markCompleted(index)}
                >
                  COMPLETE
                </button>

                <button
                  className="btn btn-danger"
                  onClick={() => deleteTask(index)}
                >
                  DELETE
                </button>
              </div>
            ))}
          <h3>Completed Tasks</h3>
          {taskList
            .filter((item) => item.status === "completed")
            .map((item, index) => (
              <div key={index} className="todo-row completed">
                <li>
                  {" "}
                  {item.task} | {item.patient} |{item.date}
                </li>
              </div>
            ))}
        </>
      )}
      ;
    </>
  );
}

export default App;
