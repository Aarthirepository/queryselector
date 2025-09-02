// Write the code as shown in the video below:

// Write answer to the questions asked below:
const mainheading = document.querySelector("#main-heading");
mainheading.style.textAlign = "right";
mainheading.style.borderRadius = "10px";

const basketheading = document.querySelector("#basket-heading");
basketheading.style.color = "brown";
basketheading.style.margin = "30px";

const fruit = document.querySelector(".fruits");
fruit.style.backgroundColor = "grey";
fruit.style.margin = "30px";
fruit.style.padding = "30px";
fruit.style.borderRadius = "5px";
fruit.style.backgroundColor = "gray";
fruit.style.listStyleType = "none";

const oddfruits = document.querySelectorAll(".fruit:nth-child(odd)");
for (let i = 0; i < oddfruits.length; i++) {
  oddfruits[i].style.backgroundColor = "lightgray";
  oddfruits[i].style.borderRadius = "5px";
  oddfruits[i].style.padding = "5px";
  oddfruits[i].style.margin = "2px";
}

const evenfruits = document.querySelectorAll(".fruit:nth-child(even)");
for (let i = 0; i < evenfruits.length; i++) {
  evenfruits[i].style.backgroundColor = "brown";
  evenfruits[i].style.borderRadius = "5px";
  evenfruits[i].style.padding = "5px";
  evenfruits[i].style.margin = "2px";
  evenfruits[i].style.color = "white";
}
