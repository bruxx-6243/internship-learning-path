const API_URL = "https://jsonplaceholder.typicode.com";

const getUsers = async () => {
  try {
      console.log("Recupereation des utilisateurs...");
    // TODO: Effectuer une requête GET.
    const response = await fetch (`${API_URL}/users`);

    // TODO: Vérifier la réponse HTTP.
       if(!response.ok){
         throw new Error("Erreur lors de la recuperation d'utilisateurs");
       }
    // TODO: Convertir la réponse en JSON.
        // console.log(await reponse.text());
        // reponse.text();
        
        const utilisateurs = await reponse.json();

    // TODO: Retourner les utilisateurs.
    return utilisateurs;
  } catch (error) {
    console.error(error.message);
  }
};

const utilisateurs = await getUsers();

console.log(utilisateurs);
if(utilisateurs && utilisateurs.length > 0){
    // utilisateurs.map((utilisateur, i) =>{
    //     console.log(`${i+1}. ${utilisateur.name} - ${utilisateur.email}`);
        
    // });

     for (const utilisateur of utilisateurs) {
        console.log(utilisateur.name)
     }
};

// Que retourne fetch() : fetch permet de retourner une reponse HTTP, une promesse aui se resout avec un objet reponse
// Pourquoi faut il utiliser await response.json : pour attendre la reponse du serveur et la convertir en json pour qu'elle soit plus lisible. autrement dit la methoide json renvoir une promesse dans une fonction asynchrone et non directement les donnees contenues dans la reponse.
// Quelle difference existe entre une erreur reseau et une reponse HTTP 404 : communication avec le serveur :l' erreur reseau stipule d'une connexion qui n'a pas abouti au serveur tandis que l'erreur HTTP montre que la ressoource demandee n'existe pas a l'addresse de la requete.
// Pourquoi verifier response.ok avant de lire le contenu : pour savoir si la ressource demandee existe - si la requette http a ete un succes ou un echec.