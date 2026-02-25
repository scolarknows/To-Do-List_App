function ToDoItem({ task, index, deleteTask, addTask, moveTaskUp, moveTaskDown, toggleTask }) {
    return (
        <li key={task.id}>
            <span className='text'
                style={{
                    textDecoration: task.completed
                        ? "line-through" : "none"
                }}>
                {task.text}
            </span>

            <button
                className='delete-button'
                onClick={() => deleteTask(task.id)}
            >
                Delete
            </button>

            <button
                className='move-button'
                onClick={() => moveTaskUp(index)}
            >
                UP
            </button>

            <button
                className='move-button'
                onClick={() => moveTaskDown(index)}
            >
                DOWN
            </button>

            <button
                className='toggle-task-button'
                onClick={() => toggleTask(task.id)}
            >
                ToggleTask
            </button>
        </li>
    );
}
export default ToDoItem;