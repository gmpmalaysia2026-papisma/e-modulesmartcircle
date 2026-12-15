/* e-Module Smart Circle 1 — logik aplikasi (tanpa framework) */
(function () {
  "use strict";

  const CFG = window.APP_CONFIG || {};
  const DEMO_MODE = !!CFG.DEMO;
  const MODS = window.MODULES || [];
  const $app = document.getElementById("app");
  const LS = {
    user: "usrah_user",          // sesi log masuk semasa
    accounts: "usrah_accounts",  // akaun berdaftar dalam peranti ini (ikut emel)
    queue: "usrah_queue",
    // kemajuan & nota disimpan berasingan bagi setiap emel
    get prog() { return "usrah_progress:" + ((getUser() || {}).email || "_"); },
    get notes() { return "usrah_notes:" + ((getUser() || {}).email || "_"); }
  };

  /* ---------------- Storan ---------------- */
  const mem = {};
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return k in mem ? mem[k] : d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { mem[k] = v; } }
  };
  const getUser = () => { const u = store.get(LS.user, null); return u && u.email ? u : null; };
  const getProg = () => store.get(LS.prog, {});
  function modProg(id) {
    const p = getProg();
    return p[id] || { seen: [], best: null, attempts: 0, passed: false };
  }
  function saveModProg(id, mp) {
    const p = getProg(); p[id] = mp; store.set(LS.prog, p);
  }
  const notes = () => store.get(LS.notes, {});
  function setNote(k, v) { const n = notes(); n[k] = v; store.set(LS.notes, n); }

  /* ---------------- Utiliti ---------------- */
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const h = (html) => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const letters = "ABCDEFGH";
  const findMod = (id) => MODS.find((m) => m.id === id);
  function toast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg; t.classList.add("show");
    clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("show"), 2600);
  }
  function uid() { return "u" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }

  /* ---------------- API (Google Apps Script) ---------------- */
  const api = {
    enabled: () => !!CFG.API_URL,
    async post(payload) {
      // text/plain mengelakkan CORS preflight pada Apps Script
      const res = await fetch(CFG.API_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(Object.assign({ key: CFG.API_KEY, idToken: await auth.token() }, payload))
      });
      const j = await res.json();
      if (!j.ok) throw new Error(j.error || "Ralat pelayan");
      return j;
    },
    async get(params) {
      const tok = await auth.token();
      const q = new URLSearchParams(Object.assign({ key: CFG.API_KEY }, tok ? { idToken: tok } : {}, params));
      const res = await fetch(CFG.API_URL + "?" + q.toString());
      const j = await res.json();
      if (!j.ok) throw new Error(j.error || "Ralat pelayan");
      return j;
    }
  };
  function enqueue(item) {
    const q = store.get(LS.queue, []);
    item.ts = item.ts || new Date().toISOString();
    q.push(item); store.set(LS.queue, q);
    flushQueue();
  }
  let flushing = false;
  async function flushQueue() {
    if (!api.enabled() || flushing || !navigator.onLine) return;
    if (auth.mode === "firebase" && !auth.firebaseEmail()) return;
    flushing = true;
    try {
      let q = store.get(LS.queue, []);
      while (q.length) {
        await api.post(q[0]);
        q.shift(); store.set(LS.queue, q);
      }
    } catch (e) {
      console.warn("Sync tertangguh:", e.message);
    } finally { flushing = false; }
  }
  window.addEventListener("online", () => { updateNet(); flushQueue(); });
  window.addEventListener("offline", updateNet);
  function updateNet() {
    const el = document.getElementById("netStatus");
    el.hidden = navigator.onLine;
    el.textContent = "Anda di luar talian — modul masih boleh dibaca; markah akan dihantar apabila talian pulih.";
  }

  /* ---------------- Pengesahan: emel + kata laluan ----------------
   * Mod "firebase": Firebase Authentication (jika APP_CONFIG.FIREBASE.apiKey diisi).
   * Mod "local"   : akaun disimpan dalam peranti (untuk demo / tanpa Firebase),
   *                 kata laluan disimpan sebagai cincang PBKDF2, bukan teks biasa.
   */
  const COURSES = ["Perubatan (MBBS/MD)", "Pergigian", "Farmasi", "Kejururawatan", "Sains Bioperubatan", "Fisioterapi", "Sains Kesihatan Bersekutu", "Asasi Sains / Pra-Perubatan"];
  const UNIS = ["Universiti Malaya (UM)", "Universiti Kebangsaan Malaysia (UKM)", "Universiti Sains Malaysia (USM)", "Universiti Putra Malaysia (UPM)", "Universiti Teknologi MARA (UiTM)", "Universiti Islam Antarabangsa Malaysia (UIAM)", "Universiti Sains Islam Malaysia (USIM)", "Universiti Malaysia Sarawak (UNIMAS)", "Universiti Malaysia Sabah (UMS)", "Universiti Sultan Zainal Abidin (UniSZA)", "Universiti Pertahanan Nasional Malaysia (UPNM)"];
  const YEARS = ["Asasi / Foundation", "Tahun 1", "Tahun 2", "Tahun 3", "Tahun 4", "Tahun 5", "Tahun 6", "Pegawai Perubatan / Graduan"];
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const normEmail = (e) => String(e || "").trim().toLowerCase();
  const normPhone = (p) => String(p || "").replace(/[\s-]/g, "");
  const PHONE_RE = /^\+?\d{9,15}$/;
  const MIN_PW = 8;
  const accounts = () => store.get(LS.accounts, {});
  function saveAccount(u) { const a = accounts(); const old = a[u.email] || {}; a[u.email] = Object.assign({}, old, u, { pw: old.pw }); store.set(LS.accounts, a); }
  function loadScript(src) {
    return new Promise((res, rej) => { const s = document.createElement("script"); s.src = src; s.onload = res; s.onerror = () => rej(new Error("Gagal memuatkan " + src)); document.head.appendChild(s); });
  }
  function bmError(e) {
    const c = (e && e.code) || "";
    const map = {
      "auth/invalid-credential": "Emel atau kata laluan salah.",
      "auth/wrong-password": "Emel atau kata laluan salah.",
      "auth/user-not-found": "Emel atau kata laluan salah.",
      "auth/invalid-email": "Format emel tidak sah.",
      "auth/email-already-in-use": "Emel ini sudah berdaftar. Sila log masuk.",
      "auth/weak-password": "Kata laluan terlalu lemah.",
      "auth/too-many-requests": "Terlalu banyak cubaan. Cuba lagi sebentar.",
      "auth/network-request-failed": "Tiada sambungan internet.",
      "auth/missing-password": "Sila masukkan kata laluan."
    };
    if (c.indexOf("auth/api-key-not-valid") === 0) return "Konfigurasi Firebase tidak sah (apiKey). Sila hubungi pentadbir.";
    if (c === "auth/operation-not-allowed") return "Log masuk emel/kata laluan belum diaktifkan dalam Firebase Console.";
    return map[c] || (e && e.message) || "Ralat tidak diketahui.";
  }
  async function pbkdf2(pw, saltB64) {
    const enc = new TextEncoder();
    const salt = saltB64 ? Uint8Array.from(atob(saltB64), (c) => c.charCodeAt(0)) : crypto.getRandomValues(new Uint8Array(16));
    const key = await crypto.subtle.importKey("raw", enc.encode(pw), "PBKDF2", false, ["deriveBits"]);
    const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations: 120000, hash: "SHA-256" }, key, 256);
    const b64 = (u8) => btoa(String.fromCharCode(...u8));
    return { salt: b64(salt), hash: b64(new Uint8Array(bits)) };
  }
  const fail = (code) => { const e = new Error(code); e.code = code; return e; };

  const auth = {
    mode: CFG.FIREBASE && CFG.FIREBASE.apiKey && !DEMO_MODE ? "firebase" : "local",
    fb: null,
    async init() {
      if (this.mode !== "firebase") return;
      try {
        if (!window.firebase) {
          await loadScript("js/vendor/firebase-app-compat.js");
          await loadScript("js/vendor/firebase-auth-compat.js");
        }
        firebase.initializeApp(CFG.FIREBASE);
        this.fb = firebase.auth();
        this.fb.languageCode = "ms";
        await new Promise((res) => { const off = this.fb.onAuthStateChanged(() => { off(); res(); }); });
        const fu = this.fb.currentUser, u = getUser();
        if (!fu || (u && normEmail(fu.email) !== u.email)) localStorage.removeItem(LS.user);
      } catch (e) {
        console.error(e); this.mode = "local";
        toast("Firebase tidak dapat dimuatkan — mod luar talian digunakan.");
      }
    },
    async signIn(email, pw) {
      if (this.mode === "firebase") { await this.fb.signInWithEmailAndPassword(email, pw); return; }
      const acc = accounts()[email];
      if (!acc || !acc.pw) throw fail("auth/invalid-credential");
      const { hash } = await pbkdf2(pw, acc.pw.salt);
      if (hash !== acc.pw.hash) throw fail("auth/invalid-credential");
    },
    async signUp(email, pw) {
      if (this.mode === "firebase") {
        const cred = await this.fb.createUserWithEmailAndPassword(email, pw);
        try { await cred.user.sendEmailVerification(); } catch (e) { /* tidak menghalang pendaftaran */ }
        return;
      }
      if (accounts()[email] && accounts()[email].pw) throw fail("auth/email-already-in-use");
      const a = accounts(); a[email] = Object.assign({}, a[email] || {}, { email, pw: await pbkdf2(pw) }); store.set(LS.accounts, a);
    },
    async reset(email) {
      if (this.mode === "firebase") { await this.fb.sendPasswordResetEmail(email); return true; }
      return false;
    },
    async signOut() { if (this.mode === "firebase" && this.fb) await this.fb.signOut(); },
    async token() {
      if (this.mode !== "firebase" || !this.fb || !this.fb.currentUser) return null;
      return this.fb.currentUser.getIdToken();
    },
    firebaseEmail() { return this.fb && this.fb.currentUser ? normEmail(this.fb.currentUser.email) : null; }
  };

  function profileFields(u) {
    u = u || {};
    const opt = (list, v) => list.map((x) => `<option ${x === v ? "selected" : ""}>${esc(x)}</option>`).join("");
    return `
      <label>Nama penuh<input name="name" required maxlength="80" autocomplete="name" value="${esc(u.name)}" placeholder="cth: Ahmad bin Ali"></label>
      <label>Kos pengajian<input name="course" required maxlength="60" list="dlCourse" value="${esc(u.course)}" placeholder="Pilih atau taip"></label>
      <datalist id="dlCourse">${COURSES.map((c) => `<option value="${esc(c)}">`).join("")}</datalist>
      <label>Tahun pengajian<select name="year" required><option value="">— Pilih —</option>${opt(YEARS, u.year)}</select></label>
      <label>Universiti<input name="university" required maxlength="80" list="dlUni" value="${esc(u.university)}" placeholder="Pilih atau taip"></label>
      <datalist id="dlUni">${UNIS.map((c) => `<option value="${esc(c)}">`).join("")}</datalist>
      <label>Nombor telefon<input name="phone" required type="tel" inputmode="tel" autocomplete="tel" maxlength="20" value="${esc(u.phone)}" placeholder="cth: 0123456789"></label>`;
  }
  function readProfile(f) {
    return { name: f.name.value.trim(), course: f.course.value.trim(), year: f.year.value, university: f.university.value.trim(), phone: normPhone(f.phone.value) };
  }
  function profileError(p) {
    return !p.name ? "Sila isi nama penuh." : !p.course ? "Sila isi kos pengajian." : !p.year ? "Sila pilih tahun pengajian." : !p.university ? "Sila isi universiti." : !PHONE_RE.test(p.phone) ? "Nombor telefon tidak sah (9–15 digit)." : "";
  }

  // Pulihkan markah terbaik daripada Google Sheets selepas log masuk di peranti baharu
  function mergeRemoteResults(list) {
    (list || []).forEach((r) => {
      const m = findMod(r.module); if (!m) return;
      const p = modProg(r.module), sc = Number(r.score) || 0, tot = Number(r.total) || 10;
      p.best = Math.max(p.best || 0, sc);
      p.passed = p.passed || (sc / tot) * 100 >= (CFG.PASS_PERCENT || 70);
      p.attempts = Math.max(p.attempts || 0, Number(r.attempt) || 1);
      saveModProg(r.module, p);
    });
  }

  const pwField = (name, label, auto) => `<label>${label}<div class="pw"><input name="${name}" type="password" required minlength="${MIN_PW}" autocomplete="${auto}" maxlength="128"><button type="button" class="pw-eye" aria-label="Tunjuk kata laluan">👁</button></div></label>`;
  function wirePw(root) {
    root.querySelectorAll(".pw-eye").forEach((b) => (b.onclick = () => { const i = b.previousElementSibling; i.type = i.type === "password" ? "text" : "password"; }));
  }

  function ensureUser(cb) {
    if (getUser()) return cb && cb();
    if (document.querySelector(".modal.auth")) return;
    const node = h(`<div class="modal-backdrop"><div class="modal auth"></div></div>`);
    const box = node.querySelector(".auth");
    document.body.appendChild(node);
    const icon = document.querySelector("link[rel=icon]").href;
    const brand = `<div class="modal-brand"><img src="${icon}" alt="" width="52" height="52"></div><h2>e-Module Smart Circle 1</h2>`;
    const modeNote = auth.mode === "local" ? `<p class="note">${DEMO_MODE ? "Mod demo" : "Mod luar talian"}: akaun hanya disimpan dalam pelayar ini.</p>` : "";

    function busy(f, on, label) { const b = f.querySelector("button[type=submit]"); b.disabled = on; if (label) b.textContent = label; }
    function setErr(f, msg, ok) { const e = f.querySelector(".form-err"); e.textContent = msg || ""; e.classList.toggle("ok", !!ok); }

    function done(u, isNew) {
      u = Object.assign({}, u); delete u.pw;
      u.lastLogin = new Date().toISOString();
      store.set(LS.user, u); saveAccount(u);
      enqueue(Object.assign({ action: isNew ? "register" : "login" }, u));
      node.remove();
      toast((isNew ? "Pendaftaran berjaya. Selamat datang, " : "Selamat kembali, ") + u.name.split(" ")[0] + "!");
      cb && cb();
    }

    // Selepas kata laluan disahkan: dapatkan profil
    async function afterSignIn(email) {
      const local = accounts()[email];
      if (api.enabled() && navigator.onLine) {
        try {
          const j = await api.get({ action: "login", email });
          if (j.found) {
            store.set(LS.user, Object.assign({}, local || {}, j.user, { uid: email, email }));
            mergeRemoteResults(j.results);
            return done(Object.assign({}, local || {}, j.user, { uid: email, email }), false);
          }
        } catch (e) { console.warn(e); }
      }
      if (local && local.name) { const u = Object.assign({}, local); delete u.pw; return done(u, false); }
      stepProfile(email);
    }

    function stepLogin(prefill, msg, ok) {
      box.innerHTML = `
        <form id="loginForm" novalidate>
          ${brand}
          <p class="muted">Log masuk untuk menyambung pembelajaran anda.</p>
          ${modeNote}
          <label>Emel<input name="email" type="email" inputmode="email" autocomplete="email" required maxlength="120" value="${esc(prefill || "")}" placeholder="nama@contoh.com"></label>
          ${pwField("pw", "Kata laluan", "current-password")}
          <div class="form-err" role="alert"></div>
          <button class="btn btn-primary btn-block" type="submit">Log Masuk</button>
          <div class="auth-links"><button type="button" class="linkbtn" data-go="forgot">Lupa kata laluan?</button><span>Belum ada akaun? <button type="button" class="linkbtn" data-go="register">Daftar</button></span></div>
        </form>`;
      const f = box.querySelector("form"); wirePw(f); setErr(f, msg, ok);
      (prefill ? f.pw : f.email).focus();
      f.querySelector("[data-go=forgot]").onclick = () => stepForgot(f.email.value);
      f.querySelector("[data-go=register]").onclick = () => stepRegister(f.email.value);
      f.onsubmit = async (e) => {
        e.preventDefault();
        const email = normEmail(f.email.value), pw = f.pw.value;
        if (!EMAIL_RE.test(email)) return setErr(f, "Sila masukkan emel yang sah.");
        if (!pw) return setErr(f, "Sila masukkan kata laluan.");
        busy(f, true, "Menyemak…");
        try { await auth.signIn(email, pw); await afterSignIn(email); }
        catch (err) { busy(f, false, "Log Masuk"); setErr(f, bmError(err)); }
      };
    }

    function stepRegister(prefill) {
      box.innerHTML = `
        <form id="regForm" novalidate>
          <div class="modal-icon">📝</div>
          <h2>Daftar akaun baharu</h2>
          ${modeNote}
          <label>Emel<input name="email" type="email" inputmode="email" autocomplete="email" required maxlength="120" value="${esc(prefill || "")}" placeholder="nama@contoh.com"></label>
          ${pwField("pw", `Kata laluan <span class="muted">(min. ${MIN_PW} aksara)</span>`, "new-password")}
          ${pwField("pw2", "Sahkan kata laluan", "new-password")}
          ${profileFields()}
          <div class="form-err" role="alert"></div>
          <button class="btn btn-primary btn-block" type="submit">Daftar & Mula Belajar</button>
          <div class="auth-links"><span>Sudah ada akaun? <button type="button" class="linkbtn" data-go="login">Log masuk</button></span></div>
        </form>`;
      const f = box.querySelector("form"); wirePw(f);
      (prefill ? f.pw : f.email).focus();
      f.querySelector("[data-go=login]").onclick = () => stepLogin(f.email.value);
      f.onsubmit = async (e) => {
        e.preventDefault();
        const email = normEmail(f.email.value), pw = f.pw.value, p = readProfile(f);
        const err = !EMAIL_RE.test(email) ? "Sila masukkan emel yang sah." : pw.length < MIN_PW ? `Kata laluan mesti sekurang-kurangnya ${MIN_PW} aksara.` : pw !== f.pw2.value ? "Pengesahan kata laluan tidak sepadan." : profileError(p);
        if (err) return setErr(f, err);
        busy(f, true, "Mendaftar…");
        try {
          await auth.signUp(email, pw);
          done(Object.assign({ uid: email, email, joined: new Date().toISOString() }, p), true);
          if (auth.mode === "firebase") setTimeout(() => toast("Emel pengesahan telah dihantar ke " + email), 2800);
        } catch (er) { busy(f, false, "Daftar & Mula Belajar"); setErr(f, bmError(er)); }
      };
    }

    function stepForgot(prefill) {
      box.innerHTML = `
        <form id="forgotForm" novalidate>
          <div class="modal-icon">🔑</div>
          <h2>Lupa kata laluan</h2>
          <p class="muted">Masukkan emel anda. Pautan untuk menetapkan semula kata laluan akan dihantar.</p>
          <label>Emel<input name="email" type="email" inputmode="email" autocomplete="email" required maxlength="120" value="${esc(prefill || "")}"></label>
          <div class="form-err" role="alert"></div>
          <button class="btn btn-primary btn-block" type="submit">Hantar pautan</button>
          <div class="auth-links"><button type="button" class="linkbtn" data-go="login">← Kembali ke log masuk</button></div>
        </form>`;
      const f = box.querySelector("form"); f.email.focus();
      f.querySelector("[data-go=login]").onclick = () => stepLogin(f.email.value);
      f.onsubmit = async (e) => {
        e.preventDefault();
        const email = normEmail(f.email.value);
        if (!EMAIL_RE.test(email)) return setErr(f, "Sila masukkan emel yang sah.");
        busy(f, true, "Menghantar…");
        try {
          const sent = await auth.reset(email);
          if (!sent) { busy(f, false, "Hantar pautan"); return setErr(f, "Tetapan semula kata laluan melalui emel hanya tersedia apabila Firebase disambungkan."); }
          stepLogin(email, "Jika emel ini berdaftar, pautan tetapan semula telah dihantar. Semak peti masuk (dan folder spam).", true);
        } catch (er) { busy(f, false, "Hantar pautan"); setErr(f, bmError(er)); }
      };
    }

    function stepProfile(email) {
      box.innerHTML = `
        <form id="profForm" novalidate>
          <div class="modal-icon">👤</div>
          <h2>Lengkapkan profil</h2>
          <p class="muted">Log masuk sebagai <b>${esc(email)}</b>. Sila lengkapkan maklumat berikut.</p>
          ${profileFields(accounts()[email])}
          <div class="form-err" role="alert"></div>
          <button class="btn btn-primary btn-block" type="submit">Simpan & Teruskan</button>
        </form>`;
      const f = box.querySelector("form"); f.name.focus();
      f.onsubmit = (e) => {
        e.preventDefault();
        const p = readProfile(f), err = profileError(p);
        if (err) return setErr(f, err);
        done(Object.assign({ uid: email, email, joined: new Date().toISOString() }, p), true);
      };
    }

    // Sudah log masuk Firebase (sesi tersimpan) tetapi profil belum dimuatkan
    const fe = auth.firebaseEmail();
    if (fe) { box.innerHTML = `<p class="muted">Memuatkan profil…</p>`; afterSignIn(fe); }
    else stepLogin();
  }
  async function logout() {
    try { await auth.signOut(); } catch (e) { /* abaikan */ }
    localStorage.removeItem(LS.user);
    go("#/");
    ensureUser(() => go("#/"));
  }

  /* ---------------- Paparan: Utama ---------------- */
  function totals() {
    let sec = 0, seen = 0, passed = 0;
    MODS.forEach((m) => { const p = modProg(m.id); sec += m.sections.length; seen += Math.min(p.seen.length, m.sections.length); if (p.passed) passed++; });
    return { sec, seen, passed, pct: sec ? Math.round((seen / sec) * 100) : 0 };
  }
  function viewHome() {
    const u = getUser() || { name: "" };
    const t = totals();
    const allPassed = t.passed === MODS.length;
    $app.innerHTML = "";
    $app.appendChild(h(`
      <section class="hero">
        <h1>Assalamu'alaikum${u.name ? ", " + esc(u.name.split(" ")[0]) : ""} 👋</h1>
        <p>e-Module Smart Circle 1 — fahami, hayati, amalkan. Setiap tajuk disertakan <b>Info Perubatan</b> 🩺 untuk pelajar perubatan.</p>
        <div class="stats">
          <div class="stat"><b>${t.pct}%</b><span>Kemajuan bacaan</span></div>
          <div class="stat"><b>${t.passed}/${MODS.length}</b><span>Kuiz lulus</span></div>
          <div class="stat"><b>${MODS.length * 10}</b><span>Soalan kuiz</span></div>
        </div>
        <div class="progressbar"><i style="width:${t.pct}%"></i></div>
      </section>`));
    if (allPassed) {
      $app.appendChild(h(`<div class="panel" style="margin-top:14px;text-align:center">🎉 <b>Tahniah!</b> Anda telah lulus semua kuiz Fasa 1. <a class="btn btn-sm btn-primary" href="#/sijil">Lihat sijil</a></div>`));
    }
    $app.appendChild(h(`<h2 class="section-title">Modul Pembelajaran</h2>`));
    const grid = h(`<div class="mod-grid"></div>`);
    MODS.forEach((m) => {
      const p = modProg(m.id);
      const pct = Math.round((Math.min(p.seen.length, m.sections.length) / m.sections.length) * 100);
      grid.appendChild(h(`
        <a class="mod-card" href="#/m/${m.id}/0" style="--c:${m.color}">
          <div class="top"><div class="ico">${m.icon}</div><div><div class="no">MODUL ${esc(m.no)}</div><h3>${esc(m.title)}</h3></div></div>
          <div class="sub">${esc(m.subtitle)}</div>
          <div class="mini-bar"><i style="width:${pct}%"></i></div>
          <div class="badges">
            <span class="badge">${m.sections.length} seksyen</span>
            <span class="badge med">🩺 Info Perubatan</span>
            ${p.best != null ? `<span class="badge ${p.passed ? "ok" : ""}">Kuiz: ${p.best}/10${p.passed ? " ✓" : ""}</span>` : `<span class="badge">Kuiz 10 soalan</span>`}
          </div>
        </a>`));
    });
    $app.appendChild(grid);
  }

  /* ---------------- Paparan: Modul ---------------- */
  function viewModule(id, idx) {
    const m = findMod(id);
    if (!m) return go("#/");
    idx = Math.max(0, Math.min(m.sections.length - 1, parseInt(idx, 10) || 0));
    document.documentElement.style.setProperty("--mod", m.color);
    const p = modProg(id);
    const isNew = !p.seen.includes(idx);
    if (isNew) { p.seen.push(idx); saveModProg(id, p); }
    const sec = m.sections[idx];
    $app.innerHTML = "";
    $app.appendChild(h(`
      <div class="mod-head">
        <div class="ico">${m.icon}</div>
        <div><div class="no">MODUL ${esc(m.no)} · SEKSYEN ${idx + 1}/${m.sections.length}</div><h1>${esc(m.title)}</h1></div>
      </div>`));
    const stepper = h(`<div class="stepper" role="tablist" aria-label="Seksyen"></div>`);
    m.sections.forEach((s, i) => {
      const b = h(`<button title="${esc(s.title)}" aria-label="Seksyen ${i + 1}: ${esc(s.title)}"></button>`);
      if (p.seen.includes(i)) b.classList.add("done");
      if (i === idx) b.classList.add("cur");
      if (s.med) b.classList.add("medstep");
      b.onclick = () => go(`#/m/${id}/${i}`);
      stepper.appendChild(b);
    });
    $app.appendChild(stepper);
    if (idx === 0) {
      $app.appendChild(h(`<div class="objectives"><h4>🎯 Objektif</h4><ol>${m.objectives.map((o) => `<li>${esc(o)}</li>`).join("")}</ol></div>`));
    }
    const card = h(`<article class="sec ${sec.med ? "medsec" : ""}"><h2>${esc(sec.title)}</h2></article>`);
    sec.blocks.forEach((b, bi) => { const el = renderBlock(b, `${id}-${idx}-${bi}`); if (el) card.appendChild(el); });
    $app.appendChild(card);
    const last = idx === m.sections.length - 1;
    const nav = h(`<div class="navrow">
        <button class="btn" ${idx === 0 ? "disabled" : ""} data-act="prev">← Sebelum</button>
        ${last ? `<a class="btn btn-primary" href="#/kuiz/${id}">📝 Mula Kuiz (10 soalan)</a>` : `<button class="btn btn-primary" data-act="next">Seterusnya →</button>`}
      </div>`);
    nav.addEventListener("click", (e) => {
      const a = e.target.closest("[data-act]"); if (!a) return;
      go(`#/m/${id}/${idx + (a.dataset.act === "next" ? 1 : -1)}`);
    });
    $app.appendChild(nav);
    if (!last) $app.appendChild(h(`<p class="muted" style="text-align:center;font-size:13px;margin-top:10px"><a href="#/kuiz/${id}">Langkau terus ke kuiz</a></p>`));
    if (isNew && api.enabled()) enqueue({ action: "progress", uid: (getUser() || {}).uid, module: id, section: idx, seen: p.seen.length, total: m.sections.length });
  }

  /* ---------------- Pemapar blok interaktif ---------------- */
  function renderBlock(b, key) {
    switch (b.type) {
      case "p": return h(`<p>${b.html}</p>`);
      case "tip": return h(`<div class="b-tip">💡 ${b.html}</div>`);
      case "hadith": return h(`<div class="b-hadith"><div class="label">Hadis</div><blockquote>“${b.text}”</blockquote><cite>${esc(b.src)}</cite></div>`);
      case "ayat": return h(`<div class="b-ayat"><div class="label">Firman Allah SWT</div><blockquote>“${b.text}”</blockquote><cite>${esc(b.src)}</cite></div>`);
      case "story": return h(`<div class="b-story"><h4>📖 ${esc(b.title)}</h4><div>${b.html}</div></div>`);
      case "med": return h(`<div class="b-med"><h4>🩺 ${esc(b.title)}</h4><div>${b.html}</div></div>`);
      case "list": return h(`<${b.ordered ? "ol" : "ul"} class="b-list">${b.items.map((i) => `<li>${i}</li>`).join("")}</${b.ordered ? "ol" : "ul"}>`);
      case "grid": return h(`<div class="tgrid">${b.items.map((i, n) => `<div><b>${n + 1}</b> ${esc(i)}</div>`).join("")}</div>`);
      case "table": return h(`<div style="overflow-x:auto"><table class="tbl"><thead><tr>${b.head.map((x) => `<th>${esc(x)}</th>`).join("")}</tr></thead><tbody>${b.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`);
      case "flip": return renderFlip(b);
      case "acc": return h(`<div class="acc">${b.items.map((i) => `<details><summary>${esc(i.t)}</summary><div class="body">${i.b}</div></details>`).join("")}</div>`);
      case "tabs": return renderTabs(b);
      case "check": return renderCheck(b);
      case "sort": return renderSort(b);
      case "hub": return renderHub(b);
      case "timeline": return renderTimeline(b);
      case "split": return renderSplit(b);
      case "checklist": return renderChecklist(b);
      case "reflect": return renderReflect(b);
      case "tree": return renderTree();
      case "pillars": return renderPillars();
      default: return null;
    }
  }
  function renderFlip(b) {
    const wrap = h(`<div class="flips"></div>`);
    b.items.forEach((it) => {
      const c = h(`<button class="flip" aria-pressed="false"><div class="inner"><div class="face front">${it.f}<small>Ketik untuk lihat ↻</small></div><div class="face back"><div>${it.b}</div></div></div></button>`);
      c.onclick = () => { c.classList.toggle("on"); c.setAttribute("aria-pressed", c.classList.contains("on")); };
      wrap.appendChild(c);
    });
    return wrap;
  }
  function renderTabs(b) {
    const w = h(`<div class="tabs"><div class="tablist" role="tablist"></div><div class="panel" role="tabpanel"></div></div>`);
    const list = w.querySelector(".tablist"), panel = w.querySelector(".panel");
    b.items.forEach((it, i) => {
      const btn = h(`<button role="tab" aria-selected="${i === 0}">${esc(it.t)}</button>`);
      btn.onclick = () => { list.querySelectorAll("button").forEach((x) => x.setAttribute("aria-selected", "false")); btn.setAttribute("aria-selected", "true"); panel.innerHTML = it.b; };
      list.appendChild(btn);
    });
    panel.innerHTML = b.items[0].b;
    return w;
  }
  function renderCheck(b) {
    const w = h(`<div class="b-check ${b.case ? "case" : ""}"><div class="qlabel">${b.case ? "🩺 Kes klinikal" : "✋ Semak faham"}</div><div class="q">${esc(b.q)}</div><div class="opts"></div></div>`);
    const opts = w.querySelector(".opts");
    b.o.forEach((o, i) => {
      const btn = h(`<button class="opt"><span class="k">${letters[i]}</span><span>${esc(o)}</span></button>`);
      btn.onclick = () => {
        opts.querySelectorAll(".opt").forEach((x, j) => { x.disabled = true; if (j === b.a) x.classList.add("ok"); });
        if (i !== b.a) btn.classList.add("bad");
        w.appendChild(h(`<div class="explain ${i === b.a ? "ok" : "bad"}">${i === b.a ? "✅ Tepat! " : "❌ Belum tepat. "}${esc(b.e)}</div>`));
      };
      opts.appendChild(btn);
    });
    return w;
  }
  function renderSort(b) {
    const w = h(`<div class="b-sort"><div class="prompt">🧩 ${esc(b.prompt)}</div><div class="items"></div><div class="sort-score"></div></div>`);
    const items = w.querySelector(".items"), score = w.querySelector(".sort-score");
    let done = 0, correctFirst = 0;
    const order = shuffle(b.items);
    order.forEach((it) => {
      const row = h(`<div class="sort-item"><div class="t">${esc(it.t)}</div><div class="chips"></div></div>`);
      const chips = row.querySelector(".chips");
      let tries = 0;
      b.buckets.forEach((bk, bi) => {
        const c = h(`<button class="chip">${esc(bk)}</button>`);
        c.onclick = () => {
          tries++;
          if (bi === it.b) {
            c.classList.add("ok"); row.classList.add("done-ok");
            chips.querySelectorAll(".chip").forEach((x) => (x.disabled = true));
            done++; if (tries === 1) correctFirst++;
            if (done === order.length) score.innerHTML = `🎉 Selesai! ${correctFirst}/${order.length} betul pada cubaan pertama. <button class="btn btn-sm" style="margin-left:6px">↻ Ulang</button>`;
            const r = score.querySelector("button"); if (r) r.onclick = () => w.replaceWith(renderSort(b));
          } else { c.classList.add("bad"); c.disabled = true; }
        };
        chips.appendChild(c);
      });
      items.appendChild(row);
    });
    return w;
  }
  function renderHub(b) {
    const w = h(`<div class="hub"><div class="center">${esc(b.center)}</div><div class="spokes"></div><div class="detail muted">Ketik mana-mana kotak di atas.</div></div>`);
    const sp = w.querySelector(".spokes"), d = w.querySelector(".detail");
    b.items.forEach((it) => {
      const s = h(`<button class="spoke">${esc(it.t)}</button>`);
      s.onclick = () => { sp.querySelectorAll(".spoke").forEach((x) => x.classList.remove("on")); s.classList.add("on"); d.classList.remove("muted"); d.innerHTML = `<b>${esc(it.t)}:</b> ${it.b}`; };
      sp.appendChild(s);
    });
    return w;
  }
  function renderTimeline(b) {
    const w = h(`<div class="tl"></div>`);
    b.items.forEach((it, i) => {
      const r = h(`<div class="tl-item"><button>${i + 1}. ${esc(it.t)}</button></div>`);
      r.querySelector("button").onclick = () => {
        const d = r.querySelector(".d");
        if (d) { d.remove(); r.classList.remove("on"); } else { r.appendChild(h(`<div class="d">${it.b}</div>`)); r.classList.add("on"); }
      };
      w.appendChild(r);
    });
    return w;
  }
  function renderSplit(b) {
    const w = h(`<div class="split"></div>`);
    [b.left, b.right].forEach((s) => {
      const el = h(`<div class="side" role="button" tabindex="0"><div class="big">${s.t}</div><div class="s">${esc(s.s)}</div><div class="d" hidden>${s.b}</div></div>`);
      const tog = () => { el.classList.toggle("on"); el.querySelector(".d").hidden = !el.classList.contains("on"); };
      el.onclick = tog; el.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tog(); } };
      w.appendChild(el);
    });
    return w;
  }
  function renderChecklist(b) {
    const saved = notes()[b.key] || [];
    const w = h(`<div class="cl"></div>`);
    const count = h(`<div class="count"></div>`);
    const upd = () => { const n = w.querySelectorAll("input:checked").length; count.textContent = `${n}/${b.items.length} ditandakan`; };
    b.items.forEach((it, i) => {
      const l = h(`<label><input type="checkbox" ${saved.includes(i) ? "checked" : ""}><span>${esc(it)}</span></label>`);
      l.querySelector("input").onchange = () => {
        const sel = [...w.querySelectorAll("input")].map((x, j) => (x.checked ? j : -1)).filter((x) => x >= 0);
        setNote(b.key, sel); upd();
      };
      w.appendChild(l);
    });
    w.appendChild(count); upd();
    return w;
  }
  function renderReflect(b) {
    const w = h(`<div class="reflect"><label>📝 Muhasabah: ${esc(b.prompt)}</label><textarea placeholder="Tulis di sini… (disimpan dalam peranti anda sahaja)"></textarea><div class="saved"></div></div>`);
    const ta = w.querySelector("textarea"), s = w.querySelector(".saved");
    ta.value = notes()[b.key] || "";
    let t; ta.oninput = () => { clearTimeout(t); t = setTimeout(() => { setNote(b.key, ta.value); s.textContent = "✓ Disimpan"; }, 400); };
    return w;
  }
  function renderTree() {
    const info = {
      daun: "<b>Daun & buah — Akhlak dan amal soleh.</b> Hasil yang dilihat dan dinikmati orang lain. Buah yang manis lahir daripada pokok yang sihat.",
      batang: "<b>Batang — Ibadah dan syariat.</b> Menegakkan pokok dan menyalurkan kekuatan dari akar ke dahan.",
      akar: "<b>Akar — Aqidah.</b> Tersembunyi tetapi paling penting. Jika akar lemah, ribut kecil pun boleh menumbangkan pokok. Aqidah yang kukuh menjadikan iman tidak goyah walau diuji."
    };
    const w = h(`<div class="visual">
      <svg viewBox="0 0 200 240" role="img" aria-label="Pokok iman">
        <g class="hot" data-k="daun"><circle cx="100" cy="70" r="55" fill="#22c55e"/><circle cx="60" cy="90" r="32" fill="#16a34a"/><circle cx="140" cy="90" r="32" fill="#16a34a"/><circle cx="80" cy="60" r="6" fill="#ef4444"/><circle cx="125" cy="75" r="6" fill="#ef4444"/><circle cx="100" cy="100" r="6" fill="#ef4444"/></g>
        <g class="hot" data-k="batang"><rect x="90" y="110" width="20" height="70" rx="6" fill="#92400e"/></g>
        <line x1="10" y1="180" x2="190" y2="180" stroke="#a16207" stroke-width="3"/>
        <g class="hot" data-k="akar" stroke="#78350f" stroke-width="6" stroke-linecap="round" fill="none"><path d="M100 180 L100 225"/><path d="M100 185 Q70 200 45 225"/><path d="M100 185 Q130 200 155 225"/><path d="M100 195 Q80 215 70 235"/><path d="M100 195 Q120 215 130 235"/></g>
      </svg>
      <div class="info">👆 Ketik <b>daun</b>, <b>batang</b> atau <b>akar</b> pokok.</div>
    </div>`);
    const box = w.querySelector(".info");
    w.querySelectorAll(".hot").forEach((g) => (g.onclick = () => (box.innerHTML = info[g.dataset.k])));
    return w;
  }
  function renderPillars() {
    const P = [
      ["Syahadah", "Syarat diterima semua amalan lain — asas binaan."],
      ["Solat", "Penghubung hamba dengan Tuhan; amalan pertama dihisab."],
      ["Zakat", "Menyuburkan dan memberkati harta, menyucikan diri."],
      ["Haji", "Wajib disegerakan bagi yang mampu; haji mabrur sebaik-baik jihad."],
      ["Puasa", "Mengekang syahwat, menghindar maksiat, meninggikan darjat."]
    ];
    const w = h(`<div class="visual">
      <svg viewBox="0 0 220 200" role="img" aria-label="Binaan Islam lima tiang">
        <polygon points="110,10 210,60 10,60" fill="#be185d"/>
        <text x="110" y="50" text-anchor="middle" fill="#fff" font-weight="800" font-size="16">ISLAM</text>
        ${P.map((p, i) => `<g class="hot" data-i="${i}"><rect x="${22 + i * 38}" y="66" width="24" height="104" rx="4" fill="${i === 0 ? "#d4a017" : "#f9a8d4"}" stroke="#9d174d"/><text x="${34 + i * 38}" y="${118}" font-size="9" text-anchor="middle" transform="rotate(-90 ${34 + i * 38} 118)" fill="#4a044e" font-weight="700">${p[0]}</text></g>`).join("")}
        <rect x="8" y="170" width="204" height="16" rx="3" fill="#9d174d"/>
      </svg>
      <div class="info">👆 Ketik setiap tiang untuk melihat matlamatnya.</div>
    </div>`);
    const box = w.querySelector(".info");
    w.querySelectorAll(".hot").forEach((g) => (g.onclick = () => { const p = P[g.dataset.i]; box.innerHTML = `<b>${p[0]}:</b> ${p[1]}`; }));
    return w;
  }

  /* ---------------- Kuiz ---------------- */
  function viewQuiz(id) {
    const m = findMod(id);
    if (!m) return go("#/");
    document.documentElement.style.setProperty("--mod", m.color);
    const qs = shuffle(m.quiz).map((q) => {
      const idx = shuffle(q.o.map((_, i) => i));
      return { q: q.q, o: idx.map((i) => q.o[i]), a: idx.indexOf(q.a), e: q.e };
    });
    const st = { i: 0, score: 0, answers: [], start: Date.now() };
    const wrap = h(`<div></div>`);
    $app.innerHTML = "";
    $app.appendChild(h(`<div class="mod-head"><div class="ico">${m.icon}</div><div><div class="no">KUIZ · MODUL ${esc(m.no)}</div><h1>${esc(m.title)}</h1></div></div>`));
    $app.appendChild(wrap);

    function renderQ() {
      const q = qs[st.i];
      const pct = Math.round((st.i / qs.length) * 100);
      wrap.innerHTML = "";
      const card = h(`<div class="quiz-wrap">
        <div class="quiz-top"><span>Soalan ${st.i + 1} / ${qs.length}</span><span>Markah: <b>${st.score}</b></span></div>
        <div class="mini-bar" style="--c:var(--mod)"><i style="width:${pct}%"></i></div>
        <div class="quiz-q">${esc(q.q)}</div>
        <div class="opts"></div>
        <div class="after"></div>
      </div>`);
      const opts = card.querySelector(".opts"), after = card.querySelector(".after");
      q.o.forEach((o, i) => {
        const b = h(`<button class="opt"><span class="k">${letters[i]}</span><span>${esc(o)}</span></button>`);
        b.onclick = () => {
          const ok = i === q.a;
          if (ok) st.score++;
          st.answers.push({ q: q.q, chosen: q.o[i], correct: q.o[q.a], ok, e: q.e });
          opts.querySelectorAll(".opt").forEach((x, j) => { x.disabled = true; if (j === q.a) x.classList.add("ok"); });
          if (!ok) b.classList.add("bad");
          after.appendChild(h(`<div class="explain ${ok ? "ok" : "bad"}">${ok ? "✅ Betul! " : "❌ Jawapan tepat: <b>" + esc(q.o[q.a]) + "</b>. "}${esc(q.e)}</div>`));
          const nx = h(`<div class="navrow" style="justify-content:flex-end"><button class="btn btn-primary">${st.i === qs.length - 1 ? "Lihat keputusan 🏁" : "Soalan seterusnya →"}</button></div>`);
          nx.querySelector("button").onclick = () => { st.i++; st.i < qs.length ? renderQ() : finish(); };
          after.appendChild(nx);
          nx.querySelector("button").focus();
        };
        opts.appendChild(b);
      });
      wrap.appendChild(card);
    }

    function finish() {
      const total = qs.length, pct = Math.round((st.score / total) * 100);
      const passed = pct >= (CFG.PASS_PERCENT || 70);
      const dur = Math.round((Date.now() - st.start) / 1000);
      const p = modProg(id);
      p.attempts = (p.attempts || 0) + 1;
      p.best = Math.max(p.best || 0, st.score);
      p.passed = p.passed || passed;
      p.last = { score: st.score, at: new Date().toISOString() };
      saveModProg(id, p);
      const u = getUser() || {};
      enqueue({ action: "result", uid: u.email, email: u.email, name: u.name, university: u.university, course: u.course, year: u.year, module: id, moduleTitle: m.title, score: st.score, total, percent: pct, passed, durationSec: dur, attempt: p.attempts,
        wrong: st.answers.filter((a) => !a.ok).map((a) => a.q.slice(0, 80)).join(" | ") });
      const R = 64, C = 2 * Math.PI * R;
      const msg = pct === 100 ? "MasyaAllah, sempurna! 🌟" : passed ? "Tahniah, anda lulus! 🎉" : "Hampir! Ulang kaji dan cuba lagi 💪";
      wrap.innerHTML = "";
      const res = h(`<div class="quiz-wrap result-card">
        <svg class="score-ring" viewBox="0 0 150 150"><circle cx="75" cy="75" r="${R}" fill="none" stroke="#eef0ec" stroke-width="12"/>
          <circle cx="75" cy="75" r="${R}" fill="none" stroke="${passed ? "var(--ok)" : "var(--bad)"}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C}" transform="rotate(-90 75 75)" style="transition:stroke-dashoffset 1s"/>
          <text x="75" y="82" text-anchor="middle" font-size="30" font-weight="800" fill="#1c2321">${st.score}/${total}</text></svg>
        <h2>${msg}</h2>
        <p class="muted">Skor ${pct}% · Markah lulus ${CFG.PASS_PERCENT || 70}% · Masa ${Math.floor(dur / 60)}m ${dur % 60}s<br>${api.enabled() ? "Keputusan dihantar ke rekod usrah." : "Keputusan disimpan dalam peranti."}</p>
        <div class="navrow" style="justify-content:center;flex-wrap:wrap">
          <a class="btn" href="#/m/${id}/0">📖 Ulang kaji modul</a>
          <button class="btn" data-act="retry">↻ Cuba lagi</button>
          <a class="btn btn-primary" href="#/">Senarai modul</a>
        </div>
        <div class="review"><h3>Semakan jawapan</h3>${st.answers.map((a, i) => `<div class="ri ${a.ok ? "ok" : "bad"}"><b>${i + 1}. ${esc(a.q)}</b><br>${a.ok ? "✅" : "❌ Jawapan anda: " + esc(a.chosen) + "<br>✅"} ${esc(a.correct)}<div class="muted">${esc(a.e)}</div></div>`).join("")}</div>
      </div>`);
      res.querySelector("[data-act=retry]").onclick = () => viewQuiz(id);
      wrap.appendChild(res);
      requestAnimationFrame(() => setTimeout(() => { res.querySelectorAll("circle")[1].style.strokeDashoffset = C * (1 - st.score / total); }, 50));
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    renderQ();
  }

  /* ---------------- Papan Markah ---------------- */
  async function viewBoard() {
    const u = getUser() || {};
    $app.innerHTML = "";
    const panel = h(`<div class="panel"><h2 style="margin-top:0">🏆 Papan Markah</h2>
      <label>Tapis universiti<select id="grpSel"><option value="">Semua universiti</option>${u.university ? `<option value="${esc(u.university)}" selected>${esc(u.university)}</option>` : ""}</select></label>
      <div id="lbBody" style="margin-top:12px" class="muted">Memuatkan…</div></div>`);
    $app.appendChild(panel);
    const body = panel.querySelector("#lbBody"), sel = panel.querySelector("#grpSel");
    async function load() {
      if (!api.enabled()) { body.innerHTML = "Papan markah memerlukan sambungan ke Google Sheets. Minta fasilitator menetapkan <code>API_URL</code> dalam <code>js/config.js</code>."; return; }
      body.textContent = "Memuatkan…";
      try {
        const j = await api.get({ action: "leaderboard", university: sel.value });
        if (!j.data.length) { body.textContent = "Belum ada keputusan."; return; }
        body.innerHTML = `<table class="lb"><thead><tr><th>#</th><th>Nama</th><th>Universiti</th><th>Modul lulus</th><th>Jumlah markah</th></tr></thead><tbody>${j.data.map((r, i) => `<tr class="${r.uid === u.email ? "me" : ""}"><td class="rank">${["🥇", "🥈", "🥉"][i] || i + 1}</td><td>${esc(r.name)}</td><td>${esc(r.university)}</td><td>${r.passed}/${MODS.length}</td><td><b>${r.total}</b></td></tr>`).join("")}</tbody></table>`;
        (j.universities || []).forEach((g) => { if (![...sel.options].some((o) => o.value === g)) sel.appendChild(h(`<option value="${esc(g)}">${esc(g)}</option>`)); });
      } catch (e) { body.textContent = "Tidak dapat memuatkan papan markah (" + e.message + "). Cuba lagi apabila dalam talian."; }
    }
    sel.onchange = load; load();
  }

  /* ---------------- Profil ---------------- */
  function viewProfile() {
    const u = getUser() || {};
    const q = store.get(LS.queue, []);
    $app.innerHTML = "";
    const rows = MODS.map((m) => { const p = modProg(m.id); return `<tr><td>${m.icon} ${esc(m.no)}. ${esc(m.title)}</td><td>${Math.min(p.seen.length, m.sections.length)}/${m.sections.length}</td><td>${p.best != null ? p.best + "/10" : "—"}</td><td>${p.passed ? "✅" : "—"}</td></tr>`; }).join("");
    const el = h(`<div>
      <div class="panel"><h2 style="margin-top:0">👤 Profil</h2>
        <form id="pf">
          <label>Emel<input value="${esc(u.email)}" disabled></label>
          ${profileFields(u)}
          <div class="form-err" role="alert"></div>
          <div class="navrow"><button class="btn btn-primary" type="submit">Simpan</button><button class="btn" type="button" data-act="logout">Log keluar</button></div>
        </form>
      </div>
      <div class="panel"><h3 style="margin-top:0">📊 Kemajuan saya</h3><div style="overflow-x:auto"><table class="lb"><thead><tr><th>Modul</th><th>Seksyen</th><th>Kuiz terbaik</th><th>Lulus</th></tr></thead><tbody>${rows}</tbody></table></div>
        <p class="muted" style="font-size:13px">${api.enabled() ? (q.length ? `⏳ ${q.length} rekod menunggu untuk dihantar.` : "✓ Semua rekod telah diselaraskan.") : "Mod luar talian: data disimpan dalam peranti ini sahaja."}</p>
        ${totals().passed === MODS.length ? `<a class="btn btn-primary" href="#/sijil">🎓 Sijil penyertaan</a>` : ""}
      </div>
      <div class="panel"><h3 style="margin-top:0">⚙️ Lain-lain</h3>
        <button class="btn" data-act="sync">↻ Selaraskan sekarang</button>
        <button class="btn" data-act="reset" style="color:var(--bad)">Padam data saya dalam peranti ini</button>
        <p class="muted" style="font-size:12px">Versi ${esc(CFG.APP_VERSION || "")}</p>
      </div></div>`);
    el.querySelector("#pf").onsubmit = (e) => {
      e.preventDefault(); const f = e.target;
      const pr = readProfile(f);
      if (!pr.name || !pr.course || !pr.year || !pr.university || !PHONE_RE.test(pr.phone)) { f.querySelector(".form-err").textContent = "Sila lengkapkan semua maklumat dengan betul."; return; }
      f.querySelector(".form-err").textContent = "";
      const nu = Object.assign({}, u, pr);
      store.set(LS.user, nu); saveAccount(nu); enqueue(Object.assign({ action: "register" }, nu)); toast("Profil disimpan");
    };
    el.querySelector("[data-act=logout]").onclick = logout;
    el.querySelector("[data-act=sync]").onclick = async () => { await flushQueue(); toast(store.get(LS.queue, []).length ? "Sebahagian rekod belum dihantar" : "Selesai diselaraskan"); viewProfile(); };
    el.querySelector("[data-act=reset]").onclick = () => {
      const btn = el.querySelector("[data-act=reset]");
      if (btn.dataset.arm !== "1") { btn.dataset.arm = "1"; btn.textContent = "Ketik sekali lagi untuk sahkan padam"; return; }
      [LS.prog, LS.notes, LS.user].forEach((k) => localStorage.removeItem(k));
      const a = accounts(); delete a[u.email]; store.set(LS.accounts, a);
      if (DEMO) { go("#/"); ensureUser(route); } else { location.hash = "#/"; location.reload(); }
    };
    $app.appendChild(el);
  }

  /* ---------------- Sijil ---------------- */
  function viewCert() {
    const u = getUser() || {};
    if (totals().passed !== MODS.length) { $app.innerHTML = `<div class="panel">Sijil akan dibuka selepas anda lulus semua ${MODS.length} kuiz. <a href="#/">Kembali</a></div>`; return; }
    const d = new Date().toLocaleDateString("ms-MY", { day: "numeric", month: "long", year: "numeric" });
    $app.innerHTML = "";
    $app.appendChild(h(`<div><div class="cert">
      <div style="font-size:40px">🎓</div>
      <div class="muted" style="letter-spacing:.2em">SIJIL PENYERTAAN</div>
      <h1>e-Module Smart Circle 1</h1>
      <p>Dengan ini diakui bahawa</p>
      <div class="name">${esc(u.name)}</div>
      <p>${esc(u.course)} · ${esc(u.year)}<br>${esc(u.university)}</p>
      <p>telah menamatkan ${MODS.length} modul e-Module Smart Circle 1 dan lulus semua kuiz penilaian:<br><i>${MODS.map((m) => esc(m.title)).join(" · ")}</i></p>
      <p class="muted">${d}</p></div>
      <div class="navrow no-print" style="justify-content:center">${DEMO ? `<span class="muted">Fungsi cetak tersedia dalam versi PWA penuh.</span>` : `<button class="btn btn-primary" onclick="window.print()">🖨 Cetak / Simpan PDF</button>`}</div></div>`));
  }

  /* ---------------- Penghala (router) ---------------- */
  // Mod DEMO (fail HTML tunggal): penghala dalam memori kerana hash berlaluan tidak disokong
  const DEMO = !!CFG.DEMO;
  let memHash = "#/";
  const curHash = () => (DEMO ? memHash : location.hash || "#/");
  function go(hash) {
    if (DEMO) { memHash = hash; route(); return; }
    if (location.hash === hash) route(); else location.hash = hash;
  }
  if (DEMO) {
    document.addEventListener("click", (e) => {
      const a = e.target.closest('a[href^="#/"]');
      if (!a) return;
      e.preventDefault(); go(a.getAttribute("href"));
    });
  }
  function route() {
    const parts = curHash().slice(2).split("/");
    document.documentElement.style.setProperty("--mod", "#0f766e");
    const navKey = parts[0] === "papan" ? "papan" : parts[0] === "profil" ? "profil" : "home";
    document.querySelectorAll(".topnav a").forEach((a) => a.classList.toggle("active", a.dataset.nav === navKey));
    switch (parts[0]) {
      case "m": viewModule(parts[1], parts[2]); break;
      case "kuiz": viewQuiz(parts[1]); break;
      case "papan": viewBoard(); break;
      case "profil": viewProfile(); break;
      case "sijil": viewCert(); break;
      default: viewHome();
    }
    window.scrollTo(0, 0);
    $app.focus({ preventScroll: true });
  }
  if (!DEMO) window.addEventListener("hashchange", route);

  /* ---------------- PWA ---------------- */
  let deferredPrompt;
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault(); if (DEMO) return; deferredPrompt = e;
    const b = document.getElementById("installBtn"); b.hidden = false;
    b.onclick = async () => { b.hidden = true; deferredPrompt.prompt(); await deferredPrompt.userChoice; deferredPrompt = null; };
  });
  if (!DEMO && "serviceWorker" in navigator && location.protocol !== "file:") {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("sw.js").then((reg) => {
        reg.addEventListener("updatefound", () => {
          const nw = reg.installing;
          nw && nw.addEventListener("statechange", () => { if (nw.state === "installed" && navigator.serviceWorker.controller) toast("Versi baharu tersedia — muat semula untuk kemas kini."); });
        });
      }).catch((e) => console.warn("SW gagal:", e));
    });
  }

  /* ---------------- Mula ---------------- */
  updateNet();
  auth.init().then(() => {
    route();
    ensureUser(route);
    flushQueue();
  });
})();
