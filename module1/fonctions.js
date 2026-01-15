//Fonction basique ou fonction nommée
function somme(a, b) {
    return a + b;
}
somme(2, 3);

//Fonction avec paramètre par défaut
function multiplication(a, b, c=1) {
    return a * b * c;
}
multiplication(4, 5);//c=1 par défaut
multiplication(4, 5, 2);

//Fonction avec opérateur rest pour un nombre variable d'arguments
function somme1(...nombres) {
    let total = 0;
    for (let nombre of nombres) {
        total += nombre;
    }
    return total;
}

somme1(1, 2, 3, 4, 5);
console.log("Somme avec rest operator :", somme1(1, 2, 3, 4, 5, 6, 7, 8, 9, 10));

//Fonction 
function somme3(a,b,c){
    return a + b + c;
}
somme3(1,2,3);
somme3(2, 3); //c sera undefined
somme3(4); //b et c seront undefined

//Fonction annonyme affectée à une variable
//La variable somme3 contient une fonction anonyme (sans nom)
  let somme3=function(a,b){
    return a-b;
  }
   somme3(5,2);//Exécution de la fonction anonyme
  
 let multiplication2=function(a,b){
    return a*b;
 }
 multiplication2(3,4);//Exécution de la fonction anonyme    
let division=function(a,b){
    return a/b;
}
division(10,2);//Exécution de la fonction anonyme

let soustraction=function(a,b){
    return a-b;
}
soustraction(7,3);//Exécution de la fonction anonyme
let modulo=function(a,b){
    return a%b;
}
modulo(10,3);//Exécution de la fonction anonyme

function operation(a, b, operateur) {
    if (operateur === "addition") {
        return somme3(a, b);
    } else if (operateur === "soustraction") {
        return soustraction(a, b);
    } else if (operateur === "multiplication") {
        return multiplication2(a, b)    ;
    } else if (operateur === "division") {
        return a / b;
    }
    else if (operateur === "modulo") {
        return modulo(a, b);
    }
}
console.log("Addition :", operation(10, 5, "addition"));
console.log("Soustraction :", operation(10, 5, "soustraction"));
console.log("Multiplication :", operation(10, 5, "multiplication"));
console.log("Division :", operation(10, 5, "division"));
console.log("Modulo :", operation(10, 3, "modulo"));

/*
   arguments: 
    a : first number
    b : second number
    operateur : est fonction anonyme représentant l'opération à effectuer
   return : résultat de l'opération
 */
function caculArithmetique(a,b,operateur){
    return operateur(a,b);
}

/*
    a=8
    b=4
    operateur=function(a,b){
    return a + b;
 }
    operateur(8,4) => 12
*/
 caculArithmetique(8,4,function(a,b){
    return a + b;
 });
 //Fonction flechée équivalente
  caculArithmetique(8,4,(a,b) => a + b );

 caculArithmetique(8,4,function(a,b){
    return a - b;
 });

 caculArithmetique(8,4,function(a,b){
    return a * b;
 });

 caculArithmetique(8,4,function(a,b){
    return a / b;
 });

 caculArithmetique(8,3,function(a,b){
    return a % b;
 });

 //Fonction fléchée (arrow function) affectée à une variable
 /*
   Une fonction fléchée est une syntaxe plus concise pour écrire des fonctions anonymes.
    c'est a dire elle contient une instruction return implicite.
  */
 let addition=function(a,b){
    return a + b;
 }
// Fonction fléchée équivalente
 let addition1=(a,b) => a + b;  

 let addition2=function(a,b){
    console.log("La somme est ",a+b);
    return a + b;
    
 };
 // Fonction fléchée équivalente
 let addition3=(a,b) => {
    console.log("La somme est ",a+b);
    return a + b;
 };

 //Fonctions flechees sur les tableaux
 let nombres=[1,2,3,4,5];

//Utilisation de la méthode map avec une fonction fléchée pour doubler chaque élément du tableau
let doubles=nombres.map( nombre => nombre * 2 );//Résultat : [2,4,6,8,10]
//Fonctions anonymes équivalentes
 doubles=nombres.map( function(nombre) { return nombre * 2; } );
console.log("Nombres doublés avec map et fonction fléchée :", doubles);


/*
   <ul>
    <li>pomme</li>
    <li>banane</li>
    <li>cerise</li>
   </ul>
    let prenom="Jean";
    "Bonjour"+prenom => "Bonjour Jean"
   ``(altgr+7): opérateur de template literal pour insérer des expressions dans une chaîne de caractères
    `Bonjour ${prenom}` => "Bonjour Jean"
 */
let liste=["pomme","banane","cerise"]; 
let elementsHTML=liste.map( fruit => `<li>${fruit}</li>` );
console.log("Éléments HTML générés avec map et fonction fléchée :", elementsHTML); 

//Resultat ["<li>pomme</li>","<li>banane</li>","<li>cerise</li>"]

//Filtrer les nombres pairs du tableau
let pairs=nombres.filter( nombre => nombre % 2 === 0 );//Résultat : [2,4]
//Fonctions anonymes équivalentes
 pairs=nombres.filter( function(nombre) { return nombre % 2 === 0; } );
console.log("Nombres pairs avec filter et fonction fléchée :", pairs);

//find pour trouver le premier nombre supérieur à 3
let premierPair=nombres.find( nombre => nombre % 2 === 0 );//Résultat : 4
//Fonctions anonymes équivalentes
 premierPair=nombres.find( function(nombre) { return nombre % 2 === 0; } );
console.log("Premier nombre pair avec find et fonction fléchée :", premierPair);


//Somme des nombres 
function sommeNombres(tableau){
    let total=0;
    for(let nombre of tableau){
        total+=nombre;
    }
    return total;
}
console.log("Somme des nombres avec fonction classique :", sommeNombres(nombres));
//Utilisation de reduce pour calculer la somme des éléments du tableau
let sommeTotale=nombres.reduce( (total, nombre) => total + nombre, 0 );//Résultat : 15
//Fonctions anonymes équivalentes
 sommeTotale=nombres.reduce( function(total, nombre) { return total + nombre; }, 0 );
console.log("Somme totale avec reduce et fonction fléchée :", sommeTotale);

//Trier les nombres par ordre croissant
let nombresTries=nombres.sort( (a, b) => a - b );//Résultat : [1,2,3,4,5]
//Fonctions anonymes équivalentes
 nombresTries=nombres.sort( function(a, b) { return a - b; } );
console.log("Nombres triés avec sort et fonction fléchée :", nombresTries);

//Tri decroissant
nombresTries=nombres.sort( (a, b) => b - a );//Résultat : [5,4,3,2,1]
//Fonctions anonymes équivalentes
 nombresTries=nombres.sort( function(a, b) { return b - a; } );
console.log("Nombres triés en ordre décroissant avec sort et fonction fléchée :", nombresTries);

//Au moins un element supérieur à 4
let auMoinsUnSup4=nombres.some( nombre => nombre > 4 );//Résultat : true
//Fonctions anonymes équivalentes
 auMoinsUnSup4=nombres.some( function(nombre) { return nombre > 4; } );
console.log("Au moins un nombre supérieur à 4 avec some et fonction fléchée :", auMoinsUnSup4);

//Tous les éléments sont supérieurs à 3
let tousSup3=nombres.every( nombre => nombre > 3 );//Résultat : false
//Fonctions anonymes équivalentes
 tousSup3=nombres.every( function(nombre) { return nombre > 3; } );
console.log("Tous les nombres sont supérieurs à 3 avec every et fonction fléchée :", tousSup3);

//Copie Tableau  ou tableau
/* 
  let fruits=["pomme","banane","cerise"];
   //Attention Erreur de copie par référence
   let autresFruits=fruits; 
*/
let fruits=["pomme","banane","cerise"];
//Copie correcte avec l'opérateur de décomposition (spread operator)
let autresFruits=[...fruits];
console.log("Fruits copiés avec spread operator :", autresFruits);
//Copie avec map
let encorePlusDeFruits=fruits.map( fruit => fruit );
console.log("Fruits copiés avec map et fonction fléchée :", encorePlusDeFruits);

//copie avec slice
let copieFruits=fruits.slice(); //copie des éléments d'index 1 à 2
console.log("Fruits copiés avec slice :", copieFruits);

//Copie Objet

 let personne={
    nom:"Dupont",
    age:25,
    profession:"Ingénieur"
 };
//Copie correcte avec l'opérateur de décomposition (spread operator)
 let autrePersonne={...personne};
 console.log("Personne copiée avec spread operator :", autrePersonne);
    
    //Copie avec Object.assign
    let copiePersonne=Object.assign({},personne);
    console.log("Personne copiée avec Object.assign :", copiePersonne);

    //Modification les propriétés d'un objet lors de la copie
      let personneModifiee={...personne};
      personneModifiee.profession="Architecte";
      console.log("Personne modifiée après copie avec spread operator :", personneModifiee);

      personneModifiee={...personne,profession:"Architecte"};
      console.log("Personne modifiée lors de la copie avec spread operator :", personneModifiee);

    let personneModifiee2=Object.assign({},personne,{profession:"Architecte"});
    console.log("Personne modifiée lors de la copie avec Object.assign :", personneModifiee2);


   