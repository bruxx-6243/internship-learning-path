
const deleteUser = async (userId) => {
  // TODO
  try {
    const response = await DELETE (`${API_URL}/users`, {

   if(!response.ok){
    throw new Error("Echec de recuperation des utilisateurs");
   }
  });
  } catch (error) {
    console.log(message.error)
  }
  
};

// Erreur retournee dans la console , exercice a revoir