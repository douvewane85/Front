//let permet la déclaration de variables avec une portée de bloc({}),
//var permet la déclaration de variables avec une portée globale ou de fonction, 
// const permet de déclarer des constantes dont la valeur ne peut pas être modifiée.

let age=30;
const isActive=true;

if(age>18){
    let message="Vous êtes majeur.";
    if(isActive){  
        let prenom="Jean"; 
         console.log(message); // Accessible ici
        console.log("Âge :", age);
         console.log("Prenom :", prenom);
    }
      console.log(message); // Accessible ici
      //console.log(prenom); // Erreur : prenom n'est pas défini ici
}

//console.log(message); // Erreur : message n'est pas défini ici

age=31; // Modification de la variable var

console.log("Âge modifié :", age);

//isActive=false; // Erreur : on ne peut pas modifier une constante
console.log("Actif :", isActive);