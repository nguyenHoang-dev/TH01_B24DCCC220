import React, { useState } from 'react';



function App() {
    const [tasks, setTasks] = useState([]);
    const [input, setInput] = useState("");

    const AddClick = () => {
        if (input.trim() !== "") {
            setTasks([...tasks, input]);
            setInput("");
        }
    };

    constDeleteTask = (index) => {
        const newTasks = tasks.filter((_, i) => i !== index);
        setTasks(newTasks);
    };

    return (
        <div>
            <h2>To-do List</h2>
            <input
                type="text"
                placeholder="Nhập công việc"
                value={input}
                onChange={(e) => setInput(e.target.value)}
            />

            <button style={{backgroundColor: "sliver", padding:"5px"}}
            onClick={AddClick}>Thêm</button>

            <ul>
                {tasks.map((task, index) => (
                    <li key={index}>
                        {task}{" "}
                        <button onClick={() => DeleteTask(index)}>Xóa</button>
                    </li>
                ))}
            </ul>
        </div>
    );
 };
export default App;