import { useState, useEffect } from 'react';
import ToDoList from './components/ToDoList'
import ToDoInput from './components/ToDoInput';

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  function addTask(text) {
    if (text.trim() !== "") {
      setTasks(prev => [
        ...prev,
        {
          id: Date.now(),
          text,
          completed: false
        }
      ])
    }
  }

  function deleteTask(id) {
    setTasks(prev => prev.filter(task => task.id !== id));
  }

  function moveTaskUp(index) {
    setTasks(prev => {
      if (index > 0) {
        const updatedTasks = [...prev];
        [updatedTasks[index], updatedTasks[index - 1]] =
          [updatedTasks[index - 1], updatedTasks[index]];
        return updatedTasks;
      }
      return prev;
    })

  }

  function moveTaskDown(index) {
    setTasks(prev => {
      if (index < prev.length - 1) {
        const updatedTasks = [...prev];
        [updatedTasks[index], updatedTasks[index + 1]] =
          [updatedTasks[index + 1], updatedTasks[index]];
        return updatedTasks;
      }
      return prev;
    })
  }

  function toggleTask(id) {
    setTasks(prev =>
      prev.map(task => task.id === id
        ? { ...task, completed: !task.completed }
        : task
      )
    )
  }

  return (
    <div className='app'>
      <h1>To-Do-List</h1>

      <ToDoInput addTask={addTask} />
      <ToDoList
        tasks={tasks}
        deleteTask={deleteTask}
        moveTaskUp={moveTaskUp}
        moveTaskDown={moveTaskDown}
        toggleTask={toggleTask}
      />
    </div>
  )
}

export default App
