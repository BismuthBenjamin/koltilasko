/* Blog de Koltilasko : construit l'en-tête, les pages et les petits gadgets.
   Le contenu vient de js/data.js, que l'on modifie depuis admin.html.
   Direction artistique : page de site perso en dentelle (bandeau forestier, plaques de titre),
   fenêtres pixel tramées bleu / moutarde, et planche éditoriale jaune avec gravures à l'encre marine. */
{
  const { esc, dateLong, dateShort, today, fold, md, plain, sprite, seedOf, MOIS } = window.SB;
  const PAGE = document.body.dataset.page;
  const app = document.getElementById("app");
  let S, CATS, POSTS;

  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  const catName = id => (CATS.find(c => c.id === id) || {}).nom || "";
  const parts = iso => iso.split("-").map(Number);
  const pad2 = n => String(n).padStart(2, "0");

  /* ---------- ornements (SVG dessinés à la main, encre marine) ---------- */
  const ORN = {
    // fleuron sous un cadre (comme sous le tableau de la planche jaune)
    fleuron: `<svg class="orn fleuron" viewBox="0 0 160 22" aria-hidden="true"><path d="M2 11h50M108 11h50" stroke-width="1"/><path d="M80 3c-6 0-10 4-10 8s4 8 10 8 10-4 10-8-4-8-10-8zm0 4c2 0 4 2 4 4s-2 4-4 4-4-2-4-4 2-4 4-4z"/><path d="M70 11c-6-6-12-7-18 0 6 7 12 6 18 0zM90 11c6-6 12-7 18 0-6 7-12 6-18 0z"/><circle cx="56" cy="11" r="1.6"/><circle cx="104" cy="11" r="1.6"/></svg>`,
    // filet avec losange
    filet: `<svg class="orn filet" viewBox="0 0 200 10" aria-hidden="true"><path d="M0 5h88M112 5h88" stroke-width="1"/><path d="M100 0l6 5-6 5-6-5z"/></svg>`,
    // brin de fleur gravé (traits)
    brin: `<svg class="orn brin" viewBox="0 0 80 120" aria-hidden="true" fill="none" stroke-width="1.2" stroke-linecap="round"><path d="M40 118C40 80 38 50 44 18"/><path d="M41 90c-10-4-18-12-20-24 10 2 18 10 20 24zM42 70c10-5 17-14 18-26-10 3-17 12-18 26zM43 48c-8-4-13-11-14-20 8 2 13 9 14 20z"/><path d="M44 18c-4-6-2-14 3-16 4 4 4 11-3 16zM44 18c6-4 13-3 16 1-4 4-11 4-16-1zM44 18c-6-2-12 0-14 5 5 2 11 1 14-5z"/><circle cx="44" cy="17" r="2.2" fill="currentColor"/><path d="M24 70c-3 1-5 0-6-2M60 44c3 0 5-2 5-4M29 30c-3 0-5-1-5-3" /></svg>`,
    // horloge de cheminée (gravure simplifiée)
    horloge: `<svg class="orn horloge" viewBox="0 0 90 110" aria-hidden="true" fill="none" stroke-width="1.2"><path d="M12 104h66M16 104V92h58v12M20 92c0-8 4-12 10-14h30c6 2 10 6 10 14"/><circle cx="45" cy="50" r="26"/><circle cx="45" cy="50" r="21"/><path d="M45 50V34M45 50l10 7" stroke-width="1.8"/><path d="M45 31v3M45 66v3M26 50h3M61 50h3M32 37l2 2M58 37l-2 2M32 63l2-2M58 63l-2-2"/><path d="M22 30c4-12 14-20 23-20s19 8 23 20"/><path d="M45 10V4M41 4h8"/><path d="M26 78c4 4 10 6 19 6s15-2 19-6"/></svg>`,
    // étoile pixel (bandeau)
    etoile: `<svg class="orn etoile" viewBox="0 0 11 11" aria-hidden="true" shape-rendering="crispEdges"><path d="M5 0h1v2h1v2h2v1h2v1H9v1h1v2H9v2H8V9H7V8H4v1H3v1H2V8H1V7h1V6H0V5h2V4h2V2h1z"/></svg>`,
    // carré-titre (comme le 糸 de la planche jaune)
    sceau: k => `<span class="sceau" aria-hidden="true">${esc(k)}</span>`
  };

  /* ---------- avatars ---------- */
  const friendAv = f => f.photo ? { bg: "#2b2a20", svg: `<img src="${esc(f.photo)}" alt="" loading="lazy">` } : sprite(f.seed);
  const norm = s => String(s || "").toLowerCase().normalize("NFD").replace(/[^a-z0-9]/g, "");
  function findFriend(name) {
    const amis = S.amis || [], n = norm(name);
    return amis.find(a => a.nom === name) || (n && amis.find(a => norm(a.nom) === n)) || null;
  }
  const avatarFor = name => {
    if (norm(name) && norm(name) === norm(S.pseudo)) return { bg: "#2b2a20", svg: S.photo ? `<img src="${esc(S.photo)}" alt="">` : sprite(seedOf(name)).svg };
    const f = findFriend(name);
    return f ? friendAv(f) : sprite(seedOf(name));
  };
  const profilePic = () => S.photo ? `<img src="${esc(S.photo)}" alt="photo de ${esc(S.pseudo)}">` : sprite(seedOf(S.pseudo)).svg;

  /* ---------- toast ---------- */
  const toastEl = document.getElementById("toast");
  let toastT;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  /* ---------- en-tête (bandeau forêt + dentelle), menu, pied de page ---------- */
  function shell() {
    const navs = [["index.html", "Accueil", "home"], ["blog.html", "Journal", "blog"],
      ...CATS.map(c => [`blog.html#cat-${c.id}`, c.nom]),
      ["index.html#bestiaire", "Bestiaire"], ["index.html#livre-dor", "Livre d'or"]];
    if (S.portfolio) navs.push([S.portfolio, "Portfolio ↗"]);
    document.getElementById("top").innerHTML = `
      <header class="hd">
        <div class="hd-in">
          <a class="logo" href="index.html" aria-label="${esc(S.titreSite)}, accueil">${ORN.etoile}<span class="logo-t">${esc(S.titreSite)}</span></a>
          <p class="hd-quote">« ${esc(S.citation)} »<br><span>${esc(S.nomReel || "")}</span></p>
        </div>
      </header>
      <nav class="nav" aria-label="Menu principal"><div class="nav-in">
        ${navs.map(([h, t, p]) => `<a href="${esc(h)}"${p === PAGE ? ' class="on" aria-current="page"' : ""}>${esc(t)}</a>`).join("")}
        <form class="search" role="search" id="search">
          <input id="q" type="search" placeholder="chercher…" aria-label="Chercher un article">
          <button type="submit" aria-label="Rechercher">⌕</button>
        </form>
      </div></nav>`;
    document.getElementById("foot").innerHTML = `
      ${ORN.fleuron}
      <p><a href="index.html">Accueil</a> · <a href="blog.html">Journal</a> · <a href="index.html#livre-dor">Livre d'or</a>${S.portfolio ? ` · <a href="${esc(S.portfolio)}">Portfolio</a>` : ""}</p>
      <p class="small">© ${new Date().getFullYear()} ${esc(S.nomReel || S.pseudo)} · ${esc(S.titreSite)} · gravures et tableaux du domaine public</p>
      ${badges()}`;
    document.getElementById("search").addEventListener("submit", e => {
      e.preventDefault();
      const q = document.getElementById("q").value.trim();
      if (PAGE === "blog") { state.q = q; renderBlog(); return; }
      try { sessionStorage.setItem("kb-q", q); } catch (err) {}
      location.href = "blog.html";
    });
  }
  // petits boutons 88×31 façon vieux web
  const badges = () => `<div class="badges" aria-label="badges">${(S.blinkies || []).slice(0, 8).map((b, i) => `<span class="b88 b${i % 5}">${esc(b)}</span>`).join("")}</div>`;

  /* ---------- morceaux réutilisables ---------- */
  // encadré "dentelle" avec plaque de titre
  const box = (title, inner, extra = "", id = "") => `<section class="box ${extra}"${id ? ` id="${id}"` : ""}><h2 class="plaque"><span>${title}</span></h2>${inner}</section>`;
  // fenêtre pixel (barre de titre + boutons)
  const win = (title, inner, extra = "") => `<div class="win ${extra}"><div class="win-bar"><span class="win-t">${esc(title)}</span><span class="win-btn" aria-hidden="true"><i></i><i></i><i></i></span></div><div class="win-in">${inner}</div></div>`;

  /* commentaires : partagés en ligne (Supabase) si configuré, sinon gardés sur l'appareil */
  let CLOUD = null;
  const localComs = key => store.get(key, []);
  const comCount = p => (p.commentaires || []).length + (CLOUD ? 0 : localComs("kb-com-" + p.slug).length);
  function mountComments({ list, count, page, base, form, key, newestFirst, suffix = "" }) {
    const L = document.getElementById(list), C = document.getElementById(count), F = document.getElementById(form);
    const nameIn = document.getElementById(form + "-n"), textIn = document.getElementById(form + "-t");
    let remote = [], failed = false;
    const draw = () => {
      const all = [...base, ...remote, ...(CLOUD ? [] : localComs(key))]
        .sort((a, b) => String(a.date).localeCompare(String(b.date)) || String(a.ts || "").localeCompare(String(b.ts || "")));
      if (newestFirst) all.reverse();
      L.innerHTML = comList(all) + (failed ? `<p class="empty">⚠ les commentaires n'ont pas pu être chargés, recharge la page.</p>` : "");
      C.textContent = `(${all.length}${suffix})`;
    };
    draw();
    if (CLOUD) (async () => { try { remote = await CLOUD.list(page); failed = false; } catch (e) { failed = true; } draw(); })();
    nameIn.value = store.get("kb-pseudo", "");
    F.addEventListener("submit", async e => {
      e.preventDefault();
      const n = nameIn.value.trim().slice(0, 30), t = textIn.value.trim().slice(0, 600);
      if (!n || !t) return;
      store.set("kb-pseudo", n);
      if (!CLOUD) { const l = localComs(key); l.push({ auteur: n, date: today(), texte: t }); store.set(key, l); textIn.value = ""; draw(); toast("message laissé ✿"); return; }
      const btn = F.querySelector("button");
      btn.disabled = true; btn.textContent = "envoi…";
      try { remote.push(await CLOUD.add(page, n, t)); textIn.value = ""; draw(); toast("message laissé ✿ tout le monde peut le lire"); }
      catch (err) { toast("⚠ le message n'a pas pu être envoyé, réessaie"); }
      btn.disabled = false; btn.textContent = "Signer";
    });
  }
  function comList(list) {
    if (!list.length) return `<p class="empty">personne n'a encore signé… sois le premier ou la première ✿</p>`;
    return list.map(c => {
      const a = avatarFor(c.auteur);
      return `<div class="comment"><div class="av" style="background:${a.bg}">${a.svg}</div><div>
        <div class="meta"><b>${esc(c.auteur)}</b> <span>${esc(dateShort(c.date))}</span></div>
        <p>${esc(c.texte)}</p></div></div>`;
    }).join("");
  }
  const comForm = id => `<form class="cform" id="${id}">
      <label for="${id}-n">Ton nom ou pseudo</label><input id="${id}-n" maxlength="30" required autocomplete="nickname">
      <label for="${id}-t">Ton message</label><textarea id="${id}-t" maxlength="600" required></textarea>
      <button class="btn" type="submit">Signer</button>
      <small>${CLOUD ? "ton message sera visible par tout le monde." : "pour l'instant, ton message reste enregistré sur ton appareil."}</small></form>`;
  const playerBox = () => box("En ce moment", `<div class="player" id="player">
        <button class="play" type="button" id="playbtn" aria-label="Lancer la musique">▶</button>
        <div class="track"><b>${esc(S.chanson.titre)}</b><span>${esc(S.chanson.artiste)}</span>
        <div class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div></div></div>`, "small");

  /* ---------- colonne de gauche : le webmestre ---------- */
  function profileColumn() {
    const visits = store.get("kb-visits", 0);
    const count = String((Number(S.compteurDepart) || 0) + visits).padStart(5, "0");
    const loc = [S.age, S.ville, S.pays].filter(Boolean);
    const dir = [["index.html#une", "Introduction"], ["blog.html", "Journal"], ["index.html#bestiaire", "Bestiaire"],
      ...CATS.map(c => [`blog.html#cat-${c.id}`, c.nom]), ["index.html#journal-de-bord", "Journal de bord"],
      ["index.html#amis", "Amis"], ["index.html#livre-dor", "Livre d'or"], ...(S.portfolio ? [[S.portfolio, "Portfolio"]] : [])];
    return `
      ${box("Le webmestre", `<div class="pcard">
          <div class="pic">${profilePic()}</div>
          <p class="pname">${esc(S.pseudo)}</p>
          ${S.nomReel ? `<p class="preal">${esc(S.nomReel)}</p>` : ""}
          ${S.statut ? `<p class="pstat">${esc(S.statut)}</p>` : ""}
          ${loc.length ? `<p class="ploc">${loc.map(esc).join(" · ")}</p>` : ""}
          <p class="online"><i></i> en ligne</p>
          <p class="mood"><b>Humeur :</b> ${esc(S.humeur)}</p>
        </div>`, "", "webmestre")}
      ${box("Sommaire", `<ul class="dir">${dir.map(([h, t]) => `<li><a href="${esc(h)}">${esc(t)}</a></li>`).join("")}</ul>
        <div class="cerises" aria-hidden="true"></div>`, "", "sommaire")}
      ${(S.contacts || []).length ? box("Me trouver", `<ul class="links">${S.contacts.map(([k, u]) =>
        `<li><a href="${esc(u)}"${/^https?:/.test(u) ? ' target="_blank" rel="noopener"' : ""}><span class="ico" aria-hidden="true">✉</span>${esc(k)}</a></li>`).join("")}</ul>`) : ""}
      ${box("Le carnet", `<table class="info"><tbody>
        ${S.depuis ? `<tr><th>Ouvert le</th><td>${esc(dateLong(S.depuis))}</td></tr>` : ""}
        <tr><th>Articles</th><td>${POSTS.length}</td></tr>
        <tr><th>Visites</th><td><span class="counter" aria-label="${Number(count)} visites">${[...count].map(d => `<b>${d}</b>`).join("")}</span></td></tr>
      </tbody></table>`)}
      ${(S.interets || []).length ? box("Outils", `<table class="info"><tbody>${S.interets.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join("")}</tbody></table>`) : ""}
      ${playerBox()}`;
  }

  /* ---------- la planche jaune (introduction) ---------- */
  function une() {
    const U = S.une || {};
    const notes = U.notes || [];
    return `<section class="une" id="une" aria-label="Introduction">
      <img class="grav g-rhino" src="img/rhinoceros.png" alt="" aria-hidden="true">
      <span class="ornw o-brin">${ORN.brin}</span><span class="ornw o-horloge">${ORN.horloge}</span>
      <div class="une-txt">
        <p>${ORN.sceau("工")}<span>${esc(U.texte || "")}</span></p>
        ${ORN.filet}
        <p class="une-sig">${esc(S.pseudo)}${S.nomReel ? ` · ${esc(S.nomReel)}` : ""}</p>
      </div>
      <div class="une-cadre">
        <span class="vert v-g">${esc(U.gauche || "")}</span>
        <span class="vert v-d">${esc(U.droite || "")}</span>
        <span class="tache" aria-hidden="true"></span>
        <figure><img src="${esc(U.image || "img/champ-de-ble.jpg")}" alt="${esc(U.legende || "")}"></figure>
        ${ORN.fleuron}
        <p class="une-titre">${esc(U.titre || "")}</p>
        ${U.legende ? `<p class="une-leg">${esc(U.legende)}</p>` : ""}
      </div>
      <div class="une-notes">
        ${notes.map(([k, v]) => `<p><b>${esc(k)}</b><span>${esc(v)}</span></p>`).join("")}
        ${ORN.filet}
        ${U.japonais ? `<p class="jp" lang="ja">${esc(U.japonais)}</p>` : ""}
      </div>
    </section>`;
  }

  /* ---------- ACCUEIL ---------- */
  function renderHome() {
    const latest = POSTS.slice(0, 4);
    const amis = S.amis || [], bientot = S.bientot || [], bestiaire = S.bestiaire || [];
    const log = [...bientot.map(b => ({ date: b.date, t: b.titre, futur: true })),
      ...POSTS.slice(0, 6).map(p => ({ date: p.date, t: p.titre, slug: p.slug }))]
      .sort((a, b) => String(b.date).localeCompare(a.date));
    const years = [...new Set(log.map(l => String(l.date).slice(0, 4)))];
    app.innerHTML = `
      ${une()}
      <div class="grid">
      <aside class="col-l">${profileColumn()}</aside>
      <main class="col-r">
        ${box("Salut &amp; bienvenue, voyageur…", `<div class="hello">
          <figure class="polaroid"><img src="img/vague-pixel.png" alt="La Grande Vague d'Hokusai, retravaillée en pixels" class="px"></figure>
          <div><p>${esc(S.bienvenue || "")}</p>
          <p class="hello-sig">Avec mes amitiés cubiques,<br><b>${esc(S.pseudo)}</b></p></div></div>`, "welcome")}

        ${bestiaire.length ? box("Le bestiaire", `<div class="bestiaire">${bestiaire.map(b => win(b.fichier || b.nom,
          `<a href="${esc(b.lien || "#")}" class="best-a"><img src="${esc(b.image)}" alt="${esc(b.nom)}" loading="lazy"></a>
           <p class="best-n">${esc(b.nom)}</p><p class="best-t">${esc(b.texte || "")}</p>`)).join("")}</div>
          ${S.portfolio ? `<p class="more"><a href="${esc(S.portfolio)}">» toutes les animations sur le portfolio</a></p>` : ""}`, "", "bestiaire") : ""}

        ${box("Derniers articles", `<div class="latest">${latest.length ? latest.map(p => `
          <a class="card" href="article.html#${esc(p.slug)}">
            ${p.image ? `<span class="card-img"><img src="${esc(p.image)}" alt="" loading="lazy"></span>` : ""}
            <span class="card-b"><span class="card-d">${esc(dateShort(p.date))} · ${esc(catName(p.cat))}</span>
            <span class="card-t">${esc(p.titre)}</span><span class="card-s">${esc(p.resume)}</span></span></a>`).join("") : `<p class="empty">pas encore d'article.</p>`}</div>
          <p class="more"><a href="blog.html">» tout le journal</a></p>`)}

        <section class="carnet" id="journal-de-bord" aria-labelledby="jdb-t">
          <img class="grav g-dragon2" src="img/dragon-gravure.png" alt="" aria-hidden="true">
          <h2 id="jdb-t" class="carnet-t">Journal de bord</h2>
          ${years.length ? "" : `<ul><li><span>rien pour l'instant… les premières pages arrivent.</span></li></ul>`}
          ${years.map(y => `<p class="carnet-y"><span>${esc(y)}</span></p><ul>${log.filter(l => String(l.date).startsWith(y)).map(l => `
            <li class="${l.futur ? "futur" : ""}"><span class="cd">${esc(dateShort(l.date))}</span>
              ${l.slug ? `<a href="article.html#${esc(l.slug)}">${esc(l.t)}</a>` : `<span>${esc(l.t)} <em>(bientôt)</em></span>`}</li>`).join("")}</ul>`).join("")}
        </section>

        ${box("À propos", `<div class="blurb">
          <h3>Qui je suis</h3><p>${esc(S.apropos || "")}</p>
          ${S.rencontrer ? `<h3>Qui j'aimerais rencontrer</h3><p>${esc(S.rencontrer)}</p>` : ""}</div>`)}

        ${box("Les amis", `<p class="fcount">${esc(S.pseudo)} a <b>${amis.length}</b> ami${amis.length > 1 ? "s" : ""}.</p>
          <div class="friends">${amis.map(f => { const a = friendAv(f); return `<span class="friend">
            <span class="ph" style="background:${a.bg}">${a.svg}</span><span class="fn">${esc(f.nom)}</span></span>`; }).join("")}</div>`, "", "amis")}

        <section class="box" id="livre-dor"><h2 class="plaque"><span>Livre d'or <small id="gbcount"></small></span></h2>
          <div id="gb"></div>${comForm("gbform")}</section>
      </main>
      </div>`;
    mountComments({ list: "gb", count: "gbcount", page: "livre-dor", base: S.livreDor || [], form: "gbform", key: "kb-guestbook", newestFirst: true, suffix: " messages" });
    document.getElementById("playbtn").addEventListener("click", toggleMusic);
    syncPlayer();
    if (location.hash) { const t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
  }

  /* ---------- JOURNAL (liste des articles) ---------- */
  const state = { q: "" };
  try { state.q = sessionStorage.getItem("kb-q") || ""; sessionStorage.removeItem("kb-q"); } catch (e) {}
  const monthKey = iso => String(iso).slice(0, 7);
  const monthLabel = k => { const [y, m] = parts(k); return `${MOIS[m - 1]} ${y}`; };

  function blogSide(active) {
    const months = [...new Set(POSTS.map(p => monthKey(p.date)))];
    return `
      ${box("Le webmestre", `<div class="mini"><div class="pic">${profilePic()}</div><div><b>${esc(S.pseudo)}</b>
        <span>${esc(S.humeur)}</span><a href="index.html">voir l'accueil</a></div></div>`)}
      ${box("Rubriques", `<ul class="dir side">
        <li><a href="blog.html"${active === "" ? ' class="on"' : ""}>Tous les articles</a><span>${POSTS.length}</span></li>
        ${CATS.map(c => `<li><a href="blog.html#cat-${esc(c.id)}"${active === "cat-" + c.id ? ' class="on"' : ""}>${esc(c.nom)}</a><span>${POSTS.filter(p => p.cat === c.id).length}</span></li>`).join("")}</ul>`)}
      ${box("Archives", `<ul class="dir side">${months.map(k =>
        `<li><a href="blog.html#m-${k}"${active === "m-" + k ? ' class="on"' : ""}>${monthLabel(k)}</a><span>${POSTS.filter(p => monthKey(p.date) === k).length}</span></li>`).join("")}</ul>`, "", "archives")}
      ${playerBox()}`;
  }

  function renderBlog() {
    const h = decodeURIComponent(location.hash.slice(1));
    let list = POSTS, label = "";
    if (h.startsWith("cat-") && catName(h.slice(4))) { list = list.filter(p => p.cat === h.slice(4)); label = `Rubrique : ${catName(h.slice(4))}`; }
    if (h.startsWith("m-")) { list = list.filter(p => monthKey(p.date) === h.slice(2)); label = `Archives : ${monthLabel(h.slice(2))}`; }
    if (state.q) {
      const q = fold(state.q);
      list = list.filter(p => fold(p.titre + " " + p.resume + " " + plain(p.contenu)).includes(q));
      label = (label ? label + " · " : "") + `Recherche : « ${state.q} »`;
    }
    app.innerHTML = `
      <div class="jhead">
        ${win("vague.png", `<img src="img/vague-pixel.png" alt="La Grande Vague d'Hokusai, retravaillée en pixels" class="px">`, "jwin")}
        <div class="jhead-t"><p class="kicker">le carnet de</p><h1>${esc(S.pseudo)}</h1>
          ${label ? `<p class="filter">${esc(label)} · <a href="blog.html" id="clear">tout afficher</a></p>` : `<p class="filter">${POSTS.length} article${POSTS.length > 1 ? "s" : ""}</p>`}</div>
      </div>
      <div class="grid">
      <aside class="col-l">${blogSide(h === "archives" ? "" : h)}</aside>
      <main class="col-r">
        ${list.length ? list.map((p, i) => `
          <article class="box entry">
            <div class="entry-in">
              ${p.image ? `<a class="entry-img" href="article.html#${esc(p.slug)}"><img src="${esc(p.image)}" alt="" loading="lazy"></a>` : ""}
              <div class="entry-b">
                <p class="date">${esc(dateLong(p.date))}${catName(p.cat) ? ` · <a href="blog.html#cat-${esc(p.cat)}">${esc(catName(p.cat))}</a>` : ""}</p>
                <h2><a href="article.html#${esc(p.slug)}">${esc(p.titre)}</a></h2>
                <p class="sum">${esc(p.resume)}</p>
                <p class="efoot"><a href="article.html#${esc(p.slug)}">» Lire la suite</a><a href="article.html#${esc(p.slug)}" class="ccnt" data-slug="${esc(p.slug)}">${comCount(p)} commentaire(s)</a></p>
              </div>
            </div>
          </article>`).join("") : `<section class="box"><p class="empty">${POSTS.length ? "aucun article ne correspond… essaie un autre mot." : "pas encore d'article : le carnet s'ouvre bientôt ✿"}</p></section>`}
      </main>
      </div>`;
    const c = document.getElementById("clear");
    if (c) c.addEventListener("click", () => { state.q = ""; document.getElementById("q").value = ""; if (!location.hash) renderBlog(); });
    document.getElementById("q").value = state.q;
    if (CLOUD) CLOUD.counts().then(n => document.querySelectorAll(".ccnt").forEach(a => {
      const p = POSTS.find(x => x.slug === a.dataset.slug);
      if (p) a.textContent = `${comCount(p) + (n[p.slug] || 0)} commentaire(s)`;
    })).catch(() => {});
    document.getElementById("playbtn").addEventListener("click", toggleMusic);
    syncPlayer();
    if (h === "archives") document.getElementById("archives").scrollIntoView();
    else window.scrollTo(0, 0);
  }

  /* ---------- ARTICLE ---------- */
  function renderArticle() {
    const slug = decodeURIComponent(location.hash.slice(1));
    const i = POSTS.findIndex(p => p.slug === slug);
    const p = POSTS[i];
    if (!p) {
      app.innerHTML = `<div class="grid"><aside class="col-l">${blogSide("")}</aside><main class="col-r">${box("Oups", `<p class="empty">cet article n'existe pas (ou plus). <a href="blog.html">retour au journal</a></p>`)}</main></div>`;
      document.getElementById("playbtn").addEventListener("click", toggleMusic);
      return;
    }
    document.title = `${p.titre} · ${S.titreSite}`;
    const newer = POSTS[i - 1], older = POSTS[i + 1];
    app.innerHTML = `
      <div class="grid">
      <aside class="col-l">${blogSide("cat-" + p.cat)}</aside>
      <main class="col-r">
        <p class="back"><a href="blog.html">« retour au journal</a></p>
        <article class="box article">
          <header class="ahead">
            <p class="date">${esc(dateLong(p.date))}${catName(p.cat) ? ` · <a href="blog.html#cat-${esc(p.cat)}">${esc(catName(p.cat))}</a>` : ""}</p>
            <h1>${esc(p.titre)}</h1>
            ${ORN.fleuron}
            ${p.humeur || p.musique ? `<p class="ameta">${p.humeur ? `<span><b>Humeur :</b> ${esc(p.humeur)}</span>` : ""}${p.musique ? `<span><b>En fond :</b> ♫ ${esc(p.musique)}</span>` : ""}</p>` : ""}
          </header>
          ${p.image ? `<figure class="afig">${win(p.image.split("/").pop(), `<img src="${esc(p.image)}" alt="">`)}</figure>` : ""}
          <div class="prose">${md(p.contenu)}</div>
          <nav class="pn" aria-label="Autres articles">${newer ? `<a href="article.html#${esc(newer.slug)}">« ${esc(newer.titre)}</a>` : "<span></span>"}${older ? `<a href="article.html#${esc(older.slug)}">${esc(older.titre)} »</a>` : ""}</nav>
        </article>
        <section class="box" id="coms"><h2 class="plaque"><span>Commentaires <small id="ccount"></small></span></h2>
          <div id="clist"></div>${comForm("cform")}</section>
      </main>
      </div>`;
    mountComments({ list: "clist", count: "ccount", page: p.slug, base: p.commentaires || [], form: "cform", key: "kb-com-" + p.slug });
    document.getElementById("playbtn").addEventListener("click", toggleMusic);
    syncPlayer();
    window.scrollTo(0, 0);
  }

  /* ---------- boîte à musique (Web Audio) ou mp3 choisi dans l'admin ---------- */
  // petite valse en la mineur jouée note par note, comme une boîte à musique
  const TUNE = [[-3, 0, 4], [-8, 4, 7], [-7, 0, 5], [-5, 2, 7], [-3, 4, 9], [-10, 2, 5], [-8, -1, 4], [-3, 0, 4]];
  let actx = null, timer = null, step = 0;
  const hz = n => 440 * 2 ** (n / 12);
  function note(n, dur, vol) {
    const t = actx.currentTime, o = actx.createOscillator(), o2 = actx.createOscillator(), g = actx.createGain();
    o.type = "sine"; o2.type = "triangle"; o.frequency.value = hz(n + 12); o2.frequency.value = hz(n + 24);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0006, t + dur);
    o.connect(g); o2.connect(g); g.connect(actx.destination);
    o.start(t); o2.start(t); o.stop(t + dur + .05); o2.stop(t + dur + .05);
  }
  function tick() {
    const ch = TUNE[Math.floor(step / 3) % TUNE.length], s = step % 3;
    note(ch[s] + (s === 0 ? -12 : 0), s === 0 ? 1.6 : .9, s === 0 ? .12 : .07);
    step++;
  }
  let audio = null;
  const playing = () => !!timer || (!!audio && !audio.paused);
  function syncPlayer() {
    const pl = document.getElementById("player"), b = document.getElementById("playbtn");
    if (!pl) return;
    const on = playing();
    pl.classList.toggle("playing", on);
    b.textContent = on ? "■" : "▶";
    b.setAttribute("aria-label", on ? "Arrêter la musique" : "Lancer la musique");
  }
  function toggleMusic() {
    if (S.chanson.fichier) {
      if (!audio) {
        audio = new Audio(S.chanson.fichier);
        audio.loop = true;
        ["play", "pause", "ended"].forEach(ev => audio.addEventListener(ev, syncPlayer));
        audio.addEventListener("error", () => { toast("impossible de lire la musique"); syncPlayer(); });
      }
      if (audio.paused) audio.play().catch(e => { if (e.name !== "AbortError") toast("ton navigateur refuse la musique"); });
      else audio.pause();
      return;
    }
    try {
      if (timer) { clearInterval(timer); timer = null; }
      else {
        actx = actx || new (window.AudioContext || window.webkitAudioContext)();
        actx.resume();
        step = 0; tick(); timer = setInterval(tick, 330);
      }
    } catch (e) { toast("ton navigateur refuse la musique"); }
    syncPlayer();
  }

  document.addEventListener("click", e => {
    const t = e.target.closest("[data-toast]");
    if (t) { e.preventDefault(); toast(t.dataset.toast); }
  });

  /* ---------- démarrage : on charge data.js puis on dessine ---------- */
  function start(D) {
    S = D.site || {}; S.chanson = S.chanson || { titre: "", artiste: "" };
    CATS = D.categories || [];
    CLOUD = window.SB.cloud(S);
    POSTS = [...(D.posts || [])].filter(p => p && p.slug).sort((a, b) => String(b.date).localeCompare(a.date));
    if (PAGE === "home") document.title = `${S.titreSite} · le carnet de ${S.pseudo}`;
    try { if (!sessionStorage.getItem("kb-seen")) { sessionStorage.setItem("kb-seen", "1"); store.set("kb-visits", store.get("kb-visits", 0) + 1); } } catch (e) {}
    shell();
    if (PAGE === "home") renderHome();
    if (PAGE === "blog") { renderBlog(); addEventListener("hashchange", renderBlog); }
    if (PAGE === "article") { renderArticle(); addEventListener("hashchange", renderArticle); }
  }
  window.SB.loadData(start, () => { app.innerHTML = `<p class="box">impossible de charger <code>js/data.js</code>. vérifie que le fichier existe et que son contenu est du JSON valide.</p>`; });
}
