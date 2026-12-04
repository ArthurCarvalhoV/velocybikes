/* VeloceBikes — comportamento do site (sem servidor; dados no localStorage) */
(() => {
  const $ = (s, r = document) => r.querySelector(s),
    $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const get = (k, d) => {
      try {
        return JSON.parse(localStorage.getItem(k)) ?? d;
      } catch (e) {
        return d;
      }
    },
    set = (k, v) => {
      try {
        localStorage.setItem(k, JSON.stringify(v));
      } catch (e) {}
    };
  const brl = (n) =>
    n.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  const esc = (s) =>
    String(s).replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        }[c])
    );
  const P = (id) => PRODUCTS.find((p) => p.id == id),
    img = (p, w) => p.img + "?auto=format&fit=crop&w=" + w + "&q=70";
  const COL = {
    mtb: ["#ff8a4c", "#7a2e0c"],
    speed: ["#3fb6c4", "#0b3a44"],
    urbana: ["#6fd08c", "#0e4a2c"],
  };
  const art = (c) => {
    const [a, b] = COL[c] || COL.mtb;
    return (
      "data:image/svg+xml," +
      encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${b}"/><stop offset="1" stop-color="#050f12"/></linearGradient></defs><rect width="400" height="300" fill="url(#g)"/><g fill="none" stroke="${a}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><circle cx="110" cy="190" r="52"/><circle cx="290" cy="190" r="52"/><path d="M110 190L170 120h90l30 70M170 120l40 70h-100M170 120l-8-22M150 98h28M260 120l-12-28h24"/></g></svg>`
      )
    );
  };
  document.addEventListener(
    "error",
    (e) => {
      const i = e.target;
      if (i.tagName == "IMG" && !i.dataset.f) {
        i.dataset.f = 1;
        i.src = art(i.dataset.cat);
      }
    },
    true
  );
  function toast(t) {
    const n = document.createElement("div");
    n.className = "toast";
    n.setAttribute("role", "status");
    n.textContent = t;
    document.body.append(n);
    setTimeout(() => n.remove(), 2600);
  }
  /* ---- acessibilidade ---- */
  const A = get("veloce-a11y", {}),
    root = document.documentElement;
  function applyA() {
    root.dataset.theme = (
      A.dark == null
        ? matchMedia("(prefers-color-scheme: dark)").matches
        : A.dark
    )
      ? "dark"
      : "light";
    A.contrast
      ? (root.dataset.contrast = "high")
      : delete root.dataset.contrast;
    root.style.setProperty("--font-size-base", (A.font || 16) + "px");
    root.dataset.spacing = A.spacing ? "on" : "off";
    root.dataset.links = A.links ? "on" : "off";
    root.dataset.readable = A.readable ? "on" : "off";
    root.dataset.motion =
      A.motion || matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "off"
        : "on";
    $("#a11y-font") &&
      ($("#a11y-font").textContent =
        Math.round(((A.font || 16) / 16) * 100) + "%");
    $$(".a11y-opt").forEach((b) => {
      const o = b.dataset.opt;
      b.setAttribute(
        "aria-pressed",
        o == "dark" ? root.dataset.theme == "dark" : !!A[o]
      );
    });
    set("veloce-a11y", A);
  }
  const fab = $("#a11y-toggle"),
    panel = $("#a11y-panel");
  function panelOpen(o) {
    panel.hidden = !o;
    fab.setAttribute("aria-expanded", o);
    o ? $("#a11y-close").focus() : fab.focus();
  }
  fab.onclick = () => panelOpen(panel.hidden);
  $("#a11y-close").onclick = () => panelOpen(false);
  panel.addEventListener("keydown", (e) => {
    if (e.key == "Escape") panelOpen(false);
  });
  panel.addEventListener("click", (e) => {
    const b = e.target.closest("[data-opt]");
    if (!b) return;
    const o = b.dataset.opt,
      f = A.font || 16;
    if (o == "reset") Object.keys(A).forEach((k) => delete A[k]);
    else if (o == "font+") A.font = Math.min(24, f + 2);
    else if (o == "font-") A.font = Math.max(12, f - 2);
    else if (o == "font0") delete A.font;
    else if (o == "dark") A.dark = root.dataset.theme != "dark";
    else A[o] = !A[o];
    applyA();
  });
  applyA();
  /* ---- menu, conta, carrinho ---- */
  const mt = $("#menu-toggle");
  mt.onclick = () => {
    const o = $("#main-nav").classList.toggle("open");
    mt.setAttribute("aria-expanded", o);
  };
  const session = () => get("veloce-session", null),
    users = () => get("veloce-users", {}),
    cart = () => get("veloce-cart", []);
  function head() {
    const n = cart().reduce((s, i) => s + i.qty, 0);
    $("#cart-count").textContent = n;
    $("#cart-link").setAttribute(
      "aria-label",
      "Carrinho, " + n + (n == 1 ? " item" : " itens")
    );
    const u = session() && users()[session()];
    const a = $("#account-link");
    if (u) {
      a.textContent = "Olá, " + u.name.split(" ")[0];
      a.href = "conta.html";
    }
  }
  head();
  function add(id, size) {
    const c = cart(),
      l = c.find((i) => i.id == id && i.size == size);
    l
      ? l.qty++
      : c.push({
          id: +id,
          size,
          qty: 1,
        });
    set("veloce-cart", c);
    head();
    toast(P(id).name + " foi para o carrinho");
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-add]");
    if (!b) return;
    const s = $("input[name=size]:checked");
    add(
      b.dataset.add,
      s && b.dataset.pdp ? s.value : P(b.dataset.add).sizes[0]
    );
  });
  /* ---- vitrine ---- */
  const card = (p) =>
    `<article class="card"><a class="card-img" href="produto.html?id=${
      p.id
    }" tabindex="-1" aria-hidden="true"><img src="${img(p, 640)}" data-cat="${
      p.cat
    }" alt="" loading="lazy">${
      p.badge
        ? `<span class="badge">${esc(p.badge)}
    </span>`
        : ""
    }</a><div class="card-body"><span class="card-label">${esc(
      p.label
    )}</span><h3><a href="produto.html?id=${p.id}">${esc(
      p.name
    )}</a></h3><p class="card-specs">${esc(
      p.specs
    )}</p><div class="card-foot"><span class="old">${brl(
      p.old
    )}</span><span class="price">${brl(
      p.price
    )}</span><span class="inst">ou 12x de ${brl(
      p.price / 12
    )} sem juros</span><button type="button" class="btn btn-primary btn-block" data-add="${
      p.id
    }">Adicionar ao carrinho</button></div></div></article>`;
  const feat = $("[data-products=featured]");
  if (feat)
    feat.innerHTML = PRODUCTS.filter((p) => p.badge)
      .slice(0, 3)
      .map(card)
      .join("");
  const grid = $("#product-grid");
  if (grid && $("#bike-search")) {
    let cat = new URLSearchParams(location.search).get("cat") || "todas";
    const q = $("#bike-search"),
      s = $("#sort-select");
    const draw = () => {
      const t = q.value.trim().toLowerCase();
      let l = PRODUCTS.filter(
        (p) =>
          (cat == "todas" || p.cat == cat) &&
          (p.name + p.specs + p.label).toLowerCase().includes(t)
      );
      if (s.value == "menor-preco") l.sort((a, b) => a.price - b.price);
      if (s.value == "maior-preco") l.sort((a, b) => b.price - a.price);
      $$(".tab-btn").forEach((b) =>
        b.setAttribute("aria-pressed", b.dataset.category == cat)
      );
      grid.innerHTML = l.map(card).join("");
      $("#result-count").textContent =
        l.length +
        (l.length == 1 ? " bicicleta encontrada" : " bicicletas encontradas");
      $("#no-results").classList.toggle("hidden", l.length > 0);
    };
    $$(".tab-btn").forEach(
      (b) =>
        (b.onclick = () => {
          cat = b.dataset.category;
          draw();
        })
    );
    q.oninput = s.onchange = draw;
    $("#reset-filters-btn").onclick = () => {
      cat = "todas";
      q.value = "";
      s.value = "destaque";
      draw();
    };
    draw();
  }
  /* ---- produto ---- */
  const pdp = $("#pdp");
  if (pdp) {
    const p = P(new URLSearchParams(location.search).get("id"));
    if (!p)
      pdp.innerHTML =
        '<p>Produto não encontrado. <a href="catalogo.html">Voltar ao catálogo</a></p>';
    else {
      document.title = p.name + " | VeloceBikes";
      $("#crumb-name").textContent = p.name;
      const s = p.spec;
      pdp.innerHTML = `<div class="pdp-img"><img src="${img(
        p,
        1000
      )}" data-cat="${p.cat}" alt="${esc(
        p.alt
      )}"></div><div><span class="card-label">${esc(p.label)}</span><h1>${esc(
        p.name
      )}</h1><span class="old">${brl(p.old)}</span><span class="price">${brl(
        p.price
      )}</span><span class="inst">ou 12x de ${brl(
        p.price / 12
      )} sem juros</span>
  <dl><dt>Peso</dt><dd>${esc(s.weight)}</dd><dt>Quadro</dt><dd>${esc(
        s.frame
      )}</dd><dt>Suspensão</dt><dd>${esc(
        s.suspension
      )}</dd><dt>Transmissão</dt><dd>${esc(
        s.groupset
      )}</dd><dt>Freios</dt><dd>${esc(s.brakes)}</dd></dl>
  <fieldset style="border:0;padding:0;margin:0"><legend><strong>Tamanho</strong> · <a href="faq.html#tamanho">guia de tamanhos</a></legend><div class="sizes">${p.sizes
    .map(
      (z, i) => `<label><input type="radio" name="size" value="${esc(z)}"$ {
                i?'':' checked'
            }
            ><span>$ {
                esc(z)
            }
            </span></label>`
    )
    .join("")}</div></fieldset>
  <button type="button" class="btn btn-primary btn-block" data-add="${
    p.id
  }" data-pdp="1">Adicionar ao carrinho</button></div>`;
      $("[data-products=related]").innerHTML = PRODUCTS.filter(
        (x) => x.id != p.id
      )
        .sort((a, b) => (b.cat == p.cat) - (a.cat == p.cat))
        .slice(0, 3)
        .map(card)
        .join("");
    }
  }
  /* ---- carrinho ---- */
  const cl = $("#cart-list");
  function drawCart() {
    const c = cart();
    let tot = 0,
      n = 0;
    cl.innerHTML = c.length
      ? c
          .map((i, k) => {
            const p = P(i.id);
            tot += p.price * i.qty;
            n += i.qty;
            return `<div class="cart-item"><img src="${img(
              p,
              300
            )}" data-cat="${p.cat}" alt="${esc(p.alt)}"><div><h3>${esc(
              p.name
            )}</h3><small>Tamanho ${esc(
              i.size
            )}</small><div class="qty"><button type="button" data-q="${k}" data-d="-1" aria-label="Diminuir quantidade">−</button><span aria-live="polite">${
              i.qty
            }</span><button type="button" data-q="${k}" data-d="1" aria-label="Aumentar quantidade">+</button></div></div><div><strong>${brl(
              p.price * i.qty
            )}</strong><button type="button" class="link-btn" data-rm="${k}">Remover</button></div></div>`;
          })
          .join("")
      : '<div class="empty"><h2>Carrinho vazio</h2><p>Que tal escolher sua próxima bike?</p><a href="catalogo.html" class="btn btn-primary">Ver catálogo</a></div>';
    $("#sum-items").textContent = n;
    $("#sum-total").textContent = brl(tot);
    $("#sum-inst").textContent = "12x de " + brl(tot / 12);
    $("#checkout-btn").disabled = !c.length;
    head();
  }
  if (cl) {
    drawCart();
    cl.addEventListener("click", (e) => {
      const c = cart(),
        q = e.target.closest("[data-q]"),
        r = e.target.closest("[data-rm]");
      if (q) {
        const i = c[q.dataset.q];
        i.qty = Math.max(1, i.qty + +q.dataset.d);
      }
      if (r) c.splice(r.dataset.rm, 1);
      set("veloce-cart", c);
      drawCart();
    });
    $("#checkout-btn").onclick = () => {
      if (!session()) {
        location.href = "entrar.html";
        return;
      }
      const o = get("veloce-orders", {});
      (o[session()] = o[session()] || []).unshift({
        date: new Date().toISOString(),
        items: cart(),
      });
      set("veloce-orders", o);
      set("veloce-cart", []);
      drawCart();
      toast("Pedido registrado! (loja fictícia)");
      setTimeout(() => (location.href = "conta.html"), 1200);
    };
  }
  /* ---- autenticação (hash PBKDF2 com sal, só no navegador) ---- */
  const hex = (b) =>
    [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
  async function hash(pw, salt) {
    if (!crypto.subtle) return btoa(salt + pw);
    const k = await crypto.subtle.importKey(
      "raw",
      new TextEncoder().encode(pw),
      "PBKDF2",
      false,
      ["deriveBits"]
    );
    return hex(
      await crypto.subtle.deriveBits(
        {
          name: "PBKDF2",
          salt: new TextEncoder().encode(salt),
          iterations: 150000,
          hash: "SHA-256",
        },
        k,
        256
      )
    );
  }
  const newSalt = () => hex(crypto.getRandomValues(new Uint8Array(16)));
  function msg(el, t, ok) {
    el.textContent = t;
    el.className = "form-feedback " + (ok ? "ok" : "err");
  }
  const mail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
    strong = (v) => v.length >= 8 && /[a-z]/i.test(v) && /\d/.test(v);
  $$(".pw-toggle").forEach(
    (b) =>
      (b.onclick = () => {
        const i = $("#" + b.dataset.target),
          s = i.type == "password";
        i.type = s ? "text" : "password";
        b.textContent = s ? "Ocultar" : "Mostrar";
        b.setAttribute("aria-label", s ? "Ocultar senha" : "Mostrar senha");
      })
  );
  const mb = $("#meter-bar");
  if (mb)
    $("#senha").oninput = (e) => {
      const v = e.target.value;
      let n =
        (v.length >= 8) + /[a-z]/i.test(v) + /\d/.test(v) + /[^\w\s]/.test(v);
      mb.style.width = n * 25 + "%";
      mb.style.background =
        ["", "var(--err)", "var(--err)", "#d98a00", "var(--ok)"][n] ||
        "var(--err)";
      $("#meter-text").textContent = v
        ? ["", "Fraca", "Fraca", "Média", "Forte"][n]
        : "Use 8 ou mais caracteres, com letras e números.";
    };
  const done = () => {
    const n = new URLSearchParams(location.search).get("next");
    location.href = n || "conta.html";
  };
  const lf = $("#login-form");
  if (lf)
    lf.onsubmit = async (e) => {
      e.preventDefault();
      const em = $("#email").value.trim().toLowerCase(),
        u = users()[em],
        m = $("#form-msg");
      if (!mail(em) || !$("#senha").value)
        return msg(m, "Informe e-mail e senha.");
      if (!u || u.hash !== (await hash($("#senha").value, u.salt)))
        return msg(m, "E-mail ou senha incorretos.");
      set("veloce-session", em);
      msg(m, "Bem-vindo(a)!", 1);
      done();
    };
  const sf = $("#signup-form");
  if (sf)
    sf.onsubmit = async (e) => {
      e.preventDefault();
      const m = $("#form-msg"),
        nm = $("#nome").value.trim(),
        em = $("#email").value.trim().toLowerCase(),
        pw = $("#senha").value,
        U = users();
      const err = !nm
        ? "Informe seu nome."
        : !mail(em)
        ? "E-mail inválido."
        : !strong(pw)
        ? "A senha precisa de 8+ caracteres, com letras e números."
        : pw !== $("#confirma").value
        ? "As senhas não coincidem."
        : !$("#termos").checked
        ? "Aceite a política de privacidade."
        : U[em]
        ? "Este e-mail já está cadastrado."
        : "";
      if (err) return msg(m, err);
      const salt = newSalt();
      U[em] = {
        name: nm,
        salt,
        hash: await hash(pw, salt),
      };
      set("veloce-users", U);
      set("veloce-session", em);
      msg(m, "Conta criada!", 1);
      done();
    };
  const r1 = $("#rec-1");
  if (r1) {
    let em, code;
    r1.onsubmit = (e) => {
      e.preventDefault();
      em = $("#email").value.trim().toLowerCase();
      const m = $("#msg-1");
      if (!mail(em)) return msg(m, "E-mail inválido.");
      if (!users()[em]) return msg(m, "Não encontramos esse e-mail.");
      code = String(Math.floor(1e5 + Math.random() * 9e5));
      r1.classList.add("hidden");
      $("#rec-2").classList.remove("hidden");
      $("#code-note").textContent =
        "Como a loja é fictícia e não envia e-mails, seu código é " +
        code +
        ".";
      $("#codigo").focus();
    };
    $("#rec-2").onsubmit = async (e) => {
      e.preventDefault();
      const m = $("#msg-2"),
        pw = $("#senha").value;
      const err =
        $("#codigo").value.trim() !== code
          ? "Código incorreto."
          : !strong(pw)
          ? "A senha precisa de 8+ caracteres, com letras e números."
          : pw !== $("#confirma").value
          ? "As senhas não coincidem."
          : "";
      if (err) return msg(m, err);
      const U = users();
      U[em].salt = newSalt();
      U[em].hash = await hash(pw, U[em].salt);
      set("veloce-users", U);
      msg(m, "Senha alterada! Redirecionando…", 1);
      setTimeout(() => (location.href = "entrar.html"), 1200);
    };
  }
  const cf = $("#contact-form");
  if (cf)
    cf.onsubmit = (e) => {
      e.preventDefault();
      const m = $("#form-msg");
      if (
        !$("#nome").value.trim() ||
        !mail($("#email").value.trim()) ||
        !$("#mensagem").value.trim()
      )
        return msg(m, "Preencha nome, e-mail válido e mensagem.");
      cf.reset();
      msg(m, "Mensagem enviada! Responderemos em breve (simulação).", 1);
    };
  /* ---- minha conta ---- */
  const ac = $("#account");
  if (ac) {
    const em = session(),
      u = em && users()[em];
    if (!u)
      ac.innerHTML =
        '<div class="empty"><h2>Você não está logado</h2><a href="entrar.html" class="btn btn-primary">Entrar</a></div>';
    else {
      const o = get("veloce-orders", {})[em] || [];
      ac.innerHTML = `<div class="info-card"><h2>${esc(u.name)}</h2><p>${esc(
        em
      )}</p></div><h2 class="h-left">Meus pedidos</h2>${
        o.length
          ? o
              .map(
                (
                  x
                ) => `<div class="info-card" style="margin-bottom:1rem"><strong>$ {
                new Date(x.date).toLocaleDateString('pt-BR')
            }
            </strong><p>$ {
                x.items.map(i=>esc(P(i.id).name)+' ('+esc(i.size)+') ×'+i.qty).join('<br>')
            }
            </p><strong>$ {
                brl(x.items.reduce((s, i)=>s+P(i.id).price*i.qty, 0))
            }
            </strong></div>`
              )
              .join("")
          : '<p class="prose">Nenhum pedido ainda.</p>'
      }<p><button type="button" class="btn btn-outline" id="logout">Sair</button> <button type="button" class="btn btn-outline" id="del" style="color:var(--err);border-color:var(--err)">Excluir minha conta</button></p>`;
      $("#logout").onclick = () => {
        set("veloce-session", null);
        location.href = "index.html";
      };
      $("#del").onclick = () => {
        if (!confirm("Excluir sua conta e pedidos deste navegador?")) return;
        const U = users(),
          O = get("veloce-orders", {});
        delete U[em];
        delete O[em];
        set("veloce-users", U);
        set("veloce-orders", O);
        set("veloce-session", null);
        location.href = "index.html";
      };
    }
  }
})();

/* ---- carrossel acessível: setas, pontos, teclado, pausa; sem autoplay se reduzir movimento ---- */
(() => {
  const c = document.querySelector("[data-carousel]");
  if (!c) return;
  const sl = [...c.querySelectorAll(".slide")],
    dots = [...c.querySelectorAll(".dot")],
    tg = c.querySelector("[data-toggle]"),
    live = c.querySelector(".slides");
  let i = 0,
    timer = null,
    userPaused = false;
  const reduced = () => document.documentElement.dataset.motion === "off";
  function show(n, focus) {
    i = (n + sl.length) % sl.length;
    sl.forEach((s, k) => {
      s.hidden = k !== i;
      s.classList.toggle("fade", k === i && !reduced());
    });
    dots.forEach((d, k) =>
      k === i
        ? d.setAttribute("aria-current", "true")
        : d.removeAttribute("aria-current")
    );
  }
  const stop = () => {
    clearInterval(timer);
    timer = null;
  };
  const start = () => {
    stop();
    if (!userPaused && !reduced()) timer = setInterval(() => show(i + 1), 6000);
    live.setAttribute("aria-live", timer ? "off" : "polite");
  };
  function setPaused(p) {
    userPaused = p;
    tg.textContent = p ? "Reproduzir" : "Pausar";
    tg.setAttribute(
      "aria-label",
      p ? "Retomar rotação automática" : "Pausar rotação automática"
    );
    tg.setAttribute("aria-pressed", p);
    start();
  }
  c.querySelector("[data-prev]").onclick = () => {
    show(i - 1);
    start();
  };
  c.querySelector("[data-next]").onclick = () => {
    show(i + 1);
    start();
  };
  dots.forEach(
    (d, k) =>
      (d.onclick = () => {
        show(k);
        start();
      })
  );
  tg.onclick = () => setPaused(!userPaused);
  c.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      show(i - 1);
      start();
    } else if (e.key === "ArrowRight") {
      show(i + 1);
      start();
    }
  });
  c.addEventListener("mouseenter", stop);
  c.addEventListener("mouseleave", start);
  c.addEventListener("focusin", stop);
  c.addEventListener("focusout", start);
  let x0 = null;
  c.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), {
    passive: true,
  });
  c.addEventListener("touchend", (e) => {
    if (x0 == null) return;
    const d = e.changedTouches[0].clientX - x0;
    if (Math.abs(d) > 40) {
      show(d < 0 ? i + 1 : i - 1);
      start();
    }
    x0 = null;
  });
  new MutationObserver(start).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-motion"],
  });
  if (reduced()) setPaused(true);
  else start();
})();
