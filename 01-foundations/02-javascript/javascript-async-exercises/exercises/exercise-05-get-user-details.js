const API_URL = "https://jsonplaceholder.typicode.com";

const getUserById = async (userId) =>{
    //TODO
    try{
        // Verifier que l'identifiant est un entier positif
     if(!Number.isInteger(userId) && userId <= 0){
       throw new Error("Votre identifiant n'est pas valide");
     }

    //  Effectuer une requete GET VERS /users/:id .
    const response = await fetch(`${API_URL}/users/${userId}`);

    //  Verifier la reponse HTTP
     if(!response.ok){
        throw new Error("Echec de la recuperation des utilisateurs");
     }
    
     //  Convertir la reponse en JSON
     const users = await response.json();

    //  Aficher le nom, l'email, le telephone et la ville de l'utilisateur
    
     console.log(users);
     console.log("Users Details");
     console.log("Name:", users.name);
     console.log("Email:", users.email);
     console.log("Phone:",users.phone);
     console.log("City:", users.address.city);


    }catch(error){
    console.log(error.message);
    }
}

 getUserById(1);
