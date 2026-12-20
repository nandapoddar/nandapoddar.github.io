/* =====================================================================
   Page builder: draws the header, footer and each tab from content.js.
   You should not need to edit this file to update the site.
   ===================================================================== */
(function () {
  const D = window.SITE, P = D.profile, G = P.group || { name: "", subtitle: "", topics: "", intro: "" };
  if (P.goatcounter && location.hostname.endsWith("github.io")) {
    const gc = document.createElement("script");
    gc.async = true; gc.src = "https://gc.zgo.at/count.js";
    gc.setAttribute("data-goatcounter", `https://${P.goatcounter}.goatcounter.com/count`);
    document.head.appendChild(gc);
  }
  const page = document.body.dataset.page || "home";
  const $ = s => document.querySelector(s);
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const initials = n => {
    const w = (n || "").replace(/^(Dr\.|Prof\.)\s*/, "").replace(/\./g, " ").split(/\s+/).filter(Boolean);
    if (!w.length) return "";
    const rest = w.slice(1), last = rest.filter(x => x.length > 1).pop() || rest.pop() || "";
    return (w[0][0] + (last ? last[0] : "")).toUpperCase();
  };

  const pubs = D.publications;
  const albums = D.gallery.filter(a => a.photos && a.photos.length).concat(D.gallery.filter(a => (!a.photos || !a.photos.length) && !a.general));
  const allPhotos = albums.flatMap(a => (a.photos || []).map(p => ({ ...p, place: p.where || a.place, when: p.date || a.when })));

  /* ---------- header ---------- */
  const NAV = [
    ["index.html", "Home", "home"], ["about.html", "About", "about"], ["research.html", "Research", "research"],
    ["publications.html", "Publications", "publications"], ["group.html", "Group", "group"],
    ["gallery.html", "Gallery", "gallery"], ["videos.html", "Videos", "videos"], ["news.html", "News", "news"]
  ];
  const MORE = [["talks.html", "Talks", "talks"], ["teaching.html", "Teaching", "teaching"], ["service.html", "Service", "service"], ["contact.html", "Contact", "contact"]];
  const cur = k => k === page ? ' aria-current="page"' : "";
  const head = document.createElement("header");
  head.className = "site-head";
  head.innerHTML = `
    <div class="wrap">
      <a class="brand" href="index.html"><img src="${esc(P.photo)}" alt=""><div><b>${esc(P.name)}</b><span>${esc(G.name || "Applied mathematics and fluid mechanics")}</span></div></a>
      <nav class="nav" aria-label="Main">
        ${NAV.slice(1).map(([h, t, k]) => `<a href="${h}"${cur(k)}>${t}</a>`).join("")}
        <div class="more-menu"><button type="button" aria-expanded="false" id="moreBtn">More</button>
          <div class="drop">${MORE.map(([h, t, k]) => `<a href="${h}"${cur(k)}>${t}</a>`).join("")}</div></div>
        <a class="cv" href="cv.html"${cur("cv")}>CV</a>
      </nav>
      <button class="burger" type="button" aria-label="Open menu" aria-expanded="false" id="burger">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M3 12h18M3 18h18"/></svg></button>
    </div>
    <div class="mobile-nav">${[...NAV, ...MORE, ["cv.html", "CV", "cv"]].map(([h, t, k]) => `<a href="${h}"${cur(k)}>${t}</a>`).join("")}</div>`;
  document.body.prepend(head);
  $("#burger").addEventListener("click", e => { const o = head.classList.toggle("open"); e.currentTarget.setAttribute("aria-expanded", o); });
  const mm = $(".more-menu");
  $("#moreBtn").addEventListener("click", e => { const o = mm.classList.toggle("open"); e.currentTarget.setAttribute("aria-expanded", o); });
  document.addEventListener("click", e => { if (!mm.contains(e.target)) { mm.classList.remove("open"); $("#moreBtn").setAttribute("aria-expanded", "false"); } });

  /* ---------- small builders ---------- */
  const pageHero = (title, text) => `<section class="page-hero"><canvas data-sim="taylor" data-deco aria-hidden="true"></canvas>
    <div class="wrap"><h1>${title}</h1>${text ? `<p>${text}</p>` : ""}</div></section>`;
  const authors = a => esc(a).replace(/N\. Poddar(†?)/g, "<b>N. Poddar$1</b>");
  const plain = a => a.replace(/†/g, "");
  const cite = p => `${plain(p.authors)}${p.year ? ` (${p.year})` : ""}. ${p.title}. ${p.venue}${p.details ? " " + p.details : ""}${p.doi ? ". https://doi.org/" + p.doi : ""}${p.status ? ` (${p.status.toLowerCase()})` : ""}.`;
  const ALL = [];
  pubs.underReview.forEach((p, i) => ALL.push({ ...p, kind: "review", no: "R" + (pubs.underReview.length - i) }));
  pubs.journals.forEach((p, i) => ALL.push({ ...p, kind: "journal", no: "J" + (pubs.journals.length - i) }));
  pubs.proceedings.forEach((p, i) => ALL.push({ ...p, kind: "proc", no: "C" + (pubs.proceedings.length - i) }));
  const published = ALL.filter(p => p.kind !== "review");
  const pubItem = p => `<li class="pub" data-kind="${p.kind}" data-text="${esc((p.title + " " + p.authors + " " + p.venue + " " + (p.year || "")).toLowerCase())}">
      <span class="no">${p.no}</span>
      <div><p class="t">${esc(p.title)}</p>
        <p class="a">${authors(p.authors)}</p>
        <p class="v"><i>${esc(p.venue)}</i>${p.details ? " " + esc(p.details) : ""}${p.year ? ` (${p.year})` : ""}
          ${p.status ? `<span class="badge ur">${esc(p.status)}</span>` : ""}${p.authors.includes("Poddar†") ? '<span class="badge">Corresponding author</span>' : ""}</p>
        <div class="acts">${p.doi ? `<a href="https://doi.org/${esc(p.doi)}" target="_blank" rel="noopener">DOI ${esc(p.doi)}</a>` : ""}
          <button type="button" data-cite="${ALL.indexOf(p)}">Copy citation</button></div></div></li>`;
  const tl = (rows, f) => `<ul class="tl">${rows.map(f).join("")}</ul>`;
  const profileLinks = (cls, short) => `<ul class="linklist ${cls || ""}">${D.links.filter(l => !short || l.short !== "Faculty page").map(l => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(short ? (l.short || l.label) : l.label)}</a></li>`).join("")}</ul>`;
  const ava = (name, photo, fallback) => photo ? `<img class="ava" src="${esc(photo)}" alt="${esc(name)}">` : `<div class="ava" aria-hidden="true">${esc(initials(name) || fallback)}</div>`;
  const nm = (name, link) => link ? `<a href="${esc(link)}" target="_blank" rel="noopener">${esc(name)}</a>` : esc(name);
  const placeSvg = seed => {
    let d = "";
    for (let i = 0; i < 7; i++) { const y = 18 + i * 12, a = 6 + ((seed * 7 + i * 13) % 9); d += `<path d="M0 ${y} C 30 ${y - a}, 60 ${y + a}, 100 ${y}" fill="none" stroke="rgba(142,211,218,${.12 + i * .03})" stroke-width="1"/>`; }
    return `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${d}<circle cx="${55 + (seed * 17) % 35}" cy="${12 + (seed * 11) % 16}" r="2.2" fill="#ff4f8f"/></svg>`;
  };
  const shot = (p, i, eager) => `<button class="ph" type="button" data-shot="${i}" aria-label="Open photo: ${esc(p.caption)}"><img src="${esc(p.src)}" alt="${esc(p.caption)}"${eager ? "" : ' loading="lazy"'}></button>`;

  /* ---------- pages ---------- */
  const R = {};

  R.home = () => {
    const ann = D.announcements[0];
    const strip = (allPhotos.some(p => p.home) ? allPhotos.filter(p => p.home) : allPhotos).slice(0, 5);
    return `
    <section class="hero">
      <div class="wrap">
        <div>
          <h1><small>${esc(P.title)}</small>${esc(P.name)}</h1>
          <p class="role">${esc(P.role)}, ${esc(P.dept.split(",")[0])}</p>
          <p class="inst">${esc(P.inst)}, Chennai, India</p>
          <p class="tag">${esc(P.tagline)}</p>
          <ul class="roles">${P.visiting.concat(P.editorial).map(r => `<li>${esc(r)}</li>`).join("")}</ul>
          <div class="btns"><a class="btn" href="research.html">Research</a><a class="btn line" href="publications.html">Publications</a><a class="btn line" href="contact.html">Contact</a></div>
          <div class="on-deep hero-links">${profileLinks("", true)}</div>
        </div>
        <div class="portrait"><img src="${esc(P.photo)}" alt="Portrait of ${esc(P.name)}"></div>
      </div>
      <div class="flowband"><canvas data-sim="taylor" id="heroSim" aria-label="Animation of a dye line spreading in channel flow"></canvas>
        <p class="cap"><b>Live:</b> a line of dye released into channel flow is stretched by the fast centre and smeared across by diffusion, spreading far faster than diffusion alone. This is Taylor dispersion, where my research began.</p></div>
    </section>
    ${G.name ? `<section class="band groupband"><div class="wrap"><div class="gb">
      <div><h2>${esc(G.name)}</h2><p class="gsub">${esc(G.subtitle)}</p><p class="gtop">${esc(G.topics)}</p></div>
      <div><p class="gintro">${esc(G.intro)}</p><div class="btns"><a class="btn" href="group.html">Meet the group</a><a class="btn line" href="research.html">Research themes</a></div></div>
    </div></div></section>` : ""}
    <section class="band"><div class="wrap">
      <div class="sec-head"><h2>Research</h2><p>Connected lines of work, each shown as a live animation of the physics behind it.</p><a class="more" href="research.html">All research themes</a></div>
      <div class="tiles">${D.themes.map(t => `<a class="tile" href="research.html#${t.id}"><canvas data-sim="${t.sim}" aria-hidden="true"></canvas><div><h3>${esc(t.title)}</h3><p>${esc(t.short)}</p></div></a>`).join("")}</div>
    </div></section>
    ${strip.length ? `<section class="band moments"><div class="wrap">
      <div class="sec-head"><h2>Places and people</h2><p>The universities and cities where the work has taken me.</p><a class="more" href="gallery.html">Open the gallery</a></div>
      <div class="strip">${strip.map(p => shot(p, allPhotos.indexOf(p), true)).join("")}</div></div></section>` : ""}
    <section class="band tint"><div class="wrap split">
      <div><div class="sec-head"><h2>News</h2><a class="more" href="news.html">All news</a></div>
        <ul class="news">${D.news.slice(0, 5).map(n => `<li><time>${esc(n.date)}</time><div><span class="chip ${esc(n.tag)}">${esc(n.tag)}</span>${esc(n.text)}</div></li>`).join("")}</ul></div>
      <aside>${ann ? `<div class="notice"><h3>${esc(ann.title)}</h3><p>${esc(ann.text)}</p>${ann.action ? `<a class="btn" href="${esc(ann.action.url)}">${esc(ann.action.label)}</a><p class="small" style="margin:12px 0 0">${esc(P.emails[0])}</p>` : ""}</div>` : ""}</aside>
    </div></section>
    <section class="band"><div class="wrap">
      <div class="sec-head"><h2>Recent papers</h2><a class="more" href="publications.html">All publications</a></div>
      <ul class="pubs">${published.slice(0, 4).map(pubItem).join("")}</ul>
    </div></section>
    <section class="band tint"><div class="wrap">
      <div class="sec-head"><h2>Academic journey</h2><p>From Cooch Behar to Warwick, Tsinghua, Ben-Gurion, Galway and Chennai.</p><a class="more" href="about.html">Full biography</a></div>
      <ol class="journey">${D.journey.map(j => `<li><em>${esc(j.year)}</em><b>${esc(j.place)}</b><span>${esc(j.what)}</span></li>`).join("")}</ol>
      <ul class="visit"><li><b>Visiting appointments:</b> Peking University</li><li>Macau University of Science and Technology</li><li>CNRS, France</li></ul>
    </div></section>`;
  };

  R.about = () => `${pageHero("About", "I use mathematics to understand how things move and spread in flowing fluids, from medicines in arteries and pollutants in rivers to swimming algae and glaciers.")}
    <section class="band"><div class="wrap split">
      <div class="prose">${P.bio.map(p => `<p>${esc(p)}</p>`).join("")}</div>
      <aside><img class="about-photo" src="${esc(P.photo)}" alt="Portrait of ${esc(P.name)}">
        <dl class="kv" style="margin-top:24px"><dt>Position</dt><dd>${esc(P.role)}, ${esc(P.inst)}</dd>
        <dt>Office</dt><dd>${P.office ? esc(P.office) + ", " : ""}${esc(P.dept)}, ${esc(P.inst)}, ${esc(P.place)}</dd>
        <dt>Email</dt><dd>${P.emails.map(e => `<a href="mailto:${esc(e)}">${esc(e)}</a>`).join("<br>")}</dd>
        ${G.name ? `<dt>Group</dt><dd><a href="group.html">${esc(G.name)}</a>: ${esc(G.subtitle)}</dd>` : ""}</dl>
        <h3 style="margin:24px 0 12px">Research profiles</h3>${profileLinks("", false)}</aside>
    </div></section>
    <section class="band tint"><div class="wrap"><div class="sec-head"><h2>Appointments</h2></div>
      ${tl(D.appointments, a => `<li><span class="when">${esc(a.when)}</span><div><b>${esc(a.what)}</b><span class="where">${esc(a.where)}</span></div></li>`)}</div></section>
    <section class="band"><div class="wrap cols2">
      <div><div class="sec-head"><h2>Education</h2></div>${tl(D.education, e => `<li><span class="when">${esc(e.when)}</span><div><b>${esc(e.what)}</b><span class="where">${esc(e.where)}</span><div class="note">${esc(e.note)}</div></div></li>`)}</div>
      <div><div class="sec-head"><h2>Editorial roles</h2></div>${tl(D.service.editorial, e => `<li><span class="when">${esc(e.role)}</span><div><b><a href="${esc(e.url)}" target="_blank" rel="noopener">${esc(e.journal)}</a></b><span class="where">${esc(e.publisher)}</span></div></li>`)}</div>
    </div></section>
    <section class="band"><div class="wrap"><div class="sec-head"><h2>Fellowships and awards</h2></div>
      ${tl(D.awards, a => `<li><span class="when">${esc(a.when)}</span><div><b>${esc(a.what)}</b><span class="where">${esc(a.who)}</span></div></li>`)}</div></section>`;

  R.research = () => {
    const rel = id => published.filter(p => (p.tags || []).includes(id)).slice(0, 4);
    return `${pageHero("Research", "My work follows things carried by fluids: solutes, particles, swimming cells and the fluids themselves as they spread and break into patterns.")}
    <section class="band" style="padding-bottom:0"><div class="wrap"><ul class="linklist">${D.themes.map(t => `<li><a href="#${t.id}">${esc(t.title)}</a></li>`).join("")}</ul></div></section>
    <section class="band"><div class="wrap">${D.themes.map(t => {
      const r = rel(t.id);
      return `<article class="theme" id="${t.id}">
        <figure class="viz"><canvas data-sim="${t.sim}" id="sim-${t.id}" aria-label="Animation: ${esc(t.title)}"></canvas>
          <figcaption><button class="playbtn" type="button" data-sim-toggle="sim-${t.id}">Pause</button></figcaption></figure>
        <div><h2>${esc(t.title)}</h2><p>${esc(t.text)}</p>
          <ul class="pts">${t.points.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
          ${r.length ? `<div class="rel"><h3>Related papers</h3><ol>${r.map(p => `<li>${esc(p.title)}. <i>${esc(p.venue)}</i> (${p.year})${p.status ? `, ${esc(p.status.toLowerCase())}` : ""}.</li>`).join("")}</ol></div>` : ""}
        </div></article>`;
    }).join("")}</div></section>`;
  };

  const KINDS = [["journal", "Journal articles", "Peer-reviewed journal articles"], ["review", "Under review", "Under review"], ["proc", "Proceedings and chapters", "Proceedings papers and book chapters"]].filter(([k]) => ALL.some(p => p.kind === k));
  R.publications = () => `${pageHero("Publications", "Peer-reviewed journal articles, proceedings papers and book chapters, numbered newest first. † marks the corresponding author.")}
    <section class="band"><div class="wrap">
      <div class="toolbar"><input type="search" id="pubq" placeholder="Search titles, co-authors, journals or years" aria-label="Search publications">
        <div class="seg" role="group" aria-label="Filter by type">
          <button type="button" data-k="all" aria-pressed="true">All</button>
          ${KINDS.map(([k, b]) => `<button type="button" data-k="${k}" aria-pressed="false">${b}</button>`).join("")}</div></div>
      <p class="muted small" id="pubcount"></p>
      ${[["review", "", "Under review"], ...KINDS.filter(([k]) => k !== "review")].filter(([k]) => ALL.some(p => p.kind === k)).map(([k, , h]) =>
        `<div class="pubgroup" data-group="${k}"><h2>${h}</h2><ul class="pubs">${ALL.filter(p => p.kind === k).map(pubItem).join("")}</ul></div>`).join("")}
      <p class="empty" id="pubempty" hidden>No publication matches that search. Try a shorter word, a co-author's surname or a year.</p>
      <p class="muted small" style="margin-top:28px">Citation counts and the full record: <a href="${esc(D.links[0].url)}" target="_blank" rel="noopener">Google Scholar</a>, <a href="${esc(D.links[1].url)}" target="_blank" rel="noopener">Scopus</a> and <a href="${esc(D.links[2].url)}" target="_blank" rel="noopener">Web of Science</a>.</p>
    </div></section>`;

  R.group = () => `${pageHero(esc(G.name || "Group"), `${esc(G.subtitle)}${G.topics ? `<br>${esc(G.topics)}` : ""}`)}
    <section class="band"><div class="wrap"><div class="pi"><img src="${esc(P.photo)}" alt="Portrait of ${esc(P.name)}">
      <div><h2>${esc(P.title)} ${esc(P.name)}</h2><p class="lead" style="margin-top:10px">Group leader. ${esc(P.role)}, ${esc(P.inst)}.</p>
      ${G.intro ? `<p style="margin-top:14px;max-width:72ch">${esc(G.intro)}</p>` : ""}
      ${profileLinks("", true)}
      <div class="btns" style="margin-top:18px"><a class="btn" href="contact.html">Join the group</a><a class="btn line" href="research.html">Research themes</a></div></div></div></div></section>
    <section class="band tint"><div class="wrap"><div class="sec-head"><h2>Ph.D. scholars</h2></div>
      <div class="people">${D.group.phd.map(s => `<div class="person">${ava(s.name, s.photo, "PhD")}<b>${nm(s.name || "Ph.D. scholar", s.link)}</b><span>${esc(s.role)}</span>${s.topic ? `<span>${esc(s.topic)}</span>` : ""}${s.since ? `<span>Since ${esc(s.since)}</span>` : ""}${s.link ? `<span><a href="${esc(s.link)}" target="_blank" rel="noopener">Google Scholar profile</a></span>` : ""}</div>`).join("")}</div></div></section>
    <section class="band"><div class="wrap"><div class="sec-head"><h2>Undergraduate research projects</h2></div>
      <div class="cols2">${D.group.ug.map(g => `<div class="proj"><h3>${esc(g.project)}</h3>${g.topic ? `<p class="muted">${esc(g.topic)}</p>` : ""}
        <div class="team">${g.students.map(s => `<div>${ava(s.name, s.photo, "UG")}<b>${esc(s.name || "Undergraduate researcher")}</b></div>`).join("")}</div></div>`).join("")}</div></div></section>
    ${D.group.alumni.length ? `<section class="band"><div class="wrap"><div class="sec-head"><h2>Alumni</h2></div><div class="people">${D.group.alumni.map(a => `<div class="person">${ava(a.name, a.photo, "")}<b>${nm(a.name, a.link)}</b><span>${esc(a.role)}</span></div>`).join("")}</div></div></section>` : ""}
    <section class="band tint"><div class="wrap"><div class="sec-head"><h2>Collaborators</h2><p>Co-authors and colleagues I work with.</p></div>
      <ul class="collab">${D.group.collaborators.map(c => `<li><b>${nm(c.name, c.link)}</b><span>${esc(c.inst)}</span></li>`).join("")}</ul></div></section>
    ${D.announcements[0] ? `<section class="band"><div class="wrap"><div class="notice"><h3>${esc(D.announcements[0].title)}</h3><p>${esc(D.announcements[0].text)}</p><a class="btn" href="contact.html">How to get in touch</a></div></div></section>` : ""}`;

  R.gallery = () => {
    const withP = albums.filter(a => a.photos && a.photos.length), without = albums.filter(a => !a.photos || !a.photos.length);
    let k = 0;
    return `${pageHero("Gallery", "The universities and cities where my research has taken me, and the people I have worked with there.")}
    ${withP.map((a, ai) => `<section class="band${ai % 2 ? " tint" : ""}"><div class="wrap">
      <div class="sec-head album-head"><div><h2>${esc(a.place)}</h2><p class="when">${esc(a.when)}</p></div><p>${esc(a.text)}</p></div>
      <div class="wall">${a.photos.map(p => `<figure>${shot(p, k++)}<figcaption>${p.link ? `<a href="${esc(p.link)}" target="_blank" rel="noopener">${esc(p.caption)}</a>` : esc(p.caption)}</figcaption></figure>`).join("")}</div>
    </div></section>`).join("")}
    ${without.length ? `<section class="band${withP.length % 2 ? " tint" : ""}"><div class="wrap"><div class="sec-head"><h2>More places</h2></div>
      <div class="places">${without.map((a, i) => `<div class="place">${placeSvg(i + 2)}<b>${esc(a.place)}</b><span>${esc(a.text)}</span><span>${esc(a.when)}</span></div>`).join("")}</div></div></section>` : ""}`;
  };

  R.videos = () => {
    const films = [
      ["taylor", "Taylor dispersion in a channel", "A line of dye is sheared by the parabolic velocity profile and mixed across by diffusion."],
      ["reactive", "Reactive transport with absorbing walls", "The same pulse loses solute each time it reaches a reactive wall; the tally shows what is left."],
      ["moments", "Moments of a dispersing cloud", "Skewness and kurtosis of the cloud decay as it approaches the Gaussian of Taylor's theory."],
      ["fingering", "Viscous fingering instability", "A runny fluid injected into a thicker one: tiny ripples on the front grow into fingers at the fastest-growing wavelength."],
      ["gravity", "Lubricated gravity current", "A viscous current spreads over a lubricating layer until the two fronts lock."],
      ["stenosis", "Drug pulse through a stenosed artery", "A viscoplastic plug core moves as a block while the sheared layer near the wall spreads the dose."],
      ["jeffery", "Elongated particles at a permeable wall", "Rod-like particles flip on Jeffery orbits; near the wall they vault over the surface or are pinned at a pore."],
      ["swimmers", "Gyrotactic swimmers in downwelling flow", "Bottom-heavy swimmers focus at the centre; pink cells swim in helices, aqua cells swim straight, and they switch."],
      ["settling", "Settling particles from a periodic source", "Bursts of particles sink through a turbulent log-law flow and settle on the bed."]
    ];
    return `${pageHero("Videos", "Live animations of the physics in my work, with recorded talks and simulation films.")}
    ${D.videos.length ? `<section class="band"><div class="wrap"><div class="sec-head"><h2>Talks and simulation films</h2></div><div class="vids">${D.videos.map(v => `<div class="vid">
      ${v.youtube ? `<iframe src="https://www.youtube-nocookie.com/embed/${esc(v.youtube)}" title="${esc(v.title)}" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>` : `<video controls preload="metadata" src="${esc(v.file)}"${v.poster ? ` poster="${esc(v.poster)}"` : ""}></video>`}
      <div class="meta"><h3>${esc(v.title)}</h3><p>${esc(v.text || "")}</p><p class="small">${esc(v.date || "")}</p></div></div>`).join("")}</div></div></section>` : ""}
    <section class="band"><div class="wrap"><div class="vids">${films.map(([s, t, d]) => `<div class="vid"><canvas data-sim="${s}" id="film-${s}" aria-label="Animation: ${esc(t)}"></canvas>
        <div class="meta"><h3>${esc(t)}</h3><p>${esc(d)}</p><button class="playbtn" type="button" data-sim-toggle="film-${s}">Pause</button></div></div>`).join("")}</div></div></section>`;
  };

  R.news = () => {
    const tags = ["All", ...new Set(D.news.map(n => n.tag))];
    return `${pageHero("News", "Papers, talks, visits and appointments, newest first.")}
    <section class="band"><div class="wrap split">
      <div><div class="toolbar"><div class="seg" role="group" aria-label="Filter news">${tags.map((t, i) => `<button type="button" data-tag="${esc(t)}" aria-pressed="${i === 0}">${esc(t)}</button>`).join("")}</div></div>
        <ul class="news" id="newslist">${D.news.map(n => `<li data-tag="${esc(n.tag)}"><time>${esc(n.date)}</time><div><span class="chip ${esc(n.tag)}">${esc(n.tag)}</span>${esc(n.text)}</div></li>`).join("")}</ul></div>
      <aside>${D.announcements.map(a => `<div class="notice" style="margin-bottom:18px"><h3>${esc(a.title)}</h3><p>${esc(a.text)}</p>${a.action ? `<a class="btn" href="${esc(a.action.url)}">${esc(a.action.label)}</a><p class="small" style="margin:12px 0 0">${esc(P.emails[0])}</p>` : ""}</div>`).join("")}</aside>
    </div></section>`;
  };

  R.talks = () => {
    const T = D.talks;
    const talk = x => `<li><span class="when">${esc(x.date)}</span><div><b>${esc(x.event)}</b><span class="where">${esc(x.where)}</span><div class="ttl">${esc(x.title)}</div></div></li>`;
    return `${pageHero("Talks", "Invited talks and seminars, conference presentations and research visits.")}
    <section class="band"><div class="wrap"><div class="sec-head"><h2>Invited talks and seminars</h2></div>${tl(T.invited, talk)}</div></section>
    <section class="band tint"><div class="wrap"><div class="sec-head"><h2>Conference presentations</h2></div>${tl(T.conferences, talk)}</div></section>
    <section class="band"><div class="wrap cols2">
      <div><div class="sec-head"><h2>Research visits</h2></div>${tl(T.visits, v => `<li><span class="when">${esc(v.date)}</span><div><b>${esc(v.where)}</b><span class="where">${esc(v.what)}</span></div></li>`)}</div>
      <div><div class="sec-head"><h2>Organisation</h2></div>${tl(T.organised, o => `<li><span class="when">${esc(o.date)}</span><div><b>${esc(o.what)}</b><span class="where">${esc(o.where)}</span></div></li>`)}</div>
    </div></section>`;
  };

  R.teaching = () => `${pageHero("Teaching", "Courses I teach and the students I supervise.")}
    <section class="band"><div class="wrap"><div class="sec-head"><h2>Courses</h2></div>
      ${tl(D.teaching, c => `<li><span class="when">${esc(c.when)}</span><div><b>${esc(c.course)}</b><span class="where">${esc(c.level)}</span></div></li>`)}</div></section>
    <section class="band tint"><div class="wrap"><div class="sec-head"><h2>Supervision</h2><a class="more" href="group.html">Meet the group</a></div>
      ${tl(D.group.phd.map(s => ({ w: "Ph.D.", n: s.name, r: s.role })).concat(D.group.ug.map(g => ({ w: "Undergraduate", n: g.project, r: g.students.map(s => s.name).filter(Boolean).join(", ") }))),
        x => `<li><span class="when">${esc(x.w)}</span><div><b>${esc(x.n)}</b><span class="where">${esc(x.r)}</span></div></li>`)}</div></section>`;

  R.service = () => `${pageHero("Service", "Editorial work, peer review and professional societies.")}
    <section class="band"><div class="wrap"><div class="sec-head"><h2>Editorial roles</h2></div>
      ${tl(D.service.editorial, e => `<li><span class="when">${esc(e.role)}</span><div><b><a href="${esc(e.url)}" target="_blank" rel="noopener">${esc(e.journal)}</a></b><span class="where">${esc(e.publisher)}</span></div></li>`)}</div></section>
    <section class="band tint"><div class="wrap"><div class="sec-head"><h2>Reviewer for</h2></div>
      <ul class="rev">${D.service.reviewer.map(([j, p]) => `<li>${esc(j)}<span>${esc(p)}</span></li>`).join("")}</ul></div></section>
    <section class="band"><div class="wrap cols2">
      <div><div class="sec-head"><h2>Memberships</h2></div>${tl(D.service.memberships, ([r, s]) => `<li><span class="when">${esc(r)}</span><div><b>${esc(s)}</b></div></li>`)}</div>
      <div><div class="sec-head"><h2>Organisation</h2></div>${tl(D.talks.organised, o => `<li><span class="when">${esc(o.date)}</span><div><b>${esc(o.what)}</b><span class="where">${esc(o.where)}</span></div></li>`)}</div>
    </div></section>`;

  R.cv = () => `${pageHero("Curriculum vitae", P.cv ? "The full CV as a PDF, with the main facts below." : "The main facts from my CV. The full CV as a PDF will be added here soon.")}
    <section class="band"><div class="wrap split">
      <div>${P.cv
        ? `<div class="btns"><a class="btn" href="${esc(P.cv)}" download>Download CV (PDF)</a><a class="btn line" href="${esc(P.cv)}" target="_blank" rel="noopener">Open in a new tab</a></div>`
        : `<div class="notice cv-soon"><h3>Updated CV coming soon</h3><p>The full CV as a PDF will be available to download here shortly. Until then, please write to me if you would like a copy.</p><a class="btn" href="mailto:${esc(P.emails[0])}?subject=CV%20request">Request the CV by email</a></div>`}
        <div class="sec-head" style="margin-top:36px"><h2>Appointments</h2></div>
        ${tl(D.appointments, a => `<li><span class="when">${esc(a.when)}</span><div><b>${esc(a.what)}</b><span class="where">${esc(a.where)}</span></div></li>`)}
        <div class="sec-head" style="margin-top:36px"><h2>Education</h2></div>
        ${tl(D.education, e => `<li><span class="when">${esc(e.when)}</span><div><b>${esc(e.what)}</b><span class="where">${esc(e.where)}</span><div class="note">${esc(e.note)}</div></div></li>`)}</div>
      <aside><img class="about-photo" src="${esc(P.photo)}" alt="Portrait of ${esc(P.name)}">
        <h3 style="margin:28px 0 12px">Profiles</h3><ul class="linklist">${D.links.map(l => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a></li>`).join("")}</ul></aside>
    </div></section>`;

  R.contact = () => `${pageHero("Contact", "Students, collaborators and editors are welcome to write.")}
    <section class="band"><div class="wrap split">
      <div><dl class="kv">
        <dt>Email</dt><dd>${P.emails.map(e => `<a href="mailto:${esc(e)}">${esc(e)}</a>`).join("<br>")}</dd>
        <dt>Office</dt><dd>${P.office ? esc(P.office) + "<br>" : ""}${esc(P.dept)}<br>${esc(P.inst)}<br>${esc(P.place)}</dd>
        <dt>Visiting</dt><dd>${P.visiting.map(esc).join("<br>")}</dd></dl>
        <h3 style="margin:32px 0 12px">Profiles</h3><ul class="linklist">${D.links.map(l => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a></li>`).join("")}</ul></div>
      <aside>${D.announcements.map(a => `<div class="notice"><h3>${esc(a.title)}</h3><p>${esc(a.text)}</p>${a.action ? `<a class="btn" href="${esc(a.action.url)}">${esc(a.action.label)}</a>` : ""}</div>`).join("")}</aside>
    </div></section>`;

  /* ---------- render ---------- */
  const main = document.createElement("main");
  main.id = "main";
  main.innerHTML = (R[page] || R.home)();
  head.after(main);

  const foot = document.createElement("footer");
  foot.className = "site-foot";
  foot.innerHTML = `<div class="wrap">
      <div><h3>${esc(P.title)} ${esc(P.name)}</h3>${G.name ? `<p><a href="group.html">${esc(G.name)}</a>: ${esc(G.subtitle)}</p>` : ""}<p>${esc(P.role)}<br>${esc(P.dept)}<br>${esc(P.inst)}<br>${esc(P.place)}</p></div>
      <div><h3>Contact</h3><ul>${P.emails.map(e => `<li><a href="mailto:${esc(e)}">${esc(e)}</a></li>`).join("")}</ul></div>
      <div><h3>Profiles</h3><ul>${D.links.map(l => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a></li>`).join("")}</ul></div>
      <div class="base"><span>© ${new Date().getFullYear()} ${esc(P.name)}</span><span class="visits" hidden></span><span>Animations are simplified illustrations of the physics.</span></div></div>`;
  main.after(foot);

  /* Public visitor total in the footer. It shows only while "Allow adding visitor counts
     on your website" is ticked in the GoatCounter settings; untick it to hide the line. */
  if (P.goatcounter && location.hostname.endsWith("github.io") && window.fetch) {
    fetch(`https://${P.goatcounter}.goatcounter.com/counter/TOTAL.json`)
      .then(r => r.ok ? r.json() : null)
      .then(j => {
        if (!j || !j.count) return;
        const v = foot.querySelector(".visits");
        v.textContent = `Visitors since December 2026: ${j.count}`;
        v.hidden = false;
      })
      .catch(() => {});
  }

  /* ---------- behaviour ---------- */
  const toast = document.createElement("div"); toast.className = "toast"; toast.setAttribute("role", "status"); document.body.append(toast);
  const say = m => { toast.textContent = m; toast.classList.add("show"); clearTimeout(say.t); say.t = setTimeout(() => toast.classList.remove("show"), 2200); };

  document.addEventListener("click", async e => {
    const b = e.target.closest("[data-cite]"); if (!b) return;
    const txt = cite(ALL[+b.dataset.cite]);
    try { await navigator.clipboard.writeText(txt); say("Citation copied"); }
    catch { say("Copy is blocked here; the citation is selected instead"); const r = document.createRange(); r.selectNodeContents(b.closest(".pub")); getSelection().removeAllRanges(); getSelection().addRange(r); }
  });

  /* photo viewer: any [data-shot] opens the full set of photos */
  if (document.querySelector("[data-shot]")) {
    const lb = document.createElement("div");
    lb.className = "lb"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true"); lb.setAttribute("aria-label", "Photo viewer");
    lb.innerHTML = `<button class="x" type="button" aria-label="Close">×</button><button class="pv" type="button" aria-label="Previous photo">‹</button><button class="nx" type="button" aria-label="Next photo">›</button><figure><img alt=""><figcaption></figcaption></figure>`;
    document.body.append(lb);
    const img = lb.querySelector("img"), cap = lb.querySelector("figcaption");
    let k = 0, opener = null;
    const show = j => { k = (j + allPhotos.length) % allPhotos.length; const p = allPhotos[k]; img.src = p.src; img.alt = p.caption; cap.textContent = `${p.caption}. ${[p.place, p.when].filter(Boolean).join(", ")}  (${k + 1} of ${allPhotos.length})`; };
    const close = () => { lb.classList.remove("open"); document.body.style.overflow = ""; if (opener) opener.focus(); };
    document.querySelectorAll("[data-shot]").forEach(b => b.addEventListener("click", () => { opener = b; show(+b.dataset.shot); lb.classList.add("open"); document.body.style.overflow = "hidden"; lb.querySelector(".x").focus(); }));
    lb.querySelector(".x").addEventListener("click", close);
    lb.querySelector(".pv").addEventListener("click", () => show(k - 1));
    lb.querySelector(".nx").addEventListener("click", () => show(k + 1));
    lb.addEventListener("click", e => { if (e.target === lb) close(); });
    addEventListener("keydown", e => { if (!lb.classList.contains("open")) return; if (e.key === "Escape") close(); if (e.key === "ArrowLeft") show(k - 1); if (e.key === "ArrowRight") show(k + 1); });
  }

  if (page === "publications") {
    const q = $("#pubq"), btns = [...document.querySelectorAll(".seg [data-k]")];
    let kind = "all";
    const apply = () => {
      const s = q.value.trim().toLowerCase(); let n = 0;
      document.querySelectorAll(".pub").forEach(li => { const ok = (kind === "all" || li.dataset.kind === kind) && (!s || li.dataset.text.includes(s)); li.hidden = !ok; if (ok) n++; });
      document.querySelectorAll(".pubgroup").forEach(g => g.hidden = !g.querySelector(".pub:not([hidden])"));
      $("#pubempty").hidden = n > 0;
      $("#pubcount").textContent = s || kind !== "all" ? `${n} shown` : "";
    };
    q.addEventListener("input", apply);
    btns.forEach(b => b.addEventListener("click", () => { kind = b.dataset.k; btns.forEach(x => x.setAttribute("aria-pressed", String(x === b))); apply(); }));
    addEventListener("claude:export", e => e.detail.setRows(".pubgroup", ALL.map(p => ({ Number: p.no, Title: p.title, Authors: plain(p.authors), Venue: p.venue, Details: p.details || "", Year: p.year || "", Status: p.status || "Published", DOI: p.doi ? "https://doi.org/" + p.doi : "" }))));
  }

  if (page === "news") {
    const btns = [...document.querySelectorAll(".seg [data-tag]")];
    btns.forEach(b => b.addEventListener("click", () => {
      btns.forEach(x => x.setAttribute("aria-pressed", String(x === b)));
      document.querySelectorAll("#newslist li").forEach(li => li.hidden = b.dataset.tag !== "All" && li.dataset.tag !== b.dataset.tag);
    }));
  }

  if (window.SIMS) {
    window.SIMS.mountAll(document);
    if (window.SIMS.reduced) document.querySelectorAll("[data-sim-toggle]").forEach(b => { b.textContent = "Play"; b.setAttribute("aria-pressed", "true"); });
  }
  if (location.hash) { const t = document.getElementById(location.hash.slice(1)); if (t) setTimeout(() => t.scrollIntoView(), 60); }
})();
