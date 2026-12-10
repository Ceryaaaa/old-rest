const tbssil = document.getElementById("sandwich-mjmo3");
const blassa = document.getElementById("put_zone");
const tabla = document.querySelector(".tabla-tswira");

function zidMokawin(mokawin) {
  const tswira = document.createElement("img");
  tswira.src = "assets/" + mokawin + ".png";
  tswira.dataset.item = mokawin;
  tswira.style.zIndex = tbssil.children.length + 1;

  tswira.onload = function () {
    if (tabla.naturalWidth > 0) {
      const scale = tabla.clientWidth / tabla.naturalWidth;
      tswira.style.width = tswira.naturalWidth * scale + "px";
    }
  };

  tbssil.appendChild(tswira);
}

function nqqesMokawin(mokawin) {
  const tsawer = tbssil.querySelectorAll("img");
  for (let i = tsawer.length - 1; i >= 0; i--) {
    if (tsawer[i].dataset.item === mokawin) {
      tsawer[i].remove();
      break;
    }
  }
}

document.querySelectorAll(".zid-btn").forEach(function (zar) {
  zar.addEventListener("click", function () {
    zidMokawin(zar.dataset.item);
  });
});

document.querySelectorAll(".nqqes-btn").forEach(function (zar) {
  zar.addEventListener("click", function () {
    nqqesMokawin(zar.dataset.item);
  });
});

document.querySelectorAll(".mokawin-tswira").forEach(function (tswira) {
  tswira.addEventListener("dragstart", function (hadat) {
    hadat.dataTransfer.setData("text/plain", tswira.dataset.item);
  });
});

blassa.addEventListener("dragover", function (hadat) {
  hadat.preventDefault();
});

blassa.addEventListener("drop", function (hadat) {
  hadat.preventDefault();
  const mokawin = hadat.dataTransfer.getData("text/plain");
  if (mokawin) {
    zidMokawin(mokawin);
  }
});

document.getElementById("msseh-btn").addEventListener("click", function () {
  tbssil.innerHTML = "";
});

document.getElementById("serve-btn").addEventListener("click", function () {
  if (tbssil.children.length === 0) {
    alert("Tbssil khawi! Zid chi haja b3da.");
  } else {
    alert("Bssahtek! Your sandwich is served.");
    tbssil.innerHTML = "";
  }
});