  const getOrders = () => {
   const Orders = [
        { id: 1, customer: "Alice", amount: 50000 },
        { id: 2, customer: "Bob", amount: 75000 },
        { id: 3, customer: "Sarah", amount: 25000 }, 
      ]
  return new Promise((resolve) => {
    console.log("Recuperation des commandes...")
    setTimeout(() => {
      resolve(Orders);

    }, 2000);

  });
};


async function displayOrders(){
    const recupererCommande = await getOrders();
    return recupererCommande;
  }

displayOrders()
  .then((recupererCommande) =>{
     console.log("Commandessss>>>>> ",recupererCommande);
    
    const totalCommandes = recupererCommande.reduce((previousOrder, currentOrder)=>{
      console.log("Montant de lobjet precedant>>>>>", previousOrder);
      console.log("Montant de lobjet courrant>>>>>", currentOrder.amount);
      return previousOrder + currentOrder.amount;
    }, 0);
    console.log("Here is the total>>>>>", totalCommandes);
  })

  .catch((erreur) => {
    console.log(erreur);
  });
  await displayOrders();


  // Que retourne toujours une fonction async? Une fonction async retorune toujours une promesse (Promise)
  // Pourquoi await doit il etre utilise dans un contexte asynchrone autorise? l'operateur a
  // Quelle est la difference entre try/catch et .catch()?
  // Que se passe -t-il si une erreur est levee apres un await?
