const newUser = {
  name: "John Doe",
  username: "johndoe",
  email: "john@example.com",
};


const createUser =(userData) =>{
try{
    const response = await fetch(`${API_URL}/users`, {
    if(!newUser.name || !newUser.username|| !newUser.email){
        throw new Error("Veuillez remplir les champs obligatoires");
    }
    method: POST ;

    headers:{Content-Type : application/json};
    const response = JSON.stringify();
    }
    if(!response.ok){
        throw new Error("Echec de recuperations des utilisateurs");

    }

    const users = await response.json();

}catch (error) {
    console.error(error.message);
    throw error;
  }
};


// Console retournant des erreurs ? exercice a ameliorer 