/*
   number: est un type de données utilisé pour représenter des valeurs numériques,
   qu'elles soient entières ou à virgule flottante.
   string: est un type de données utilisé pour représenter des séquences de caractères,
   comme des mots ou des phrases.
   boolean: est un type de données qui ne peut avoir que deux valeurs possibles : true (vrai) ou false (faux).
   array: est un type de données utilisé pour stocker une collection ordonnée d'éléments,
   qui peuvent être de différents types.
   object: est un type de données complexe qui permet de stocker des collections de paires clé-valeur,
   où chaque clé est une chaîne de caractères et chaque valeur peut être de n'importe quel type de données.
   null: est un type de données spécial qui représente l'absence intentionnelle de toute valeur ou objet.
   undefined: est un type de données qui indique qu'une variable n'a pas été initialisée ou qu'une propriété d'un objet n'existe pas.

*/
//Declation de Number
//Difference entre number primitif et object Number
//Le type primitif number est plus léger et plus rapide à manipuler,
//tandis que l'objet Number offre des fonctionnalités supplémentaires via ses méthodes intégrées.
let nombre = 42; // number
let nombreEntier = new Number(42); // number
let nombrequDecimale = 3.14; // number



//Déclaration de types de données String
let texte = "Bonjour, le monde!"; // string
let texteObjet = new String("Bonjour, le monde!"); // string

//Fonctions utiles pour les chaînes de caractères
console.log("Longueur du texte :", texte.length); // Longueur de la chaîne
console.log("Texte en majuscules :", texte.toUpperCase()); // Convertir en majuscules
console.log("Texte en minuscules :", texte.toLowerCase()); // Convertir en minuscules
console.log("Index de 'le' :", texte.indexOf("le")); // Trouver l'index d'une sous-chaîne
console.log("Remplacer 'monde' par 'JavaScript' :", texte.replace("monde", "JavaScript")); // Remplacer une sous-chaîne
console.log("Extraire une portion de texte :", texte.slice(0, 7)); // Extraire une portion de la chaîne [0,7[
//contains pour vérifier la présence d'une sous-chaîne
console.log("Le texte contient-il 'Bonjour' ? :", texte.includes("Bonjour")); // true
//startsWith pour vérifier le début de la chaîne
console.log("Le texte commence-t-il par 'Bonjour' ? :", texte.startsWith("Bonjour")); // true
//endsWith pour vérifier la fin de la chaîne
console.log("Le texte se termine-t-il par 'monde!' ? :", texte.endsWith("monde!")); // true
//split pour diviser une chaîne en un tableau
let mots = texte.split(", "); // Divise la chaîne en un tableau de mots
console.log("Tableau de mots :", mots);


let estVrai = true; // boolean
let estFaux = new Boolean(false); // boolean

let valeurNulle = null; // null
let valeurIndefinie; // undefined


let tableau = [1, 2, 3, "quatre", "cinq"]; // array
//Manière alternative de déclarer un tableau
let autreTableau = new Array(10, 20, 30, "quarante", "cinquante"); // array
//Manipulation des tableaux
console.log("Premier élément du tableau :", tableau[0]); // Accès au premier élément
console.log("Longueur du tableau :", tableau.length); // Longueur du tableau
//Boucle pour parcourir les éléments du tableau
for (let i = 0; i < tableau.length; i++) {
    console.log("Élément à l'index", i, ":", tableau[i]);
}
//ou 
for (let element of tableau) {
    console.log("Élément du tableau :", element);
}

//Fonctions utiles pour les tableaux
tableau.push("six"); // Ajoute un élément à la fin du tableau
console.log("Tableau après push :", tableau);

let dernierElement = tableau.pop(); // Retire le dernier élément du tableau
console.log("Élément retiré avec pop :", dernierElement);
console.log("Tableau après pop :", tableau);

//slice pour extraire une portion du tableau
let portion = tableau.slice(1, 4); // Extrait les éléments aux index 1, 2 et 3
console.log("Portion extraite avec slice :", portion);

//concat pour fusionner deux tableaux
let tableauFusionne = tableau.concat(autreTableau);
console.log("Tableau fusionné avec concat :", tableauFusionne);

//join pour créer une chaîne à partir des éléments du tableau
let chaine = tableau.join(", ");
console.log("Chaîne créée avec join :", chaine);

//splice pour modifier le tableau
tableau.splice(2, 1, "TROIS"); // Remplace l'élément à l'index 2 par "TROIS"
console.log("Tableau après splice :", tableau);

//Recherche d'un élément dans le tableau
//Si l'élément n'est pas trouvé, indexOf retourne -1
let index = tableau.indexOf("quatre");
console.log("Index de 'quatre' dans le tableau :", index);

//contains pour vérifier la présence d'un élément
let contientCinq = tableau.includes("cinq");
console.log("Le tableau contient-il 'cinq' ? :", contientCinq); // true

//Déclaration de types de données Object
//Manière littérale de déclarer un objet
let objet = { nom: "Alice", age: 25 }; // object

//Manière alternative de déclarer un objet
let autreObjet = new Object();
autreObjet.nom = "Bob";
autreObjet.age = 30;

//Accès aux propriétés de l'objet
console.log("Nom de l'objet :", objet.nom);
console.log("Nom de l'objet :", objet["nom"]);
//Modification des propriétés de l'objet
objet.age = 26;
console.log("Âge modifié de l'objet :", objet.age);

//Ajout de nouvelles propriétés
objet.profession = "Développeur";
console.log("Objet après ajout de propriété :", objet);

//Suppression de propriétés
delete objet.profession;
console.log("Objet après suppression de propriété :", objet);

//Itération sur les propriétés d'un objet
for (let cle in objet) {
    console.log("Clé :", cle, ", Valeur :", objet[cle]);
}

//Méthodes utiles pour les objets
let cles = Object.keys(objet); // Récupère les clés de l'objet [nom, age ]
console.log("Clés de l'objet :", cles);

let valeurs = Object.values(objet); // Récupère les valeurs de l'objet [ "Alice", 26 ]
console.log("Valeurs de l'objet :", valeurs);

let entrees = Object.entries(objet); // Récupère les paires clé-valeur de l'objet [ [ 'nom', 'Alice' ], [ 'age', 26 ] ]
console.log("Entrées de l'objet :", entrees);

//Fusionner des objets
let person={ nom: "Charlie", age: 28 };
let details={ profession: "Designer", ville: "Paris" };
let objetFusionne = Object.assign({}, person, details);// Fusionne person et details dans un nouvel objet {nom: "Charlie", age: 28 , profession: "Designer", ville: "Paris" }
console.log("Objet fusionné avec Object.assign :", objetFusionne); 

//ou avec l'opérateur spread 
let objetFusionneSpread = { ...person, ...details };
console.log("Objet fusionné avec l'opérateur spread :", objetFusionneSpread);

//Vérifier l'existence d'une propriété
let aNom = person.hasOwnProperty("nom");
console.log("L'objet a-t-il une propriété 'nom' ? :", aNom);

//Type Function


