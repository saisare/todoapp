const API = "http://127.0.0.1:5000";

// Charger les tâches
async function loadTodos() {
  try {
    console.log("📥 Chargement des tâches...");
    const res = await fetch(`${API}/todos`);
    
    if (!res.ok) {
      throw new Error(`Erreur API: ${res.status} ${res.statusText}`);
    }
    
    const todos = await res.json();
    console.log("✓ Tâches reçues:", todos);

    const list = document.getElementById("todo-list");
    list.innerHTML = "";

    if (!Array.isArray(todos)) {
      throw new Error("Réponse API invalide (pas un tableau)");
    }

    if (todos.length === 0) {
      list.innerHTML = '<li class="list-group-item text-muted">Aucune tâche. Ajoutez-en une!</li>';
      return;
    }

    todos.forEach(todo => {
      const li = document.createElement("li");
      li.className = `list-group-item d-flex justify-content-between align-items-center ${
        todo.done ? "list-group-item-success" : "list-group-item-warning"
      }`;

      li.innerHTML = `
        <span style="text-decoration: ${todo.done ? 'line-through' : 'none'}">${todo.title}</span>
        <div>
          <button class="btn btn-sm btn-secondary me-2" onclick="toggleTodo(${todo.id})" title="Marquer comme ${todo.done ? 'non' : ''} fait">
            ✔
          </button>
          <button class="btn btn-sm btn-danger" onclick="deleteTodo(${todo.id})" title="Supprimer">
            ✖
          </button>
        </div>
      `;
      list.appendChild(li);
    });
  } catch (err) {
    console.error("❌ Erreur loadTodos:", err);
    const list = document.getElementById("todo-list");
    list.innerHTML = `<li class="list-group-item text-danger">Erreur: ${err.message}</li>`;
  }
}

// Ajouter
document.getElementById("todo-form").addEventListener("submit", async e => {
  e.preventDefault();
  const title = document.getElementById("title").value;

  if (!title.trim()) {
    alert("Veuillez entrer une tâche");
    return;
  }

  try {
    console.log("📤 Ajout de tâche:", title);
    const res = await fetch(`${API}/todos`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title })
    });

    if (!res.ok) {
      throw new Error(`Erreur API: ${res.status} ${res.statusText}`);
    }

    console.log("✓ Tâche ajoutée");
    document.getElementById("title").value = "";
    loadTodos();
  } catch (err) {
    console.error("❌ Erreur ajout:", err);
    alert(`Erreur: ${err.message}`);
  }
});

// Toggle
async function toggleTodo(id) {
  try {
    console.log("🔄 Toggle tâche id:", id);
    const res = await fetch(`${API}/todos/${id}/toggle`, { method: "POST" });
    if (!res.ok) throw new Error(`Erreur: ${res.status}`);
    console.log("✓ Tâche togglée");
    loadTodos();
  } catch (err) {
    console.error("❌ Erreur toggle:", err);
    alert(`Erreur: ${err.message}`);
  }
}

// Delete
async function deleteTodo(id) {
  if (!confirm("Êtes-vous sûr?")) return;
  try {
    console.log("🗑️ Suppression tâche id:", id);
    const res = await fetch(`${API}/todos/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error(`Erreur: ${res.status}`);
    console.log("✓ Tâche supprimée");
    loadTodos();
  } catch (err) {
    console.error("❌ Erreur suppression:", err);
    alert(`Erreur: ${err.message}`);
  }
}

// Initialisation
console.log("🚀 TodoApp démarrée");
loadTodos();
