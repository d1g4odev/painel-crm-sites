// Prévia estática (sem o JavaScript do app). Fonte deste arquivo: scripts/previa/previa.js
// - tema claro/escuro/automático e abas do funil funcionando;
// - cor, nome e imagens de teste da capa (ficam só neste navegador; a cor vale para todas as telas da prévia);
// - aviso de que botões que salvariam dados não fazem nada aqui.
(function () {
  var html = document.documentElement;
  function ler(k) {
    try {
      return localStorage.getItem(k);
    } catch (e) {
      return null;
    }
  }
  function gravar(k, v) {
    try {
      v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v);
    } catch (e) {}
  }

  // texto branco ou escuro sobre a cor, o que der mais contraste
  function corSobre(hex) {
    var c = [1, 3, 5].map(function (i) {
      var v = parseInt(hex.slice(i, i + 2), 16) / 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    var l = 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
    return 1.05 / (l + 0.05) >= (l + 0.05) / 0.0625 ? "#ffffff" : "#16161a";
  }
  function aplicarCor(hex) {
    if (!/^#[0-9a-f]{6}$/i.test(hex || "")) return;
    html.style.setProperty("--brand", hex);
    html.style.setProperty("--on-brand", corSobre(hex));
    document.querySelectorAll("[data-cor]").forEach(function (b) {
      b.setAttribute("aria-checked", String(b.getAttribute("data-cor") === hex));
    });
  }

  var tema = ler("previa-tema");
  if (tema) html.setAttribute("data-theme", tema);
  aplicarCor(ler("previa-cor"));

  document.addEventListener("DOMContentLoaded", function () {
    aplicarCor(ler("previa-cor"));
    var t = html.getAttribute("data-theme");
    document.querySelectorAll('[role="radiogroup"][aria-label="Tema"] button').forEach(function (b, i) {
      b.setAttribute("aria-checked", String(t ? (t === "light" ? i === 0 : i === 1) : i === 2));
    });
    var nome = ler("previa-nome");
    if (nome) trocarNome(nome);
  });

  function trocarNome(v) {
    var n = (v || "").trim() || "Seu Estúdio";
    document.querySelectorAll('[data-alvo="nome"]').forEach(function (el) {
      el.textContent = n;
    });
    var campo = document.querySelector('[data-slot="nome"]');
    if (campo && campo !== document.activeElement) campo.value = v || "";
  }

  // kit da capa: nome e imagens
  document.addEventListener("input", function (ev) {
    if (ev.target.matches('[data-slot="nome"]')) {
      trocarNome(ev.target.value);
      gravar("previa-nome", ev.target.value.trim() || null);
    }
  });
  document.addEventListener("change", function (ev) {
    var alvo = ev.target;
    if (!alvo.matches('input[type="file"][data-slot]') || !alvo.files || !alvo.files[0]) return;
    var leitor = new FileReader();
    leitor.onload = function () {
      document.querySelectorAll('[data-alvo="' + alvo.getAttribute("data-slot") + '"]').forEach(function (img) {
        img.src = leitor.result;
        img.hidden = false;
        var vazio = img.parentElement && img.parentElement.querySelector(".slot-vazio");
        if (vazio) vazio.hidden = true;
      });
    };
    leitor.readAsDataURL(alvo.files[0]);
  });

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

    // cor da marca
    if (alvo.hasAttribute("data-cor")) {
      var cor = alvo.getAttribute("data-cor");
      aplicarCor(cor);
      gravar("previa-cor", cor === "#4a47d6" ? null : cor);
      return;
    }

    // tema
    var grupo = alvo.closest('[role="radiogroup"][aria-label="Tema"]');
    if (grupo && alvo.tagName === "BUTTON") {
      var botoes = grupo.querySelectorAll("button");
      var i = Array.prototype.indexOf.call(botoes, alvo);
      var valor = i === 0 ? "light" : i === 1 ? "dark" : null;
      if (valor) html.setAttribute("data-theme", valor);
      else html.removeAttribute("data-theme");
      gravar("previa-tema", valor);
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

    if (alvo.closest("[data-livre]")) return;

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
