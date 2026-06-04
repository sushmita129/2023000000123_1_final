const container = document.getElementById("todoContainer");

fetch("https://jsonplaceholder.typicode.com/todos")
  .then(response => response.json())
  .then(data => {
    data.slice(0, 20).forEach(todo => {
      const card = document.createElement("div");
      card.classList.add("card");

      card.innerHTML = `
        <h3>${todo.title}</h3>
        <p>User ID: ${todo.userId}</p>
        <p class="${todo.completed ? 'completed' : 'not-completed'}">
          ${todo.completed ? "Completed" : "Not Completed"}
        </p>
      `;

      container.appendChild(card);
    });
  })
  .catch(error => {
    console.log("Error:", error);
  });