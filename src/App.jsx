
import { useEffect, useState } from 'react'
import styles from './App.module.css'

const STORAGE_KEY = 'task-manager-tasks'

function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      const savedTasks = localStorage.getItem(STORAGE_KEY)
      const parsedTasks = savedTasks ? JSON.parse(savedTasks) : []

      return Array.isArray(parsedTasks) ? parsedTasks : []
    } catch {
      return []
    }
  })

  const [taskTitle, setTaskTitle] = useState('')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  function handleAddTask(event) {
    event.preventDefault()

    const trimmedTitle = taskTitle.trim()

    if (!trimmedTitle) return

    const newTask = {
      id: crypto.randomUUID(),
      title: trimmedTitle,
      completed: false,
    }

    setTasks((currentTasks) => [...currentTasks, newTask])
    setTaskTitle('')
  }

  function handleToggleTask(taskId) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId
          ? { ...task, completed: !task.completed }
          : task,
      ),
    )
  }

  function handleDeleteTask(taskId) {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId),
    )
  }

  return (
    <main className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Task Manager</h1>
        <p className={styles.subtitle}>
          Organize your tasks and stay productive.
        </p>
      </header>

      <form className={styles.form} onSubmit={handleAddTask}>
        <label className={styles.srOnly} htmlFor="task-title">
          Task name
        </label>

        <input
          id="task-title"
          className={styles.input}
          type="text"
          placeholder="Enter a new task..."
          value={taskTitle}
          onChange={(event) => setTaskTitle(event.target.value)}
        />

        <button className={styles.addButton} type="submit">
          Add task
        </button>
      </form>

      <p className={styles.taskCount}>
        Total tasks: {tasks.length}
      </p>

      {tasks.length === 0 ? (
        <p className={styles.emptyMessage}>
          No tasks yet. Add your first task!
        </p>
      ) : (
        <ul className={styles.list}>
          {tasks.map((task) => (
            <li className={styles.task} key={task.id}>
              <label className={styles.taskLabel}>
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => handleToggleTask(task.id)}
                />

                <span
                  className={
                    task.completed
                      ? `${styles.taskText} ${styles.completed}`
                      : styles.taskText
                  }
                >
                  {task.title}
                </span>
              </label>

              <button
                className={styles.deleteButton}
                type="button"
                onClick={() => handleDeleteTask(task.id)}
                aria-label={`Delete ${task.title}`}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}

export default App
