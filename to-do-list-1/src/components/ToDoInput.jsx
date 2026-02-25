import React, { useState } from "react";


function ToDoInput({ addTask }) {
    const [input, setInput] = useState("");

    function handleAdd() {
        addTask(input);
        setInput("");
    }

    return <div>
        <input type="text"
            placeholder="Enter a Task..."
            value={input}
            onChange={e => setInput(e.target.value)} />
        <button className="add-button" onClick={handleAdd}>Add</button>
    </div>
}

export default ToDoInput;