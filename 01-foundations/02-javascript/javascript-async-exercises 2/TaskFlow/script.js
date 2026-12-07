// todos est un formulaire

const API_URL = "https://jsonplaceholder.typicode.com/todos";
let currentFilter = "completed";

const todos = document.querySelector("#todos-form");
const champ = document.querySelector("#todo-input");
const search = document.querySelector("#search-input");
const taskContainer = document.querySelector("#todos-container");
const setLoading = document.querySelector("#loading");
const message = document.querySelector("#message");
const nombreTotal = document.querySelector("#total-count");
const completedTasks = document.querySelector("#completed-count");
const pendingTasks = document.querySelector("#pending-count");
const filterAll = document.querySelector("#filter-All");
const completedFilter = document.querySelector("#filter-completed");
const pendingFilter = document.querySelector("#filter-pending");



const getTodos = async () =>{
  try {
      // Effectuer une requete avec fetch()
   const response = await fetch( API_URL);

     // Verifier la reponse http
   if(!response.ok){
    throw new Error("Echec de la recuperation des taches");
    
   }
     // Convertir la reponse en json
     const result = await response.json()
    console.log( result);

    try {
         // Conserver les 20 premieres taches
        result.slice (0, 20);

    // Verifier l'etat de chargement
     const setLoading = false;

     if(setLoading === false){
        throw new Error("Echec de chargement des taches");   
     }

    } catch (error) {
        return error.message;
    }finally{
        console.log("Operation terminee");     
    }
     
    //   Appeler displayTodos()
    return displayTodos();

  } catch (error) {
    return error.message;
  }
    
}
getTodos();
  // Premiere erreur de la fonction dans la console : TOUS les produits s'affichent tout simplement alors que l'on cherche a ce que ce soit 20 produits qui s'affichent


  function displayTodos(){

    // Vider une ancienne liste
   taskContainer.innerHTML = "";

    // Parcourir les taches avec ForEach
    todos.forEach(task =>{
    // Creer une carte pour chaque tache
  const card =  document.createElement('div');
    card.className = 'carte-tache';
    card.textContent = task;

    // Ajouter la carte dans le DOM
    taskContainer.appendChild(card);
    })

    // Afficher son titre et son statut :
    const titre = document.createElement("h3")
    titre.textContent = task.titre;
    const status = document.createElement("p")
        status.textContent = task.status;

    // Ajouter un bouton de suppression
    const btnSupprimer = document.createElement("button");
     btnSupprimer.textContent = "Supprimer";
     btnSupprimer.addEventListener("click", () => {
      // Logique pour supprimer la tâche (ex: via son index ou son id)
      supprimerTache(index);
    });

    
}



   function filterTodos(){

// Afficher toutes les taches
console.log(todos);

// Afficher uniquement les taches terminees
const completedTasks = todos.filter((todos) => todos.completed );
console.log(completedTasks);

// Afficher uniquement les taches en cours
const pendingTasks = todos.filter((todos) => todos.pending );
console.log(pendingTasks);


   }

 filterTodos();


 function searchTodos(){
    // Re;cuperer le texte de recherche
    const search = todos.filter((todos)=> todos.search);
    console.log(search);
    //Comparer ce texte avec les titres des taches 
    todos.forEach(task =>{
      todos.includes(title, search);
    })
    
    // Afficher les resultats correspondants
    

 }


 const addTodo = async()=> {
   //Recuperer le texte du formulaire 
  form.addEventListener("submit", (event) => {
  event.preventDefault();
  const message = new FormMessage(champ);

  console.log(message); // ex: { nom: "Alice" }
});
 
   //Verifier qu'il n'est pas vide   
   if(champ ===""){
    console.log("Veuillez remplir les champs");
    
   }
   //Simuler une attente d'une seconde
   console.log("Veuillez patienter...");
   setTimeout(()=>{

     //Creer une nouvelle tache
   const tasks = {
    userId: 5,
    id: 101,
    title: 'boire',
    completed: false
  },
     todos.push(tasks);
     
   //Actualiser l'affichage
   return tasks;
   }, 1000);


  
 }