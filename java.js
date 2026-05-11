const btnCari = document.getElementById("btnCari");

btnCari.addEventListener("click", function () {

  alert("🎓 Selamat datang di Batam Campus Finder!");

  btnCari.innerHTML = "Cari Kampus 🔍";

  btnCari.style.background = "#1e88e5";
  btnCari.style.color = "white";

});

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("keyup", function () {

  const keyword = searchInput.value.toLowerCase();

  const items = document.querySelectorAll(".item");

  items.forEach(function(item){

    const text = item.innerText.toLowerCase();

    if(text.includes(keyword)){
      item.style.display = "flex";
    }else{
      item.style.display = "none";
    }

  });

});