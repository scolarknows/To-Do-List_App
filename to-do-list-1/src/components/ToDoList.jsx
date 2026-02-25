import ToDoItem from "./TodoItem";

function ToDoList({ tasks, deleteTask, moveTaskUp, moveTaskDown, toggleTask }) {
    return (
        <ol>
            {tasks.map((task, index) => (
                <ToDoItem
                    key={task.id}
                    task={task}
                    index={index}
                    deleteTask={deleteTask}
                    moveTaskUp={moveTaskUp}
                    moveTaskDown={moveTaskDown}
                    toggleTask={toggleTask} />
            ))}
        </ol>
    )

}
export default ToDoList;


