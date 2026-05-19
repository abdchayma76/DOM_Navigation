// ==========================
// Exercice 1 : firstElementChild
// ==========================

// 1. Sélectionner la liste
let listeColors = document.getElementById("colors");

// 2. Récupérer le premier élément
let premier = listeColors.firstElementChild;

// 3. Modifier le style
premier.style.backgroundColor = "yellow";
premier.style.color = "red";

// ==========================
// Exercice 2 : lastElementChild
// ==========================

// 1. Sélectionner la liste
let listeAnimals = document.getElementById("animals");

// 2. Récupérer le dernier élément
let dernier = listeAnimals.lastElementChild;

// 3. Modifier le style
dernier.style.backgroundColor = "lightblue";

// 4. Modifier le texte
dernier.textContent = "Tiger";

// ==========================
// Exercice 3 : Premier enfant de plusieurs listes
// ==========================

// 1. Sélectionner toutes les listes
let listes = document.querySelectorAll("ul");

// 2. Utiliser forEach()
listes.forEach(function (liste) {
  // 3. Sélectionner le premier <li>
  let premierLi = liste.firstElementChild;

  // 4. Mettre la couleur en vert
  premierLi.style.color = "green";
});

// ==========================
// Exercice 4 : nextElementSibling
// ==========================

// 1. Sélectionner "HTML"
let html = document.getElementById("html");

// 2. Récupérer l'élément suivant
let suivant = html.nextElementSibling;

// 3. Changer la couleur de fond
suivant.style.backgroundColor = "orange";

// ==========================
// Exercice 5 : previousElementSibling
// ==========================

// 1. Sélectionner "Rome"
const rome = document.getElementById("rome");

// 2. Récupérer l’élément précédent
const precedent = rome.previousElementSibling;

// 3. Modifier la taille du texte
precedent.style.fontSize = "30px";

// ==========================
// Exercice 6 : Navigation entre listes
// ==========================

// 1. Sélectionner la liste "fruits"
let fruits = document.getElementById("fruits");

// 2. Récupérer la liste suivante
let listeSuivante = fruits.nextElementSibling;

// 3. Changer le fond
listeSuivante.style.backgroundColor = "pink";

// ==========================
// Exercice 7 : parentElement
// ==========================

// 1. Sélectionner le paragraphe
let text = document.getElementById("text");

// 2. Récupérer son parent
let parent = text.parentElement;

// 3. Modifier le style
parent.style.border = "2px solid black";
parent.style.backgroundColor = "gray";
parent.style.padding = "20px";

// ==========================
// Exercice 8 : children
// ==========================

// 1. Sélectionner la liste
let numbers = document.getElementById("numbers");

// 2. Afficher tous les enfants dans la console
console.log(numbers.children);

// 3. Changer le fond du troisième enfant
numbers.children[2].style.backgroundColor = "lightgreen";

// ==========================
// Exercice 9 : Boucle sur children
// ==========================

// 1. Sélectionner la liste
let students = document.getElementById("students");

// 2. Sélectionner tous les enfants
let enfants = students.children;

// 3. Utiliser Array.from()
Array.from(enfants).forEach(function (etudiant) {
  // 4. Modifier le style
  etudiant.style.color = "white";
  etudiant.style.backgroundColor = "black";
  etudiant.style.margin = "10px";
});

// ==========================
// Exercice 10 : Navigation complète
// ==========================

// 1. Sélectionner le <h2>
let title = document.getElementById("title");

// 2. Récupérer le parent
let card = title.parentElement;

// 3. Récupérer l’élément suivant
let description = title.nextElementSibling;

// 4. Ajouter des couleurs différentes
title.style.color = "blue";

card.style.backgroundColor = "lightgray";
card.style.padding = "20px";

description.style.color = "red";
