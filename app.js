let btn = document.getElementById("btn");
let container = document.getElementById("container");

// Parse existing notes or use empty array if none exist
let notes = JSON.parse(localStorage.getItem("notes")) || [];

function update() {
  container.innerHTML = ""; // clear container before rendering
  notes.forEach((e) => {
    let item = document.createElement("div");
    item.innerHTML = `
      <h2>${e.name}</h2>
      <p>${e.text}</p>
    `;
    item.classList.add("item");
    container.appendChild(item);
  });
  localStorage.setItem("notes", JSON.stringify(notes));
}

btn.addEventListener("click", () => {
  let name = prompt("Enter the name of the note");
  let text = prompt("Enter the note");
  if (name && text) {
    notes.push({ name: name, text: text });
    update();
  }
});

// Render existing notes on page load
update();
