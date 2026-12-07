QUESTIONS: 
1. De quelle autre maniere le code peut il etre reecrit? en version simmplifiee et version avancee? Rechercher
2. Pourquoi est ce que "Recuperation des utilisateurs" place en bas de l'instruction setTimeout est toujours affichee en premier? rechercher
3. Comment appeler une fonction dans ce cas? rechercher
4. Comment retourner cette fonction? rechercher
5. Quand est ce qu'il faut appeler une fonction et quand est ce qu'il faut la retourner ? rechercher
6. Comment simuler et provoquer une erreur?  rechercher
7. Pourquoi l'email commente cree une erreur?  rechercher
8. Pourquoi est ce que les proprietes de l'utilisateur renvoie un champ vide rechercher
9. Pourquoi await dois toujours etre place devant une fonction asynchrone lors de son appel? est ce qu'il y a un autre moyen ? rechercher
10. Les differentes notions apprises dans ce code :promise, setTimeout, await, fonction flechees 
11. Que se passe t'il si setTimeout est execute hors de la promise? 
12. Que se passe t'il si la declaration de l'utilisateur se fait avant la promesse? : le resultat reste le meme dans la console dans ce cas ou se trouve la difference ?
13. Est ce que tu peux poser la condition d'une autre maniere?
14. Dans quel cas on utilise la condition ternaire et c'est quoi une condition ternaire?
15. Dans quel cas on utilise resolve et reject? et est ce que tu dois toujours les utiliser?
16. Comment fonctionne une promise? 
17. Quels sont les autres modes de fonctionnement d'une promise?
18. Quels sont les autres manieres d'ecrire une promise? est ce qu'il y a un autre moyen de le faire?
19. Quelles sont les notions liees a la promesse? 
20. Quelles sont les notions qui interagissent de pres avec la promesse dans un code javascript pour react?






JAVASCRIPT ASYNCHRONE:

LES PROMISES

DEFINITION D'UNE PROMESSE:  Une promesse est un objet (Promise) qui représente la complétion ou l'échec d'une opération asynchrone.


COMMENT UTILISER UNE PROMESSE:
En JavaScript, une Promise (promesse) représente le résultat futur d'une opération asynchrone (comme un appel API ou un minuteur) et se gère avec .then() / .catch() ou la syntaxe async / await.

1. Consommer une promesse avec .then() et .catch()
Lorsqu'une fonction retourne une promesse, utilisez .then() pour traiter le résultat en cas de succès et .catch() pour intercepter une erreur

fetch("https://exemple.com")
  .then((reponse) => {
    if (!reponse.ok) {
      throw new Error(`Erreur HTTP : ${reponse.status}`);
    }
    return reponse.json();
  })
  .then((donnees) => {
    console.log("Données reçues :", donnees);
  })
  .catch((erreur) => {
    console.error("Échec de l'opération :", erreur);
  });


2. Utiliser async et await
Les mots-clés async et await permettent d'écrire du code asynchrone de manière plus lisible, proche du code synchrone, avec un bloc try / catch.

async function chargerUtilisateurs() {
  try {
    const reponse = await fetch("https://exemple.com");
    if (!reponse.ok) {
      throw new Error(`Erreur HTTP : ${reponse.status}`);
    }
    const donnees = await reponse.json();
    console.log("Données reçues :", donnees);
  } catch (erreur) {
    console.error("Échec de l'opération :", erreur);
  }
}


3. Créer une promesse avec new Promise
Utilisez le constructeur new Promise((resolve, reject) => { ... }) pour encapsuler une opération qui n'utilise pas nativement les promesses.

function attendre(ms) {
  return new Promise((resolve, reject) => {
    if (ms < 0) {
      reject(new Error("Le délai doit être positif."));
      return;
    }
    setTimeout(() => {
      resolve(`Attente de ${ms} ms terminée.`);
    }, ms);
  });
}

4. Combiner plusieurs promesses
Pour exécuter plusieurs promesses en parallèle, utilisez les méthodes statiques de Promise :
• Promise.all([...]) : attend que toutes réussissent, ou échoue dès qu'une seule est rejetée.
• Promise.allSettled([...]) : attend que toutes soient terminées (réussies ou rejetées) et retourne l'état de chacune.
• Promise.any([...]) : se résout dès qu'une promesse réussit.
• Promise.race([...]) : suit la première promesse qui se termine (succès ou échec)



POURQUOI UTILISER UNE PROMESSE JAVASCRIPT

Une promesse (Promise) en JavaScript permet de gérer des opérations asynchrones (comme un appel API ou la lecture d'un fichier) de manière plus lisible, structurée et fiable qu'avec des callbacks imbriqués.
• Éviter le callback hell : Elle remplace l'imbrication profonde de fonctions de rappel par un enchaînement linéaire avec .then().
• Centraliser la gestion des erreurs : Un seul bloc .catch() (ou try...catch avec async/await) intercepte les erreurs survenues à n'importe quelle étape de la chaîne.
• Enchaîner des tâches séquentielles : Chaque .then() peut transformer une donnée et renvoyer une nouvelle promesse pour l'étape suivante.
• Exécuter des tâches en parallèle : Des méthodes comme Promise.all() ou Promise.any() permettent de lancer plusieurs opérations simultanément et de réagir à leur résultat global ou au premier succès.
• Utiliser async et await : Les promesses servent de base à la syntaxe async/await, qui permet d'écrire du code asynchrone proche d'une lecture synchrone.

QUAND UTILISER UNE PROMESSE JAVASCRIPT

Utilisez une promesse (Promise) en JavaScript dès que vous devez gérer une opération asynchrone dont le résultat arrive plus tard (réussite ou échec) sans bloquer l'exécution du reste du programme

• Requêtes réseau et API : récupérer ou envoyer des données avec fetch() ou transformer d'anciennes API comme XMLHttpRequest.
• Accès aux ressources et permissions : demander l'accès au micro ou à la caméra, lire des fichiers ou interroger une base de données.
• Temporisations et animations : encapsuler un délai (setTimeout) ou attendre la fin d'une étape avant de lancer la suivante.
• Enchaînement d'étapes dépendantes : exécuter des tâches l'une après l'autre (a puis b puis c) avec .then() ou async/await, en évitant l'imbrication excessive de callbacks.
• Opérations parallèles : lancer plusieurs tâches en même temps avec Promise.all() (attendre qu'elles réussissent toutes) ou Promise.any() (prendre la première réussie).
• Gestion centralisée des erreurs : attraper les échecs d'une chaîne asynchrone avec .catch() ou un bloc try...catch dans une fonction async.