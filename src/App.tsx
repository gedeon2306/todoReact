/**
 * App.tsx
 * Composant principal de l'application TODO.
 * - gère l'état (tâches, filtre, sélection)
 * - persistance via localStorage
 * - opérations : ajouter, supprimer, filtrer, terminer (bulk)
 */

import { useEffect, useState } from "react"
import TodoItem from "./Components/TodoItem";
import NavBar from "./Components/NavBar";
import { Construction, LayersPlus, LayoutList, MousePointer2 } from "lucide-react";

// niveaux de priorité utilisés par les tâches
type Priority = "Urgente" | "Moyenne" | "Basse"

// forme d'une tâche dans l'app
type Todo = {
  id: number,
  text: string,
  priority : Priority
}

function App() {

  // texte saisi par l'utilisateur pour une nouvelle tâche
  const [input, setInput] = useState<string>('');
  // priorité sélectionnée dans le select (valeur par défaut 'Moyenne')
  const [priority, setPriority] = useState<Priority>('Moyenne');

  // récupération initiale des todos depuis localStorage (si présente)
  const savedTodos = localStorage.getItem('todos');
  const initialTodos = savedTodos ? JSON.parse(savedTodos) : [];
  // état principal : liste des tâches
  const [todos, setTodos] = useState<Todo[]>(initialTodos);

  // filtre d'affichage : 'Tous' ou niveau de priorité
  const [filter, setFilter] = useState<Priority | 'Tous'>('Tous')

  // synchro : à chaque modification de `todos`, on met à jour le localStorage
  useEffect(()=> { 
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  // ajoute une nouvelle tâche (préfixe la liste)
  function addTodo(){
    // validation simple : ignorer si le champ est vide
    if(input.trim()==''){
      return
    }

    const newTodo: Todo = {
      id: Date.now(),
      text: input.trim(),
      priority : priority
    }

    const newTodos = [newTodo , ...todos]

    setTodos(newTodos)
    // réinitialiser le formulaire
    setInput('')
    setPriority('Moyenne')
  }

  // application du filtre (Tous ou par priorité)
  let filteredTodos: Todo[] = []

  if(filter === 'Tous'){
    filteredTodos = todos
  } else {
    filteredTodos = todos.filter((todo)=> todo.priority === filter )
  }

  // compte par priorité (utile pour les boutons de filtrage)
  const urgentCount = todos.filter((t)=> t.priority === 'Urgente').length
  const moyenneCount = todos.filter((t)=> t.priority === 'Moyenne').length
  const basseCount = todos.filter((t)=> t.priority === 'Basse').length
  const totalCount = todos.length

  // suppression d'une tâche par id
  function deleteTodo(id:number){
    const newTodos = todos.filter((todo) => todo.id !== id)
    setTodos(newTodos)
  }

  // ensemble des tâches sélectionnées (checkboxes) pour actions en masse
  const [selectedTodos, setSelectedTodos] = useState<Set<number>>(new Set())

  // bascule la sélection d'une tâche (ajout/suppression dans le Set)
  function toggleSelectedTodo(id: number){
    const newSelected = new Set(selectedTodos)
    if(newSelected.has(id)){
      newSelected.delete(id)
    }else{
      newSelected.add(id)
    }

    setSelectedTodos(newSelected)
  }

  // supprime toutes les tâches sélectionnées (action "Finir la sélection")
  function finishSelected(){
    const newTodos = todos.filter((todo)=>{
      if(selectedTodos.has(todo.id)){
        return false
      } else {
        return true
      }
    })

    setTodos(newTodos)
    // réinitialiser la sélection
    setSelectedTodos(new Set())
  }


  return (
    <div>

      <NavBar/>

      <div className="flex justify-center px-4 py-6 md:py-8">
        <div className="w-full md:w-2/3 flex flex-col gap-4 bg-base-300 p-4 md:p-5 rounded-2xl">

          {/* Zone d'ajout : input texte + select priorité + bouton Ajouter */}
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-4">
            <label className="input w-full">
              <span className="label"><LayoutList strokeWidth={0.5} /></span>
              <input type="text"placeholder="Ajouter une tache..." value={input} onChange={(e)=> setInput(e.target.value)} />
            </label>
            <label className="select w-full">
              <span className="label"><MousePointer2 strokeWidth={0.5} /></span>
              <select value={priority} onChange={(e)=> setPriority(e.target.value as Priority)} >
                <option>Urgente</option>
                <option>Moyenne</option>
                <option>Basse</option>
              </select>
            </label>
            <button onClick={addTodo} className="btn btn-primary btn-sm sm:btn-md w-full sm:w-auto">Ajouter <LayersPlus strokeWidth={0.5} /></button>
          </div>

          {/* Barres de filtres + bouton d'action en masse */}
          <div className="space-y-2 flex-1 h-fit">
            <div className="flex flex-col sm:flex-row sm:flex-items-center sm:justify-between gap-2 sm:gap-4">
              <div className="flex flex-wrap gap-2 sm:gap-4">
              <button 
                className={`${filter === 'Tous' ? 'btn btn-neutral' : 'btn btn-soft' } btn-sm sm:btn-md text-xs sm:text-sm`}
                onClick={() => setFilter('Tous')}
              >Tous ({totalCount})</button>
              <button 
                className={`${filter === 'Urgente' ? 'btn btn-neutral' : 'btn btn-soft' } btn-sm sm:btn-md text-xs sm:text-sm`}
                onClick={() => setFilter('Urgente')}
              >Urgente ({urgentCount})</button>
              <button 
                className={`${filter === 'Moyenne' ? 'btn btn-neutral' : 'btn btn-soft' } btn-sm sm:btn-md text-xs sm:text-sm`}
                onClick={() => setFilter('Moyenne')}
              >Moyenne ({moyenneCount})</button>
              <button 
                className={`${filter === 'Basse' ? 'btn btn-neutral' : 'btn btn-soft' } btn-sm sm:btn-md text-xs sm:text-sm`}
                onClick={() => setFilter('Basse')}
              >Basse ({basseCount})</button>
            </div>
            {/* Bouton désactivé si aucune tâche sélectionnée */}
            <button disabled={selectedTodos.size === 0} onClick={finishSelected} className="btn btn-neutral btn-sm sm:btn-md w-full sm:w-auto text-xs sm:text-sm">
              Finir la sélection ({selectedTodos.size})
            </button>
            </div>
          </div>
          
          {/* Liste des tâches filtrées ou vue "vide" */}
          <div className="">
            {filteredTodos.length > 0 ? (
              <div>
                <ul className="divide-y divide-neutral/50">
                  {filteredTodos.map((todo)=> (
                    <li key={todo.id}>
                      <TodoItem 
                        todo={todo} 
                        onDelete={() => deleteTodo(todo.id)} 
                        isSelected={selectedTodos.has(todo.id)}
                        onToggleSelected={toggleSelectedTodo}
                      />
                    </li>
                  ))}
                </ul>
                <span className="flex justify-center items-center flex-col p-3 md:p-5 text-xs sm:text-sm">
                  {filteredTodos.length > 1 ? filteredTodos.length + ' tâches' : filteredTodos.length + ' tâche'}
                </span>
              </div>
            ) : (
              <div className="flex justify-center items-center flex-col p-4 md:p-5">
                <div>
                  <Construction strokeWidth={1} className="w-24 md:w-40 h-24 md:h-40 text-neutral" />
                </div>
                <p className="text-xs sm:text-sm">Aucune tâche enregistrée</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
