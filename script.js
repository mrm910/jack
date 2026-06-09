document.querySelector("form").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Request submitted! We will contact you soon.");
  this.reset();
});
