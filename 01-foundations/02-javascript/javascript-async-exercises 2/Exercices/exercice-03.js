const getOrders = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, customer: "Alice", amount: 50000 },
        { id: 2, customer: "Bob", amount: 75000 },
        { id: 3, customer: "Sarah", amount: 25000 },
      ]);
    }, 2000);
  });
};

async function displayOrders(){
  try{

     const recupererCommande = await getOrders();
     return recupererCommande;

    //  console.log("Commandes>>>>>>>", recupererCommande);

    // Montant total
    const montantTotal = recupererCommande.reduce((previousOrder, currentOrder) =>{
      previousOrder + currentOrder
    }, 0);
    }catch(erreur){

}
 

 // Afficher les commandes
 
 
}

//Créer une fonction displayOrders(). : je suis parvenue a le faire
// Déclarer cette fonction avec async. : je suis parvenue a le faire
 // Afficher les commandes. : je suis parvenue a le faire

 // Utiliser await pour récupérer les commandes. : je suis parvenue a le faire

// Utiliser try/catch pour gérer les erreurs. : je n'ai pas pu le faire en fonction de la nouvelle methode de ce code je n'arrive pas a identifier la variabla pour la mettre
// Comparer cette solution avec une version utilisant .then() et .catch(). : je ne l'ai pas encore fait.