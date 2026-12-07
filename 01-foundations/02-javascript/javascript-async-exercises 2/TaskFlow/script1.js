// On va subdiviser le code en plusieurs parties distinctes



let tasks = [];
let currentFilter = "Completed";
const API_URL = "https://jsonplaceholder.typicode.com/todos";

const Todos = document.querySelector("#todos-form");
const champ = document.querySelector("#todo-input");
const search = document.querySelector("#search-input");
const taskContainer = document.querySelector("#todos-container");
const loading = document.querySelector("#Loading");
const message = document.querySelector("#message");
const totalCount = document.querySelector("#total-count");
const completedTasks = document.querySelector("#completed-count");
const pendingTasks = document.querySelector("#pending-count");
const filter = document.querySelector("#filter-all");
const filterCompleted = document.querySelector("#filter-completed");
const filterPending = document.querySelector("#filter-pending");



// RECUPERER LES TACHES
const getTodos= async()=>{
    try {
        const response = await fetch(API_URL);
   
        if(response.ok){
        throw new Error("Echec de recuperation des taches...");   
        }
          
      const result = await response.json();
       Todos = result.slice(0, 20);
       displayTodos();

    } catch (error) {
        // return error.message;
        message.textContent= error.message;
        message.className= "error";
    }finally{
    //  return;
    loading.textContent="";
    }
       
}

// AFFICHER LES TACHES

function displayTodos(){
    
}

