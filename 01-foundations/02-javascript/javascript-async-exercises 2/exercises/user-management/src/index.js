
import {
    getUsers,
    getUserById,
    createUser,
    updateUser,
    patchUser,
    deleteUser
} from "./services/userService.js";

import { handleError } from "./utils/errorHandler.js";


const main = async () => {
    try {
        // 1. Récupérer tous les utilisateurs
        const users = await getUsers();
        console.log("Liste des utilisateurs :", users);

        // 2. Récupérer un utilisateur par ID
        const user = await getUserById(1);
        console.log("Utilisateur recherché :", user);

        // 3. Créer un utilisateur
        const newUser = await createUser({
            name: "John Doe",
            username: "johndoe",
            email: "john@example.com"
        });
        console.log("Utilisateur créé :", newUser);

        // 4. Remplacer un utilisateur
        const updatedUser = await updateUser(1, {
            name: "John Smith",
            username: "johnsmith",
            email: "johnsmith@example.com"
        });
        console.log("Utilisateur remplacé :", updatedUser);

        // 5. Modifier uniquement certains champs
        const patchedUser = await patchUser(1, {
            email: "newemail@example.com"
        });
        console.log("Utilisateur modifié :", patchedUser);

        // 6. Supprimer un utilisateur
        const deletedUser = await deleteUser(1);
        console.log("Résultat de la suppression :", deletedUser);

    } catch (error) {
        handleError(error);
    }
};

main();
