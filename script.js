// definir les variables
let myInput = document.querySelector("#psw");
let letter = document.querySelector("#letter");
let number = document.querySelector("#number");
let length = document.querySelector("#length");
let capital = document.querySelector("#capital");

// lorque l'utilisateur click dans le champs mdp, on affiche les messages
myInput.onfocus = () => {
  document.querySelector(".message").style.display = "block";
};

// lorque l'utilisateur tape quelque chose dans le champs mpd
myInput.onkeyup = () => {
  let lowerCaseLetters = /[a-z]/g;
  let upperCase = /[A-Z]/g;
  let caseNumber = /[0-9]/g;
  let lengthCase = myInput.value.length;

  // Vérif lettre minuscule
  if (myInput.value.match(lowerCaseLetters)) {
    letter.classList.remove("invalid");
    letter.classList.add("valid");
  } else {
    letter.classList.remove("valid");
    letter.classList.add("invalid");
  }

  // Vérif chiffre
  if (myInput.value.match(caseNumber)) {
    number.classList.remove("invalid");
    number.classList.add("valid");
  } else {
    number.classList.remove("valid");
    number.classList.add("invalid");
  }

  // Vérif longueur >= 8
  if (lengthCase >= 8) {
    length.classList.remove("invalid");
    length.classList.add("valid");
  } else {
    length.classList.remove("valid");
    length.classList.add("invalid");
  }

  // Vérif majuscule
  if (myInput.value.match(upperCase)) {
    capital.classList.remove("invalid");
    capital.classList.add("valid");
  } else {
    capital.classList.remove("valid");
    capital.classList.add("invalid");
  }
};

// lorque l'utilisateur click hors du  champs mdp, on masque les messages
myInput.onblur = () => {
  document.querySelector(".message").style.display = "none";
};
