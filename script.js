function watchTrailer(url) {
  document.getElementById("trailerModal").style.display = "flex";
  document.getElementById("trailerFrame").src = url;
}
function closeTrailer() {
  document.getElementById("trailerModal").style.display = "none";
  document.getElementById("trailerFrame").src = "";
}
function showDescription(text) {
  alert(text);
}
