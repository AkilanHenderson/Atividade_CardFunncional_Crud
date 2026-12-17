import { Check, Pencil, Trash } from 'lucide-react';
import styles from './taskitem.module.css'
import type { Task } from "../types/Tasks";
import { useState, type FormEvent } from 'react';

type TaskItemProps = {
    task:Task
    onToggleTask?: (id: string) => void;
    onDeleteTask?: (id: string) => void;
    onEditTask?: (id: string, newTitle: string) => void;
}
export function TaskItem({task, onToggleTask, onDeleteTask, onEditTask}: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(task.title);

  function handleEditTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (editedTitle.trim() === "") return;

    onEditTask?.(task.id, editedTitle);
    setIsEditing(false);
  }
  
  function editCancel() {
    setIsEditing(false);
    setEditedTitle(task.title);
  }

  return (

     <div className={`${styles.task} ${task.isCompleted ? styles.completed : ''}`} >
      {isEditing ? (
        <form  className={styles.editform} onSubmit={handleEditTask}>
          <input className={styles.editinput} type="text" value={editedTitle} 
          onChange={(e) => setEditedTitle(e.target.value)}
          autoFocus />
          <div className={styles.editbuttons}>
          <button className={styles.editbutton}>Salvar</button>
          <button className={styles.editbutton} onClick={editCancel}>Cancelar</button>
          </div>
        </form>
      ):(
          <>
       <div className={styles.content}>
        <p className={styles.title}>{task.title}</p>
        <span className={styles.time}>{task.time}</span>
       </div>
       <div className={styles.botao_actions}>
        <button className={styles.iconbutton} onClick={() => setIsEditing(true)}><Pencil  size={16}/></button>

        <button className={styles.iconbutton} onClick={()=> onDeleteTask?.(task.id)}><Trash  size={16}/></button>
        <button
        className={styles.checkbutton}
        onClick={()=> onToggleTask?.(task.id)} 
        >
          {task.isCompleted && <Check color='ffffff' size={14} />}
        </button>
       </div>
       </>
      )}
     </div>
  )
}