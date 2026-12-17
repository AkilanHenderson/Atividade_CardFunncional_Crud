import { TaskItem } from "../TaskItem/taskitem";
import styles from "./tasklist.module.css";
import type { Task } from "../types/Tasks";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { taskSchema, type TaskFormData } from "../types/schema";

type TaskListProps = {
  tasks: Task[];
  onAddTask: (title: string) => void;
  onToggleTask?: (id: string) => void;
  onDeleteTask?: (id: string) => void;
  onEditTask?: (id: string, newTitle: string) => void;
};

export function TaskList({ tasks, onAddTask, onToggleTask, onDeleteTask, onEditTask }: TaskListProps) {
  const {register, handleSubmit, reset, formState : {errors}} = useForm<TaskFormData>({
    resolver:zodResolver(taskSchema),
    defaultValues: {
      title: ""
    }
  })
  
  function handleAddTask(dados: TaskFormData) {
    onAddTask(dados.title);
    reset();
  }

  return (

    <section className={styles.tasklist}>
      <div className={styles.column}>

        <form className={styles.form} onSubmit={handleSubmit(handleAddTask)}>
         <input
          className={styles.input}
          type="text"
          placeholder="Adicione uma nova tarefa"
          {...register("title")}
          />
           <button className={styles.button} type="submit">
          Adicionar
        </button>
          {errors.title && <span className={styles.error}>{errors.title.message}</span>}
      </form>

      </div>
      

      <section className={styles.list}>
        {tasks.length === 0 ? (
          <div className={styles.empty}>
            <h3>Nenhuma tarefa ainda</h3>
            <p>Escreva no campo acima para começar</p>
          </div>
        ) : (
          tasks.map((task, index) => (
            <TaskItem
              key={index}
              onToggleTask={onToggleTask}
              onDeleteTask={onDeleteTask} 
              onEditTask={onEditTask}
              task={task}
            />
          ))
        )}
      </section>
    </section>
  );
}

