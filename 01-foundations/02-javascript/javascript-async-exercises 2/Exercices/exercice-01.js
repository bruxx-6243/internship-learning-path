const getUser = () => {
    const user ={
         id:1,
         name:"Marie",
         email:"marie@gmail.com",
    }
  return new Promise((resolve, reject) => {
    // TODO: Simuler une opération asynchrone.
    console.log("Recuperation de l'utilisateur...");

     setTimeout(()=>{
        if(user){
        resolve( user);
        }else{
        reject ("utilisateur introuvable");
        }
     }, 2000);
    // TODO: Si l'utilisateur existe, utiliser resolve().

    // TODO: Sinon, utiliser reject().
  });
};

// await getUser();
console.log("Here is the user we got: ", await getUser()); // on gere l'affichage ici car lorsque la condition est verifiee elle le 'resolve' retourne l'objet a afficher mais silencieusement voila pourquoi il est necessaire de mettre console log lors de l'appel de la fonction



// la console ne retourne rien. exercice a ameliorer