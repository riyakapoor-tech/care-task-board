function Input({
  handleChange,
  task,
  date,
  patient,
  setTask,
  setDate,
  setPatient,
}) {
  return (
    <div className="cont">
      <input
        type="text"
        placeholder="Add Patient Task"
        onChange={(e) => setTask(e.target.value)}
        value={task}
      ></input>
      <input
        type="text"
        placeholder="Enter Patient Name"
        value={patient}
        onChange={(e) => setPatient(e.target.value)}
      ></input>

      <input
        type="date"
        onChange={(e) => setDate(e.target.value)}
        value={date}
      ></input>
      <button onClick={handleChange} className="btn btn-success">
        ADD TASK
      </button>
    </div>
  );
}
export default Input;
