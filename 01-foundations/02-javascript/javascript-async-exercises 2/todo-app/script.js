 const API_URL = "https://jsonplaceholder.typicode.com/todos"

 function getTodos(){
    fetch(API_URL)
    .then(response =>{
        if(!response.ok){
            throw new Error("Echec lors de la recuperations des utilisateurs");
        }
        return response.json();
    }).then(todoId =>{
        if(Number.isInteger(todoId) && todoId <=0){
            throw new Error("Votre identifiant n'est pas valide");
              
        }
    }).then(completed =>{
        if(completed === false){
            
         console.log("Votre tache n'est pas terminee");
        }
    }).then(todos =>{
        console.log()
    })
 }