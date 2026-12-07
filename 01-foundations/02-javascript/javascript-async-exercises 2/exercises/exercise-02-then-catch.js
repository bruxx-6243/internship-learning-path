const products = [
            { id: 1, name: "Laptop", price: 500000 },
            { id: 2, name: "Phone", price: 200000 },
            { id: 3, name: "Keyboard", price: 25000 },
        ];

const getProducts = () => {
    return new Promise((resolve, reject) => {
        

        // TODO : Retourner les produits ou une erreur.
        console.log("Récupération des produits...");
        setTimeout(() =>{
         if(products.length >= 3){
         resolve(products);
         }else{
         reject("La liste des produits est indisponible");
         }
        }, 2000);

    });
};


getProducts ()
.then((products) => {
   let p = []
  // console.log(products);

  products.forEach(element => {
    if(element.price > 25_000){
      p.push(element)
    }
  });

  return p
  
}).then((products) => {
  console.log(`${products.length} produits recuperes`);

  return products
}).then((products) => {
    const prixTotal = products.reduce((somme, produit) =>{
    return somme + produit.price


  }, 0);

  console.log(` Prix total: ${prixTotal} XAF`);
})

    .catch((erreur) => {
     console.log(erreur);
   })

.finally(() => {
    console.log("Opération terminée.");

})
// console.log("", await getProducts);



// À quoi sert .then() ? elle sert principalement a executer du code lorsque l'operation asynchrone est terminee.
// Dans quel cas .catch() est-il exécuté ? Il est execute principalement pour le traitement d'erreurs
// Est-ce que .finally() reçoit automatiquement le résultat de la Promise ? non finally ne recoiot aucun parametre et ne permet pas de savoir si la promise a ete resolue ou rejetee
// Pourquoi le chaînage de Promises peut-il devenir difficile à lire ? car le chainage de promises cree de multiples fonctions imbriquees ce qui masque le flux naturel des operations et casse la logiqu du code
// Défi supplémentaire
// Simuler un rejet et vérifier que le message de .finally() s'affiche également.