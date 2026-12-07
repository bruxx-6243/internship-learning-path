import './App.css'
import { useState } from "react"

function Status({title, subtitle, completed, totalTasks}){
 
 return (
        <>
            <div className="card border border-white rounded-sm w-48 p-4">
                <h3 className='text-white' >{title}</h3>
                <sub className='text-white'>{subtitle}</sub>
                <div>
                    <p className='text-white'>{completed}/{totalTasks}</p>
                </div>
            </div>
        </>
    );
}

export default function  App(){
 
 return (
    <>
        <TaskTable/>
    </>
 );
 
}   // logique de recuperation de la saisie d'un utilisateur dans un formulaire react
   //  declarer les variables de recuperation de la saisie et recuperation des tachhes 
   // recuperer la saisie avec inputValue et stocker les taches avec tasks.  

export function TaskTable(){ 
    let nextId = 0;
    const [inputValue, setInputValue ]= useState("");
    const [tasks, setTasks] = useState([]);
    // const [ completed, setCompleted ] = useState(0);
    const tasksCompleted = tasks.filter((task) => task.completed === true);

    
    const handleSubmit = (e) =>{
        const newTasks = {
            id: crypto.randomUUID(),
            name: inputValue,
            completed: false
        }
        e.preventDefault();
        console.log(inputValue);
        setTasks([...tasks, newTasks]);
        setInputValue("");
     
    }

    const toggleTask = (id)=>{
        setTasks(
            tasks.map(task =>
                task.id === id 
                    ? { ...task, completed: !task.completed }
                    : task
            )
        );
    }

    const deleteTask = (id) => {
        setTasks(
            tasks.filter(task => task.id !== id)
        );
    }

    const updateTask = (id) => {
        const newName = prompt("Modifier la tâche :");

        if (newName === null || newName.trim() === "") return;

        setTasks(
            tasks.map(task =>
                task.id === id
                    ? { ...task, name: newName }
                    : task
            )
        );
    }

    return (
        <>
            <div className='min-h-screen flex justify-center items-center'>
                    <Status   
                        title ="Todo Done"
                        subtitle= "Keep it up"
                        completed={tasksCompleted.length}
                        totalTasks={tasks.length}
                    />
            </div>
            <form onSubmit={(e)=>handleSubmit(e)} className="border border-red-500 p-4">
                <input 
                        className="border border-gray-400 text-white p-2"
                        type="text" 
                        value={inputValue} // affiche la nouvelle valeur du champ
                        onChange={e => setInputValue(e.target.value)} //onChange se declenche React recupere le texte avec e.target.value. SetInputValue intervient, l'etat inputvalue recoit la tache saisie 
                        placeholder="write your next task"
                />

                <button 
                    type="submit" className="bg-blue-600 text-white p-2">
                    Ajouter</button>
                    <ul>  
                        {
                            tasks.map((task) =>(
                                <li className='text-white flex space-x-1' key={task.id}>
                                    <input 
                                        type="checkbox" 
                                        name="coched" 
                                        id="coched" 
                                        onChange={()=> toggleTask(task.id)}
                                        checked={task.completed}
                                    />
                                    <p>{task.name}</p>
                                    <div className='flex space-x-2.5'>
                                        <button
                                            type="button"
                                            className="cursor-pointer"
                                            onClick={() => updateTask(task.id)}
                                        >
                                            Update
                                        </button>

                                        <button
                                            type="button"
                                            className="cursor-pointer"
                                            onClick={() => deleteTask(task.id)}
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </li>    
                            )
                        )}
                    </ul>
            </form>
        </>
        
    );
}
// Détecter la soumission du formulaire (onSubmit)
//inputValue = Conserver ce que l'utilisateur écrit
// onChange = Détecter la modification
// e.target.value =	Récupérer le texte
// setInputValue =	Mettre à jour l'état
// tasks =	Conserver les tâches enregistrées


