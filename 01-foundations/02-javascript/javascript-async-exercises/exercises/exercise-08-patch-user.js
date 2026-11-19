
const API_URL = "https://jsonplaceholder.typicode.com";

const userChanges = {
    email: "newemail@example.com",
};

const patchUser = async (userId, changes) => {
    try {
        console.log(`Updating user ${userId}...`);

        // 1. Vérifier l'identifiant
        if (!Number.isInteger(userId) || userId <= 0) {
            throw new Error("Identifiant invalide");
        }

        // 2. Vérifier les champs autorisés
        const allowedFields = ["name", "username", "email"];

        const fields = Object.keys(changes);

        if (fields.length === 0) {
            throw new Error("Aucun champ à modifier");
        }

        // 3. Empêcher la modification des champs non autorisés
        const invalidFields = fields.filter(
            field => !allowedFields.includes(field)
        );

        if (invalidFields.length > 0) {
            throw new Error("Certains champs ne sont pas autorisés");
        }

        // 4. Effectuer la requête PATCH
        const response = await fetch(`${API_URL}/users/${userId}`, {
            method: "PATCH",

            headers: {
                "Content-Type": "application/json"
            },

            // Envoyer uniquement les champs à modifier
            body: JSON.stringify(changes)
        });

        // 5. Vérifier la réponse HTTP
        if (!response.ok) {
            throw new Error("Erreur lors de la modification");
        }

        // 6. Convertir la réponse en JSON
        const updatedUser = await response.json();

        console.log("User updated successfully!");
        console.log("New email:", updatedUser.email);

        return updatedUser;

    } catch (error) {
        console.error(error.message);
        throw error;
    }
};

// Tester la modification de l'email
await patchUser(1, userChanges);


// Quelle est la différence entre PUT et PATCH ? : PUT : remplace généralement toute la représentation d'une ressource.
//PATCH : modifie uniquement une partie de la ressource, sans remplacer les autres informations.
// Pourquoi PATCH est-il utile pour les mises à jour partielles ?: PATCH est utile parce qu'il permet de modifier uniquement les informations nécessaires, sans devoir renvoyer toute la ressource au serveur.
// Que doit faire ton code si aucun champ n'est fourni ? : Ton code doit détecter que l'objet à modifier est vide et empêcher l'envoi de la requête PATCH.