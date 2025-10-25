//*****/
document.getElementById("nickname").textContent = "Nasu";
document.getElementById("favorites").textContent = "Doro Wat";
document.getElementById("hometown").textContent = "Addis Ababa";

//******/
const spans = document.querySelectorAll("span");
spans.forEach(span => span.classList.add("listItem"));

// ******///
const img = document.createElement("img");
img.src = "nasistu.jpeg"; 
img.alt = "Nasistu Wodajo"; 
document.body.appendChild(img);

// ******//
document.querySelector("li").textContent = "YAY I WORK!";

// ******///
const newItem = document.createElement("li");
newItem.textContent = "I love coding!";
document.getElementById("myList").appendChild(newItem);

// ********///
document.getElementById("hometown").style.color = "blue";
