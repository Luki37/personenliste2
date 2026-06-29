const listFirstName = ["Ueli", "Sandra", "Hans", "Yvonne"];
const listLastName = ["Möckli", "Ruh", "Fuchs", "Schönbächler"];
const listAge = ["8", "6", "9", "12"];

function add() {
  const content = document.createElement("div");

  const randomFirstName =
    listFirstName[Math.floor(Math.random() * listFirstName.length)];
  console.log(randomFirstName);

  const randomLastName =
    listLastName[Math.floor(Math.random() * listLastName.length)];
  console.log(randomLastName);

  const randomAge = listAge[Math.floor(Math.random() * listAge.length)];
  console.log(randomAge);

  const vorname = document.createTextNode("Vorname: ");
  const firstName = document.createElement("span");
  firstName.textContent = randomFirstName;

  const nachname = document.createTextNode("Nachname: ");
  const lastName = document.createElement("span");
  lastName.textContent = randomLastName;

  const alter = document.createTextNode("Alter: : ");
  const age = document.createElement("span");
  age.textContent = randomAge;

  content.classList.add("content");

  content.appendChild(vorname);
  content.appendChild(firstName);
  content.appendChild(document.createElement("br"));
  content.appendChild(nachname);
  content.appendChild(lastName);
  content.appendChild(document.createElement("br"));
  content.appendChild(alter);
  content.appendChild(age);
  content.appendChild(document.createElement("br"));

  document.getElementById("wrapper").appendChild(content);
}
