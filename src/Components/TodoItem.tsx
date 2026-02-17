/**
 * TodoItem.tsx — composant représentant une tâche (checkbox, texte, badge, suppression)
 */
import { Trash } from "lucide-react"

// niveaux supportés
type Priority = "Urgente" | "Moyenne" | "Basse"

// forme d'une tâche
type Todo = {
  id: number,
  text: string,
  priority : Priority
}

type Props = {
    todo: Todo,
    onDelete: () => void, // callback pour suppression individuelle
    isSelected: boolean, // état de la checkbox
    onToggleSelected: (id: number) => void // toggle pour la sélection
}

const TodoItem = ({todo, onDelete, isSelected, onToggleSelected}: Props ) => {
    return (
        <li className="p-2 md:p-3">
            <div className="flex justify-between items-center flex-col sm:flex-row gap-2 sm:gap-0">
                <div className="flex items-center gap-2 w-full sm:w-auto flex-wrap">
                    {/* Checkbox : sélection pour l'action "Finir la sélection" */}
                    <input 
                        type="checkbox" 
                        checked={isSelected}  
                        onChange={()=>onToggleSelected(todo.id)}
                        className="checkbox checkbox-neutral checkbox-sm" 
                    />
                    <span className="text-sm md:text-base font-bold ">
                        <span className="">{todo.text}</span>
                    </span>
                    <span className={`badge badge-xs md:badge-sm badge-soft 
                        ${todo.priority === 'Urgente' ? 'badge-error' : (todo.priority === 'Moyenne' ? 'badge-warning' : 'badge-success') } `}>
                        {todo.priority}
                    </span>
                </div>
                <button onClick={onDelete} className="btn btn-xs md:btn-sm btn-error btn-soft w-full sm:w-auto">
                    <Trash className="w-3 h-3 md:w-4 md:h-4" />
                </button>
            </div>
        </li>
    )
}

export default TodoItem