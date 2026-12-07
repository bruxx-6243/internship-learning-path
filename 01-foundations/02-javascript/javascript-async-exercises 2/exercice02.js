// const API_URL = "https://fakestoreapi.com/products"

// const getAllProducts= async ()=>{
//     try {
//         const response = await fetch(API_URL);
//         if(!response.ok){
//             throw new Error("Echec de recuperation des produits");
            
//         }

//         const result = await response.json();
//         return result;
//     } catch (error) {
//         return error.message ;
//     }
// }

// const products = await getAllProducts();
// // console.log(products);

// const createProducts = async() =>{
//   const product = {
//     title:"Chaussures",
//     price: 3000,
//     description:"Baskets nike de couleur noire",
//     category: "Sport",  
//   }  
//    try{
//     const response = await fetch('https://fakestoreapi.com/products', {
//          method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//          body: JSON.stringify(product)
//         })
   
//      if(!response.ok){
//        throw new Error("Echec de recuperation du produit");
    
//     }

//     const result = await response.json();
    
//         return result;
//    }catch(erreur){

//         return erreur.message
//    }


// }

// const produitAffiche = await createProducts();

// // console.log( produitAffiche);

// const updateProducts = async(id) => {

//      const product = {
//     description:"Nouvelle description",
    
//   }
//     try{
//       const response = await fetch(`https://fakestoreapi.com/products/${id}`, {
//         method:"PUT",
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(product)
//       })

//       if(!response.ok){
//         throw new Error("Echec de recuperation des produits");
        
//       }

//       const result = await response.json()
//       return result
//     }catch(error){
//         return error.message
//     }
// }

// const update = await updateProducts(2);
// // console.log(update);




// const getProduct = async(id) => {

//     try{
//       const response = await fetch(`https://fakestoreapi.com/products/${id}`)

//       if(!response.ok){
//         throw new Error("Echec de recuperation des produits");
        
//       }

//       const result = await response.json()
//       return result
//     }catch(error){
//         return error.message
//     }
// }

// const get = await getProduct(2);
// // console.log(get);




// const deleteProduct = async(id) => {

//   try{

//     const response = await fetch(`https://fakestoreapi.com/products/${id}`,{
//          method: 'DELETE',
//         headers: { 'Content-Type': 'application/json' },
         
//         })
   
//      if(!response.ok){
//        throw new Error("Echec de recuperation du produit");
    
//     }

//     const result = await response.json();
    
//         return result;
//    }catch(erreur){

//         return erreur.message
//    }


// }

// const produitSupprime = await deleteProduct(3);

// console.log( produitSupprime);







// const API_URL = "https://fakestoreapi.com/products"

// function getAllProducts(){
//     fetch(API_URL)
//     .then(response =>{
//         if(!response.ok){
//             throw new Error("Echec de la recuperation de produits");   
//         }
        
//         return response.json();
//     }).then(products=>{
//       return products 
//     }).catch(error =>{
//         return error.message;
//     })
// }




// Requettes HTTP : Recuperer tous les produits 

// const API_URL = "https://fakestoreapi.com/products?limit=2&sort=desc"; 

// const getAllProducts = async () =>{

//     try{
//         const response = await fetch(API_URL);

//         if(!response.ok){
//             throw new Error("Echec de recuperation des utilisateurs");            
            
//         }
//     const result = await response.json();
//     return result;

//     }catch(erreur){
//         return erreur.message
//     }
// }

// const a = await getAllProducts();
// console.log(a);


// const createProducts = async() =>{
//     const product={     
//     title: 'Adidas',
//     price: 15.99,
//     description: '100%',
//     category: "men's clothing",
//     }
// try {
//     const response = await fetch(API_URL,{
//      method:"POST",
//      headers: { 'Content-Type': 'application/json' },
//      body: JSON.stringify(product)
//     })

//     if(!response.ok){
//         throw new Error("Echec de creation du produit");
        
//     }
//     const result = await response.json();
//     return result;
    
// } catch (error) {
//     return error.message;
// }
// }

// const produitCree = await createProducts();
// // console.log(produitCree);

// // Recuperer un seul produit 

// const getProduct = async(id) =>{
//   try {
//     const response = await fetch(`https://fakestoreapi.com/products/${id}`);
//     if(!response.ok){
//         throw new Error("Echec de la recuperation des produits");
  
//     }

//     const result = await response.json();
//     return result;
//   } catch (error) {
    
//   }
// }

// const get = await getProduct(15);
// console.log(get);


// // Modifier un element 

// const updateProducts = async (id) =>{
//     const product = {
       
//         title: 'Nike',
//         price: 17.99,
//         description: '100%',
//         category: "women's clothing"
//     }

//     try {
        
//         const response = await fetch(`https://fakestoreapi.com/products/${id}`, {
//             method:"PUT",
//             headers: { 'Content-Type': 'application/json' },
//             body: JSON.stringify(product),
//         })

//         if(!response.ok){
//             throw new Error("Echec de la modification du produit");
            
//         }

//         const result = await response.json();
//         return result;

//     } catch (error) {
//         return error.message;
//     }
// }

// const Update = await updateProducts(21);
// console.log(Update);



// //  Supprimer un element 

// const deleteProduct = async(id) =>{
//     try {
//         const response = await fetch(`https://fakestoreapi.com/products/${id}`,{
//             method:"DELETE",
//             headers: { 'Content-Type': 'application/json' },
//     })

//     if(!response.ok){
//         throw new Error("Echec de suppression du produit");
        
//     }

//     const result = await response.json();
//     return result;

//     } catch (error) {
//         return error.message;
//     }
    
// }

// const produitSupprime = await deleteProduct(14)
// console.log(produitSupprime);



















// PRODUCTS

// 1. GET ALL PRODUCTS

const getAllProducts = async() =>{

    const response = await fetch('https://fakestoreapi.com/products');
    if(!response.ok){
        throw new Error("Echec lors de la recuperation des produits...");
        
    }

    const result = await response.json();
    return result
} 

const getProduct = await getAllProducts;


// 2. ADD A NEW PRODUCT
const product = {
    title:"New Product",
    price:13.99,
    category: "Sport",
    description: "T-shirt Nike 100",
     
}


const addProduct = async()=>{

    try {
        const response = await fetch('https://fakestoreapi.com/products', {
        method:"POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(product),
    })
    if(!response.ok){
     throw new Error("Echec d'ajout de produits");
 
     }

     const result = await response.json();
     return result;
        
    } catch (error) {
       return error.message;
    }
   
}

const products = await addProduct();



// 3. GET A SINGLE PRODUCT

const getSingleProduct = async() =>{
    try {
        const response = await fetch('https://fakestoreapi.com/products/1');
    if(!response.ok){
       throw new Error("Echec de la recuperation du produit");
       
    }

    const result = await response.json();
    return result;

    } catch (error) {
        return error.message;
    }
    


}

const singleProduct = await getSingleProduct();

// 4. UPDATE A PRODUCT

const updateProduct = {
   title:"Robe en nylon",
   description:"100 pour cent nylon",
   category:"Ete",

}

const updateProducts = async () =>{
    try {

        const response = await fetch('https://fakestoreapi.com/products/5',{
          method:"PUT",
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(product),
         });

    if(response.ok){

      throw new Error("Echec de la recuperation ");
    
    }


    const result = await response.json();
    return result;

        
    } catch (error) {
        return error.message;
    }
 

}

const update = await updateProducts();
console.log(update);




// 5. DELETE A PRODUCT

const deleteProduct = async() =>{
    try {
       const response = await fetch('https://fakestoreapi.com/products/',{
    });

    if(!response.ok){
      throw new Error("Echec de la recuperation");     
    }
    
   const result = await response.json();
   return result ; 

    } catch (error) {
        return error.message;
    }
    
}

 const produitSupprimer = await deleteProduct();

 console.log(produitSupprimer); 


 



















