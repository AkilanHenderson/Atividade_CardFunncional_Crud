import { Header } from "./components/Header/header";
import styles from './app.module.css'
import { TaskList } from "./components/TaskList/tasklist";
import type { Task } from "./components/types/Tasks";
import { useLocalStorage } from "./hooks/useLocalStorage";

export function App() {
    const [tasks, setTasks] = useLocalStorage<Task[]>("todo:tasks", []);

    function addTask(title: string) {
      const task: Task = {
        id: crypto.randomUUID(),
        title,
        time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
        isCompleted: false,
      };
      setTasks((currentTasks) => [...currentTasks, task]);
    }

    function toogleTask(id: string) {
     setTasks((currentTasks) =>
      currentTasks.map((task) => task.id === id ? 
     { ...task, isCompleted: !task.isCompleted } 
     : task)        
      );
    }

    function deleteTask(id: string) {
      setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id));
    }

    function editTask(id: string, newTitle: string) {
      const newTtile = newTitle.trim();
      if (newTtile === "") return;

      setTasks((currentTasks) =>
        currentTasks.map((task) =>
          task.id === id ? { ...task, title: newTitle } : task
        )
      );
    }

  const pendingTasks = tasks.filter((task) => task.isCompleted === false).length;

  return (
    <>
      <main className={styles.container}>
        <Header pendingTasks={pendingTasks} />
        <TaskList tasks={tasks} onAddTask={addTask} 
        onToggleTask={toogleTask}
        onDeleteTask={deleteTask}
        onEditTask={editTask}
        />

      </main>
    </>
  )
}

