
const API_URL = "https://jsonplaceholder.typicode.com";

const updatedUser = {
    name: "John Smith",
    username: "johnsmith",
    email: "johnsmith@example.com",
};

const updateUser = async (userId, userData) => {
    try {
        console.log(`Updating user ${userId}...`);

        // 1. Vérifier l'identifiant
        if (!Number.isInteger(userId) || userId <= 0) {
            throw new Error("Identifiant invalide");
        }

        // 2. Vérifier les données
        if (!userData.name || !userData.username || !userData.email) {
            throw new Error("Tous les champs sont obligatoires");
        }

        // 3. Récupérer l'ancien utilisateur
        const oldResponse = await fetch(`${API_URL}/users/${userId}`);

        if (!oldResponse.ok) {
            throw new Error("Utilisateur introuvable");
        }

        const oldUser = await oldResponse.json();

        // 4. Effectuer la requête PUT
        const response = await fetch(`${API_URL}/users/${userId}`, {
            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(userData)
        });

        // 5. Vérifier la réponse HTTP
        if (!response.ok) {
            throw new Error("Erreur lors de la modification");
        }

        // 6. Lire la réponse
        const utilisateurModifie = await response.json();

        // 7. Afficher les changements
        console.log("User updated successfully!");
        console.log("Old name:", oldUser.name);
        console.log("New name:", utilisateurModifie.name);
        console.log("New email:", utilisateurModifie.email);

        return utilisateurModifie;

    } catch (error) {
        console.error(error.message);
        throw error;
    }
};

// Tester la fonction
await updateUser(1, updatedUser);


// Quelle est la différence entre PUT et POST ? :POST : sert généralement à créer une nouvelle ressource sur le serveur.
//PUT : sert généralement à remplacer complètement une ressource existante.
// Pourquoi dit-on que PUT remplace généralement une ressource ? : Parce que PUT permet d'envoyer une nouvelle représentation complète d'une ressource au serveur.
// Pourquoi faut-il envoyer les champs nécessaires à la représentation complète de la ressource ? : Parce que PUT est destiné à remplacer la ressource existante.
