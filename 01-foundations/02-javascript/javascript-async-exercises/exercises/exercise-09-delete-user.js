
const API_URL = "https://jsonplaceholder.typicode.com";

const deleteUser = async (userId) => {
    try {
        console.log(`Deleting user ${userId}...`);

        // 1. Vérifier l'identifiant
        if (!Number.isInteger(userId) || userId <= 0) {
            throw new Error("Identifiant invalide");
        }

        // 2. Effectuer la requête DELETE
        const response = await fetch(`${API_URL}/users/${userId}`, {
            method: "DELETE"
        });

        // 3. Vérifier la réponse HTTP
        if (!response.ok) {
            throw new Error("Erreur lors de la suppression");
        }

        // 4. Vérifier si le serveur a renvoyé une réponse 204
        if (response.status === 204) {
            console.log("User deleted successfully!");
            return {
                success: true,
                message: "User deleted successfully!"
            };
        }

        // 5. Lire la réponse uniquement si elle contient du contenu
        const result = await response.json();

        console.log("User deleted successfully!");

        return {
            success: true,
            data: result
        };

    } catch (error) {
        console.error(error.message);
        throw error;
    }
};

// Tester la fonction
await deleteUser(1);

// Quelle est la différence entre DELETE et PATCH ?: DELETE : sert à supprimer une ressource sur le serveur.
// PATCH : sert à modifier partiellement une ressource existante.

// Que signifie le statut HTTP 204 ? : Le statut HTTP 204 No Content signifie que la requête a été exécutée avec succès, mais que le serveur ne renvoie aucun contenu dans sa réponse. : Parce que toutes les réponses du serveur ne contiennent pas nécessairement des données au format JSON.
// Pourquoi ne faut-il pas systématiquement appeler response.json() ?