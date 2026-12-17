
import { Calendar, EllipsisVertical, ListChecks } from 'lucide-react'
import styles from './header.module.css'

type HeaderProps = {
 pendingTasks: number;
}

export function Header({ pendingTasks }: HeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.content}>
          <h1 className={styles.title}>Minhas Tarefas</h1>
          <span><EllipsisVertical size={20} /></span>
      </div>

      <div className={styles.content}>
        <div className={styles.info}>
          <span className ={styles.row}> <Calendar />
            Dom, 17 de nov de 202
          </span>
          <span> </span>
          <span> {pendingTasks} tarefas</span>
        </div>
      
      <div className={styles.row}>
        <span className={styles.row}>
          <ListChecks />
            Todas as Tarefas
        </span>
      </div>
      </div>
    </header>
  )
}