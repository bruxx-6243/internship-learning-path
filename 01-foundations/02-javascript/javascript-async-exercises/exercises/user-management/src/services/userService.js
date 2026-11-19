
const API_URL = "https://jsonplaceholder.typicode.com";

/**
 * Fonction générique pour effectuer les requêtes HTTP.
 */
const apiRequest = async (endpoint, options = {}) => {
    try {
        const response = await fetch(`${API_URL}${endpoint}`, {
            ...options,
            headers: {
                "Content-Type": "application/json",
                ...options.headers
            }
        });

        if (!response.ok) {
            throw new Error(`Erreur HTTP : ${response.status}`);
        }

        if (response.status === 204) {
            return null;
        }

        const contentType = response.headers.get("content-type");

        if (contentType && contentType.includes("application/json")) {
            return await response.json();
        }

        return null;

    } catch (error) {
        throw error;
    }
};


/**
 * Récupérer tous les utilisateurs.
 */
export const getUsers = async () => {
    return await apiRequest("/users");
};


/**
 * Récupérer un utilisateur par son identifiant.
 */
export const getUserById = async (userId) => {
    if (!Number.isInteger(userId) || userId <= 0) {
        throw new Error("Identifiant invalide");
    }

    return await apiRequest(`/users/${userId}`);
};


/**
 * Créer un utilisateur.
 */
export const createUser = async (userData) => {
    if (!userData.name || !userData.username || !userData.email) {
        throw new Error("Tous les champs sont obligatoires");
    }

    return await apiRequest("/users", {
        method: "POST",
        body: JSON.stringify(userData)
    });
};


/**
 * Remplacer les informations d'un utilisateur.
 */
export const updateUser = async (userId, userData) => {
    if (!Number.isInteger(userId) || userId <= 0) {
        throw new Error("Identifiant invalide");
    }

    if (!userData.name || !userData.username || !userData.email) {
        throw new Error("Tous les champs sont obligatoires");
    }

    return await apiRequest(`/users/${userId}`, {
        method: "PUT",
        body: JSON.stringify(userData)
    });
};


/**
 * Modifier certains champs d'un utilisateur.
 */
export const patchUser = async (userId, changes) => {
    if (!Number.isInteger(userId) || userId <= 0) {
        throw new Error("Identifiant invalide");
    }

    const allowedFields = ["name", "username", "email"];
    const fields = Object.keys(changes);

    if (fields.length === 0) {
        throw new Error("Aucune modification fournie");
    }

    const invalidFields = fields.filter(
        field => !allowedFields.includes(field)
    );

    if (invalidFields.length > 0) {
        throw new Error("Champ non autorisé");
    }

    return await apiRequest(`/users/${userId}`, {
        method: "PATCH",
        body: JSON.stringify(changes)
    });
};


/**
 * Supprimer un utilisateur.
 */
export const deleteUser = async (userId) => {
    if (!Number.isInteger(userId) || userId <= 0) {
        throw new Error("Identifiant invalide");
    }

    await apiRequest(`/users/${userId}`, {
        method: "DELETE"
    });

    return {
        success: true,
        message: "Utilisateur supprimé avec succès"
    };
};
