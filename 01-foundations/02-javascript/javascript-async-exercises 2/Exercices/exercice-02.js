const getProducts = () => {
  return new Promise((resolve, reject) => {
    const products = [
      { id: 1, name: "Laptop", price: 500000 },
      { id: 2, name: "Phone", price: 200000 },
      { id: 3, name: "Keyboard", price: 25000 },
    ];

    // TODO: Retourner les produits ou une erreur.

    setTimeout(()=>{
        if(products.length <= 3){
        resolve(products);
        }else{
        reject("La liste des produits est indisponible");
        
        }
    }, 2000);

    console.log("Recuperation des produits...");
  });
};

getProducts()
.then((products) =>{

   console.log(products);

}).then((products)=>{
    
    console.log(`${products.length} produits recuperes`);

}).then((products)=>{
   
    const prixTotal = products.reduce((somme, produit) => {
        somme + produit.price
        
    });
    return prixTotal;
}, 0)

.catch((erreur)=>{
    console.log(erreur);
})

.finally(()=>{
    console.log("Operation terminee");
})
// erreur dans la console malgre le succes 