const API_URL = "https://jsonplaceholder.typicode.com";

const getUsers = async () => {
  try {
    // TODO: Effectuer une requête GET.
    const response = await fetch ${API_URL}/{users}

    // TODO: Vérifier la réponse HTTP.
      if(!response.ok){
        throw new Error("Echec de recuperations des utilisateurs");
      }

    // TODO: Convertir la réponse en JSON.
      const utilisateurs = response.json();
     
    // TODO: Retourner les utilisateurs.
    return utilisateurs;
  } catch (error) {
    console.error(error.message);
  }
};


// Apres compilation une erreur est retournee. A revoir
 