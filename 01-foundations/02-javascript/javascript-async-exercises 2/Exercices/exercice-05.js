const API_URL = "https://jsonplaceholder.typicode.com";

const getUserById = async (userId) => {
  // TODO
  try{
  if(!Number.isInteger && userId<=0){
   throw new Error ("Votre identifiant est invalide");
  }

  const response = GET {API_URL }/users/:id;

  if(!response.ok){
   throw new Error ("Echec de recuperation des utilisatieurs");
    
  }

  const utilisateurs = await response.json();
   return utilisateurs 

// console.log("User Details" );
// console.log("Name:"utilisateurs.name);
// console.log("Email:" utilisateurs.email);
// console.log("Phone:" utilisateurs.phone);
// console.log("City:" utilisateurs.city);


  }
  catch(error){
    console.log(error.message);
  }
};

// Erreur retournee exercice a reprendre et a ameliorer