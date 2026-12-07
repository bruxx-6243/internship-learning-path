const updatedUser = {
  name: "John Smith",
  username: "johnsmith",
  email: "johnsmith@example.com",
};


const updateUser =(userId, userData)=>{
    console.log("User updated successfully!")
    try{
    const response = await fetch(`${API_URL}/users`, {
     if(!userId <=0  && !userData){
        throw new Error("Veuillez renseigner des informations valides");
     }
     method: PUT;

     
    });
    const users = GET JSON.stringify()
      if(!response.ok){
      throw new Error("Echec lors de la recuperations");

      }
     return response;
    }catch(error){
     console.log(error.message)
    }
    
}


updateUser();



// Erreur retournee dans la console. exercice a ameliorer