// const API_URL="https://api.chucknorris.io/jokes/random"

// const getJoke = async()=>{
//     try{
//    const response = await fetch(API_URL)
//     if(!response.ok){
//         throw new Error("Echec lors de la recuperations de citations")
//     }
//      const result = await response.json()

//     // console.log(result);
//     return result.value;
//     }catch(error){
//         // console.log(error.message);
//         return `Erreur: ${error.message}`
//     }
 
// }

// const a = await getJoke();

// console.log(a);



// But de l'exercice : faire une requette http
// Logique : 
// Faire la requete au site 
// verifier la reponse http
// convertir la reponse en json
// afficher la reponse 
// Gerer les erreurs
// appeler la fonction


const getJoke = async() =>{
    try {
        
    const response = await fetch("https://api.chucknorris.io/jokes/random");
    if(!response.ok){
       throw new Error("Echec de recuperation de citations");
        
    }

    const result = await response.json();
    return result;

    } catch (error) {
        return error.message;
    }
 
}

const joke = await getJoke();
console.log(joke);


