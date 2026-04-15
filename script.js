document.getElementById("ticketForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const nombre = document.getElementById("nombre").value;
  const problema = document.getElementById("problema").value;

  const li = document.createElement("li");
  li.textContent = nombre + ": " + problema;

  document.getElementById("listaTickets").appendChild(li);
});
