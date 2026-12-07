// const API_URL = "https://jsonplaceholder.typicode.com";

// const getUsers = async ()=>{
//    try{
  
//   const response = await fetch(`${API_URL}/users`);

//   if(!response.ok){
//     throw new Error("Echec de recuperations des utilisateurs");
//   }

//   const result = await response.json();
//   console.log(result);

//   }catch(erreur){
//   console.log(erreur.message);
//  }
// }
// getUsers();



 const API_URL = "https://jsonplaceholder.typicode.com/users";

  const usersContainer = document.querySelector("#users-container");
  
 console.log(usersContainer);

function getUsers(){
  fetch(API_URL)
  .then(response =>{
    if(!response.ok){
      throw new Error("Echec lors de la recuperation des utilisateurs");
      
    }
    return response.json();
    
  }).then(users=>{
    console.log(users);
    users.forEach(user => {
      usersContainer.innerHTML += `
      <div>
      <h2>${user.name}</h2>
      <p>${user.email}</p>
      <p>${user.phone}</p>
      </div>
    
      `
    });
  })

  .catch(error =>{
    console.error(error.message);
  })

}

getUsers();
