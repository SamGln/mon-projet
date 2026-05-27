
let choix;
let premierNombre;
let deuxiemeNombre;
let resultat;

function addition(nombreA, nombreB) {
    resultat = nombreA + nombreB;
    return resultat; 
}

function multiplication(nombreA, nombreB) {
    resultat = nombreA * nombreB;
    return resultat;
}

function soustraction(nombreA, nombreB) {
    resultat = nombreA - nombreB;
    return resultat;
}

function division(nombreA, nombreB) {
    if (nombreB == 0) {
        // alert("Impossible de diviser par 0");
        throw new Error("Impossible de diviser par 0");
        
    }
            
    resultat = nombreA / nombreB;
    return resulat;
}

do {
    choix = prompt("Que souhaitez-vous faire ?\n\n 1 - Addition\n 2 - Multiplication\n 3 - Soustraction\n 4 - Division \n");
} while ((choix != 1 && choix != 2 && choix != 3 && choix != 4) || (choix == "" || choix == null));

do {
    premierNombre = Number(prompt("Entrez le premier nombre"));
    deuxiemeNombre = Number(prompt("Entrez le deuxième nombre"));
} while (isNaN(premierNombre) && isNaN(deuxiemeNombre));


try {
     switch (choix) {
        case "1":
            addition(premierNombre, deuxiemeNombre);     
            break;

        case "2":
            multiplication(premierNombre, deuxiemeNombre);
            break;

        case "3":
            soustraction(premierNombre, deuxiemeNombre);
            break;

        case "4":
            division(premierNombre, deuxiemeNombre);
            break;

        default:
            throw new Error("Une erreur est survenue");
}

alert("Resulat = " + resultat);

} catch (error) {
    alert(error);
} 