// Données des exercices
const exercices = [
  {
    numero: "6.1",
    enonce:
      "Ecrire un algorithme qui déclare et remplisse un tableau de 7 valeurs numériques en les mettant toutes à zéro.",
    correction: `Variables
        entier Tableau declaremp[6];
        entier i;
Debut
        Pour (i allant de 0 à 6 pas 1) faire
                declaremp[i] <-- 0;
        Fin pour
Fin`,
  },
  {
    numero: "6.2",
    enonce:
      "Ecrire un algorithme qui déclare et remplisse un tableau contenant les six voyelles de l'alphabet latin.",
    correction: `Variables 
        caractere Tableau declarempvoyelle[5];
Debut
        declarempvoyelle[0] <-- "a";
        declarempvoyelle[1] <-- "e";
        declarempvoyelle[2] <-- "i";
        declarempvoyelle[3] <-- "o";
        declarempvoyelle[4] <-- "u";
        declarempvoyelle[5] <-- "y";
Fin`,
  },
  {
    numero: "6.3",
    enonce:
      "Ecrire un algorithme qui déclare un tableau de 9 notes, dont on fait ensuite saisir les valeurs par l'utilisateur.",
    correction: `Variables
        entier Tableau note[8];
        entier i;
Debut
        Pour (i allant de 0 à 8 pas 1) faire
                ecrire"Veuillez saisir la note N°", i + 1, ":";
                lire note[i];
        fin pour
Fin`,
  },
  {
    numero: "6.4",
    enonce:
      "Que fait l'algorithme suivant ? Peut-on le simplifier avec le même résultat ?",
    correction: `Réponse : déclarer un tableau de 6 valeurs entiers, puis remplit le et en
Variable 
  entier i;
  entier Tableau Nb[5]; 
Début
  Pour (i allant de  0 à 5 pas 1 ) faire
     Nb[i] ← i * i;
  FinPour
  Pour (i allant de  0 à 5 pas 1 ) faire
     Ecrire Nb[i];
  FinPour       
Fin

Peut-on simplifier cet algorithme avec le même résultat ?
Oui bien sur en seule boucle pour.
Variable 
  entier i;
  entier Tableau Nb[5]; 
Début
  Pour (i allant de  0 à 5 pas 1 ) faire
     Nb[i] ← i * i;
     Ecrire Nb[i];
  FinPour       
Fin`,
  },
  {
    numero: "6.5",
    enonce:
      "Que fait l'algorithme suivant ? Peut-on le simplifier avec le même résultat ?",
    correction: `Réponse: il remplit un tableau de 7 entiers, puis les affiche un par un.
Variables 
        entier Tableau N[6];
        entier i, k; 
Début
        N[0] ← 1;
        Pour (k allant 1 à 6 pas 1) faire
                N[k] ← N[k-1] + 2;
        Fin pour
        Pour (i allant 0 à 6 pas 1) faire
                erire N[i];
        Fin pour
Fin

Peut-on simplifier cet algorithme avec le même résultat ?
Oui on peut le simplifier:
Variables 
        entier Tableau N[6];
        entien k;
Début
        N[0] ← 1;
        ecrire N[0];
        Pour (k allant de 1 à 6 pas 1 ) faire
                N[k] ← N[k-1] + 2;
                erire N[k];
        Fin pour
Fin`,
  },
  {
    numero: "6.6",
    enonce: "Que fait l'algorithme suivant ?",
    correction: `Réponse : cet Algorithme remplit un tableau de 8 valeurs : 1    1       2       3       5       8      13       21 (suite fibonnaci)
Variables
        entier Tableau suite[7];
        entier i;
Début
        Suite[0] ← 1;
        Suite[1] ← 1;
        Pour (i allant de 2 à 7) faire
                Suite[i] ← Suite[i-1] + Suite[i-2];
        Fin pour
        Pour i ← 0 à 7;
                erire Suite[i];
        Fin pour
Fin`,
  },
  {
    numero: "6.7",
    enonce:
      "Ecrivez la fin de l'algorithme 6.3 afin que le calcul de la moyenne des notes soit effectué et affiché à l'écran.",
    correction: `Variables
        entier Tableau note[8];
        entier i, som;
        réel moy;
Debut
        som <-- 0;
        Pour (i allant de 0 à 8 pas 1) faire
                ecrire"Veillez saisir la note N°", i + 1, ":";
                lire note[i];
                som <-- som + note[i];
        fin pour
        moy <-- som/9;
        ecrire"La moyenne est", moy;
Fin`,
  },
  {
    numero: "6.8",
    enonce:
      "Ecrivez un algorithme permettant à l'utilisateur de saisir un nombre quelconque de valeurs, qui devront être stockées dans un tableau. L'utilisateur doit donc commencer par entrer le nombre de valeurs qu'il compte saisir. Il effectuera ensuite cette saisie. Enfin, une fois la saisie terminée, le programme affichera le nombre de valeurs négatives et le nombre de valeurs positives.",
    correction: `Variables
        entier nb_souhaite, i, nb_positifs, nb_negatifs;
        entier Tableau nb[100];
Debut
        ecrire"Combien de valeurs comptez vous saisir ? ";
        lire nb_souhaite;
        
        entier Tableau nb[nb_souhaite - 1];
        nb_positifs = 0;
        nb_negatifs = 0;
        Pour (i allant de 0 à nb_souhaite - 1 pas 1) faire
                ecrire"Donnez la valeur N°", i + 1;
                lire nb[i];
                si (nb[i] >= 0) alors
                        nb_positifs <- nb_positifs+ 1;
                sinon
                        nb_negatifs <- nb_negatifs + 1;
                finsi 
        Fin pour
        ecrire"Le nombre de valeurs positifs est : ", nb_positifs, "et", nb_negatifs;
Fin`,
  },
  {
    numero: "6.9",
    enonce:
      "Ecrivez un algorithme calculant la somme des valeurs d'un tableau (on suppose que le tableau a été préalablement saisi).",
    correction: `Variables
        //on supose que l'utilisateur à saisi N valeurs entier
        entier Tableau tab[N-1];
        entier i, som;
Debut
        som = 0;
        Pour (i allant de 0 à N-1 pas 1) faire
                som = som + tab[i];
        Fin pour
        ecrire "La somme totale des valeurs du tableau est : ", som;         
Fin`,
  },
  {
    numero: "6.10",
    enonce:
      "Ecrivez un algorithme constituant un tableau, à partir de deux tableaux de même longueur préalablement saisis. Le nouveau tableau sera la somme des éléments des deux tableaux de départ.",
    correction: `Variables
        // On suppose que l'utilisateur à saisir lg valeurs 
        entier Tableau t1[], entier Tableau t2[], entier Tableau t3[];
        entier i, lg;
Debut
        Pour (i allant de 0 à lg -1 pas 1) faire
                t3[i] <- t1[i] + t2[i];
        Fin pour
Fin`,
  },
  {
    numero: "6.11",
    enonce:
      "Toujours à partir de deux tableaux précédemment saisis, écrivez un algorithme qui calcule le schtroumpf des deux tableaux. Pour calculer le schtroumpf, il faut multiplier chaque élément du tableau 1 par chaque élément du tableau 2, et additionner le tout.",
    correction: `Variables
        // On suppose que l'utilisateur à saisir les valeurs des deux tableaux
        entier Tableau t1[], entier Tableau t2[];
        entier i, N1, N2, j, s;
Debut
        s <- 0;
        Pour (i allant de 0 à N1 - 1 pas 1) faire
                Pour (j allant de 0 à N2 - 1 pas 1) faire
                        s <- s + t1[i] * t2[j];
                fin pour
        Fin pour
Fin`,
  },
  {
    numero: "6.12",
    enonce:
      "Ecrivez un algorithme qui permette la saisie d'un nombre quelconque de valeurs, sur le principe de l'ex 6.8. Toutes les valeurs doivent être ensuite augmentées de 1, et le nouveau tableau sera affiché à l'écran.",
    correction: `Variables
        entier Tableau nb[100];
        entier nb_souhaite, i ;
Debut
        ecrire"Combien de valeurs comptez vous saisir ? ";
        lire nb_souhaite;
        Pour (i allant de 0 à nb_souhaite - 1 pas 1) faire
                ecrire"Donnez la valeur N°", i + 1;
                lire nb[i];
                nb[i] <- nb[i] + 1;
                ecrire nb[i];
        Fin pour
Fin`,
  },
  {
    numero: "6.13",
    enonce:
      "Ecrivez un algorithme permettant, toujours sur le même principe, à l'utilisateur de saisir un nombre déterminé de valeurs. Le programme, une fois la saisie terminée, affiche la plus grande valeur en précisant quelle position elle occupe dans le tableau. On prendra soin d'effectuer la saisie dans un premier temps, et la recherche de la plus grande valeur du tableau dans un second temps.",
    correction: `Variables
        entier nb_souhaite, i, posimax;
        entier Tableau nb[100];
Debut
        ecrire"Combien de valeurs comptez vous saisir ? ";
        lire nb_souhaite;
        
        Pour (i allant de 0 à nb_souhaite - 1 pas 1) faire
                ecrire"Donnez la valeur N°", i + 1;
                lire nb[i];
        Fin pour
        posimax <- 0;
        Pour (i allant de 1 à nb_souhaite - 1 pas 1) faire
                si (nb[i] > nb[posimax]) alors
                        posimax <- i;
                finsi
        Fin pour
        ecrire"La plus grand valeurs est: ", nb[posimax];
        ecrire"Sa position est: " posimax;
Fin`,
  },
  {
    numero: "6.14",
    enonce:
      "Toujours et encore sur le même principe, écrivez un algorithme permettant, à l'utilisateur de saisir les notes d'une classe. Le programme, une fois la saisie terminée, affiche le nombre de ces notes supérieures à la moyenne de la classe.",
    correction: `Variables
        entier i, nb_note, som, cpt;
        réel moy;
        entier Tableau note[100];
Debut
        ecrire"Combien vous allez saisir: ";
        lire nb_note;
        note[nb_note];
        som <- 0;
        Pour (i allant de 0 à nb_note - 1 pas 1) faire
                ecrire"Saisir la note numéro ", i + 1;
                lire note[i];
                som <- som + note[i];
        Fin pour
        moy <- som/nb_note;
        cpt <- 0;
        Pour (i allant de 0 à nb_note - 1 pas 1) faire
                si ( note[i] > moy) alors
                        cpt <- cpt + 1;
                finsi
        Fin pour
        ecrire cpt, " élèves dépassent la moyenne de la classe";         
Fin`,
  }
];

// Génération des exercices
$(document).ready(function () {
  const container = $("#exercices-container");

  exercices.forEach((exercice, index) => {
    const exerciceHtml = `
                    <div class="exercise" id="exercice-${exercice.numero}">
                        <h2>Exercice ${exercice.numero}</h2>
                        <p>${exercice.enonce}</p>
                        <button class="btn correction-trigger" data-exercice="${exercice.numero}">Voir correction</button>
                        
                        <div class="correction-content" id="correction-${exercice.numero}">
                            <pre class="code-block">${exercice.correction}</pre>
                        </div>
                    </div>
                `;

    container.append(exerciceHtml);
  });

  // Gestion des clics avec votre code amélioré 
  let currentExercise = null;

  $(".correction-trigger").click(function () {
    currentExercise = $(this).closest(".exercise");
    $("#verificationModal").fadeIn(300);
  });

  $("#btnYes").click(function () {
    $("#verificationModal").fadeOut(300);
    const correctionDiv = currentExercise.find(".correction-content");

    correctionDiv.prepend(
      "<div class=\"message message-success\">✓ Merci d'avoir essayé ! C'est la meilleure approche pour progresser.</div>"
    );
    correctionDiv.slideDown(500);

    currentExercise
      .find(".correction-trigger")
      .text("Masquer la correction")
      .off("click")
      .click(function () {
        correctionDiv.slideUp(500);
        $(this)
          .text("Voir la correction")
          .off("click")
          .click(function () {
            currentExercise = $(this).closest(".exercise");
            $("#verificationModal").fadeIn(300);
          });
      });
  });

  $("#btnNo").click(function () {
    $("#verificationModal").fadeOut(300);
    const correctionDiv = currentExercise.find(".correction-content");

    correctionDiv.html(
      "<div class=\"message message-warning\">⚠️ Veuillez d'abord essayer, s'il vous plaît ! C'est comme ça que vous pouvez avancer rapidement.</div>"
    );
    correctionDiv.slideDown(500);

    setTimeout(function () {
      correctionDiv.slideUp(500);
    }, 3000);
  });

  $(window).click(function (e) {
    if ($(e.target).is("#verificationModal")) {
      $("#verificationModal").fadeOut(300);
    }
  });
});
