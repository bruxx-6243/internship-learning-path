const userChanges = {
  email: "newemail@example.com",
};


const patchUser =(userId, changes) =>{
    try {
        const response = await fetch(`${API_URL}/users`, {
      if(userId <= 0){
      throw new Error ("Veuillez renseigner un identifiant valide");  
      }

      method: PATCH
      const users = PATCH (changes);

});
     if(!response.ok){
        throw new Error ("Echec de recuperation des utilisateurs");
     }
     
      } catch (error) {
        console.log(Message.error)
      }

}

// Erreur retournee dans la console. exercice a ameliorer