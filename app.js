const randomBtn = document.getElementById("randomBtn");
const ideaText = document.getElementById("ideaText");
const editor = document.getElementById("editor");
const editToggle = document.getElementById("editToggle");
const addIdeaBtn = document.getElementById("addIdea");
const newIdeaInput = document.getElementById("newIdea");
const ideaList = document.getElementById("ideaList");

let ideas = JSON.parse(localStorage.getItem("ideas")) || [];

function saveIdeas() {
  localStorage.setItem("ideas", JSON.stringify(ideas));
  renderIdeas();
}

function renderIdeas() {
  ideaList.innerHTML = "";
  ideas.forEach((idea, index) => {
    const li = document.createElement("li");
    li.textContent = idea;
    li.onclick = () => {
      ideas.splice(index, 1);
      saveIdeas();
    };
    ideaList.appendChild(li);
  });
}

randomBtn.onclick = () => {
  if (ideas.length === 0) return;
  const choice = ideas[Math.floor(Math.random() * ideas.length)];
  ideaText.textContent = choice;
  ideaText.classList.remove("placeholder");
};

addIdeaBtn.onclick = () => {
  const value = newIdeaInput.value.trim();
  if (!value) return;
  ideas.push(value);
  newIdeaInput.value = "";
  saveIdeas();
};

editToggle.onclick = () => {
  editor.classList.toggle("hidden");
};

renderIdeas();