let entries = JSON.parse(localStorage.getItem("diary")) || [];

function saveToStorage() {
  localStorage.setItem("diary", JSON.stringify(entries));
  renderEntries();
}

function addEntry() {
  let title = document.getElementById("title").value;
  let content = document.getElementById("content").value;

  if (!title || !content) return;

  let entry = {
    id: Date.now(),
    title,
    content,
    date: new Date().toLocaleString()
  };

  entries.unshift(entry);

  document.getElementById("title").value = "";
  document.getElementById("content").value = "";

  saveToStorage();
}

function deleteEntry(id) {
  entries = entries.filter(e => e.id !== id);
  saveToStorage();
}

function renderEntries() {
  let container = document.getElementById("entries");
  container.innerHTML = "";

  entries.forEach(entry => {
    container.innerHTML += `
      <div class="entry">
        <h3>${entry.title}</h3>
        <div class="date">${entry.date}</div>
        <p>${entry.content}</p>
        <button class="delete" onclick="deleteEntry(${entry.id})">Delete</button>
      </div>
    `;
  });
}

renderEntries();