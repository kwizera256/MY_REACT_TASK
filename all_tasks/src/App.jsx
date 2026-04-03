import { useState } from "react";

function App() {
  // ---------- State ----------
  const [activeTab, setActiveTab] = useState("Welcome");
  const student = "KWIZERA Samuel";
  const course = "Front End development";

  
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [calcResult, setCalcResult] = useState("");

  //Handling message
  const [eventMsg, setEventMsg] = useState("");

  // To-Do List app
  const [taskInput, setTaskInput] = useState("");
  const [tasks, setTasks] = useState([]);

  //unctions 
  const handleClickWelcome = () => {
    alert("WELCOME TO MY FIRST JAVASCRIPT");
  };

  const handleCalculator = () => {
    const number1 = parseFloat(num1);
    const number2 = parseFloat(num2);

    if (isNaN(number1) || isNaN(number2)) {
      setCalcResult("Please enter valid numbers");
      return;
    }

    let result = `The sum is: ${number1 + number2}`;
    result += `<br>The subtraction is: ${number1 - number2}`;
    result += `<br>The multiplication is: ${number1 * number2}`;
    result += number2 !== 0
      ? `<br>The division is: ${number1 / number2}`
      : "<br>Division by zero is not allowed.";

    setCalcResult(result);
  };

  const addTask = () => {
    if (taskInput.trim() === "") return alert("Please enter a task");

    setTasks([
      ...tasks,
      { text: taskInput, completed: false, id: Date.now() }
    ]);
    setTaskInput("");
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const removeTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  
  return (
    <div className="max-w-4xl mx-auto p-4 font-sans">
      <h1 className="text-3xl font-bold mb-4 text-center">All Tasks</h1>

      {/* Tabs */}
      <div className="flex justify-center mb-6 space-x-2">
        {["Welcome","Event","Calculator","Todo"].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded ${
              activeTab === tab ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-700"
            }`}
          >
            {tab === "Event" ? "Event Handling" : tab === "Todo" ? "To-Do List" : tab}
          </button>
        ))}
      </div>

      
      <div>
        {activeTab === "Welcome" && (
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-2" id="head">WELCOME TO MY WEBSITE</h1>
            <button
              onClick={handleClickWelcome}
              className="px-4 py-2 bg-blue-500 text-white rounded mb-2"
            >
              Click
            </button>
            <p id="pop" className="text-lg">
              Welcome, {student} to the {course} course
            </p>
          </div>
        )}

        {activeTab === "Event" && (
          <div className="text-center">
            <h2 className="text-xl font-semibold mb-2">Event Handling</h2>
            <button
              onClick={() => setEventMsg("You clicked the button")}
              className="px-4 py-2 bg-green-500 text-white rounded mb-2"
            >
              Click
            </button>
            <p id="message" className="text-lg">{eventMsg}</p>
          </div>
        )}

        {activeTab === "Calculator" && (
          <div className="text-center">
            <h2 className="text-xl font-semibold mb-2">Simple Calculator</h2>
            <input
              type="number"
              placeholder="Enter first number"
              value={num1}
              onChange={e => setNum1(e.target.value)}
              className="border px-2 py-1 mr-2 rounded"
            />
            <input
              type="number"
              placeholder="Enter second number"
              value={num2}
              onChange={e => setNum2(e.target.value)}
              className="border px-2 py-1 mr-2 rounded"
            />
            <button
              onClick={handleCalculator}
              className="px-4 py-2 bg-purple-500 text-white rounded"
            >
              Calculate
            </button>
            <p
              className="mt-2 text-lg"
              dangerouslySetInnerHTML={{ __html: calcResult }}
            />
          </div>
        )}

        {activeTab === "Todo" && (
          <div className="text-center">
            <h2 className="text-xl font-semibold mb-2">My To-Do List</h2>
            <input
              type="text"
              placeholder="Enter a task"
              value={taskInput}
              onChange={e => setTaskInput(e.target.value)}
              className="border px-2 py-1 mr-2 rounded"
            />
            <button
              onClick={addTask}
              className="px-4 py-2 bg-indigo-500 text-white rounded"
            >
              Add
            </button>
            <ul className="mt-2 list-disc list-inside">
              {tasks.map(task => (
                <li
                  key={task.id}
                  className={`flex justify-between items-center p-1 ${
                    task.completed ? "line-through text-gray-400" : ""
                  }`}
                >
                  <span
                    onClick={() => toggleTask(task.id)}
                    className="cursor-pointer"
                  >
                    {task.text}
                  </span>
                  <button
                    onClick={() => removeTask(task.id)}
                    className="ml-2 text-red-500"
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;