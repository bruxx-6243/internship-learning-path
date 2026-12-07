
const API_URL = "https://jsonplaceholder.typicode.com";

const newUser = {
    name: "John Doe",
    username: "johndoe",
    email: "john@example.com",
};

const createUser = async (userData) => {
    try {
        console.log("Creating user...");

        // 1. Vérifier les champs obligatoires
        if (!userData.name || !userData.username || !userData.email) {
            throw new Error("Tous les champs sont obligatoires");
        }

        // 2. Effectuer la requête POST
        const response = await fetch(`${API_URL}/users`, {
            method: "POST",

            // 3. Définir le header
            headers: {
                "Content-Type": "application/json"
            },

            // 4. Envoyer les données
            body: JSON.stringify(userData)
        });

        // 5. Vérifier la réponse HTTP
        if (!response.ok) {
            throw new Error("Erreur lors de la création de l'utilisateur");
        }

        // 6. Convertir la réponse en JSON
        const utilisateur = await response.json();

        console.log("User created successfully!");
        console.log(utilisateur);

        // 7. Retourner les données
        return utilisateur;

    } catch (error) {
        console.error(error.message);
        throw error;
    }
};

// Tester la fonction
await createUser(newUser);





// À quoi sert la méthode POST ? : La méthode HTTP POST sert à envoyer des donnés à un serveur, généralement pour créer une nouvelle ressource.
// Pourquoi utiliser JSON.stringify() ? : JSON.stringify() sert à transformer un objet JavaScript en une chaîne de caractères au format JSON, afin de pouvoir transmettre les données à une API.
// À quoi sert le header Content-Type ? : Content-Type sert à indiquer au serveur le format des données envoyées dans le corps de la requête.
// Quelle différence existe entre le corps d'une requête et ses headers ? : Les headers (en-têtes) contiennent des informations sur la requête : format des données, authentification, etc.
// Le body (corps) contient les données que l'on souhaite envoyer au serveur.
