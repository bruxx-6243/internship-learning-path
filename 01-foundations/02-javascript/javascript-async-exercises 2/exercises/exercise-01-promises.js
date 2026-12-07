const getUser = () => {

    const User = {
        id: 1,
        name:"John Doe",
         email:"john@example.com",
        
       }

    return new Promise ((resolve, reject) =>{
       // TODO: Simuler une opération asynchrone. 

         setTimeout(()=>{
            
            if(User.email){
                // console.log("===>Resultat: ", User);
                resolve(User);
            }else{
                reject("Echec de recuperation de l'utilisateur. Veuillez reessayer");
            }

        }, 2000);
       
       // TODO: Si l'utilisateur existe, utiliser resolve(). 

       console.log("Recuperation de l'utilisateur..."); // Place avant ou apres l'instruction setTimeout, il s'affiche en premier car l'instrution a un delai de 2 seconde et ne s'execute qu'apres ce delai;

    });
}

// getUser(); you
// const UserRetrieved = await getUser();
// console.log("Here is the user we got: ", UserRetrieved); 
console.log("Here is the user we got: ", await getUser());





// Que signifie l'état pending ? : pending represente le temps d'attente dans une promise
// Que se passe-t-il si une Promise est rejetée et qu'aucun .catch() ne traite l'erreur ? : c'est un rejet de promesse non geree qui se produit 