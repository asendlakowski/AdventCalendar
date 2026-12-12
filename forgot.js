const user = localStorage.getItem("selectedUser");   // "mom", "dad", or null
console.log("user is", user);

if (!user) {
  window.location.href = "index.html";   // nobody selected, send them back to login
} else {
  document.getElementById("naughty-img").src = `${user}-naughty-list.png`;
  document.getElementById("naughty-img").alt = `${user} on naughty list`;
}