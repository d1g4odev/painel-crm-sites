// Prévia estática: faz o tema e as abas do funil funcionarem e avisa que nada é salvo.
(function () {
  var html = document.documentElement;
  try {
    var t = localStorage.getItem("previa-tema");
    if (t) html.setAttribute("data-theme", t);
  } catch (e) {}

  var timer;
  function avisar(texto) {
    var el = document.querySelector(".previa-toast");
    if (!el) {
      el = document.createElement("div");
      el.className = "previa-toast";
      el.setAttribute("role", "status");
      document.body.appendChild(el);
    }
    el.textContent = texto;
    clearTimeout(timer);
    timer = setTimeout(function () {
      el.remove();
    }, 2600);
  }

  document.addEventListener("click", function (ev) {
    var alvo = ev.target.closest("button, a, select");
    if (!alvo) return;

    // tema (claro / escuro / automático)
    var grupo = alvo.closest('[role="radiogroup"][aria-label="Tema"]');
    if (grupo && alvo.tagName === "BUTTON") {
      var botoes = grupo.querySelectorAll("button");
      var i = Array.prototype.indexOf.call(botoes, alvo);
      var valor = i === 0 ? "light" : i === 1 ? "dark" : null;
      if (valor) html.setAttribute("data-theme", valor);
      else html.removeAttribute("data-theme");
      try {
        valor ? localStorage.setItem("previa-tema", valor) : localStorage.removeItem("previa-tema");
      } catch (e) {}
      botoes.forEach(function (b, j) {
        b.setAttribute("aria-checked", String(j === i));
      });
      return;
    }

    // abas do funil no celular
    if (alvo.getAttribute("role") === "tab") {
      var abas = Array.prototype.slice.call(alvo.parentElement.children);
      var k = abas.indexOf(alvo);
      abas.forEach(function (a, j) {
        a.setAttribute("aria-selected", String(j === k));
        a.classList.toggle("bg-surface", j === k);
        a.classList.toggle("font-medium", j === k);
      });
      document.querySelectorAll("section[aria-label]").forEach(function (s, j) {
        if (!s.classList.contains("lg:flex")) return;
        s.classList.toggle("hidden", j !== k);
        s.classList.toggle("flex", j === k);
      });
      return;
    }

    if (alvo.tagName === "A") {
      var href = alvo.getAttribute("href") || "";
      if (href === "#" || href.indexOf("wa.me") > -1) {
        ev.preventDefault();
        avisar(href.indexOf("wa.me") > -1 ? "No painel de verdade, isto abre o WhatsApp com a mensagem pronta." : "Esta tela não faz parte da prévia.");
      }
      return;
    }
    if (alvo.tagName === "BUTTON") {
      ev.preventDefault();
      avisar("Na prévia os botões não salvam nada. Instale o painel para usar de verdade.");
    }
  });

  document.addEventListener("submit", function (ev) {
    ev.preventDefault();
    avisar("Na prévia os botões não salvam nada. Instale o painel para usar de verdade.");
  });
})();
