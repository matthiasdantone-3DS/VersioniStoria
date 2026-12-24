// Gestione account locale con password salvate solo come hash (bcrypt).
// Nota: su un sito statico questo è dimostrativo; la sicurezza vera richiede un backend.

(function () {
  const USERS_KEY = "vs_users";
  const SESSION_KEY = "vs_session";

  function getBcrypt() {
    if (window.bcrypt) return window.bcrypt;
    if (window.dcodeIO && window.dcodeIO.bcrypt) return window.dcodeIO.bcrypt;
    if (window.bcryptjs) return window.bcryptjs;
    return null;
  }

  function loadUsers() {
    try { return JSON.parse(localStorage.getItem(USERS_KEY) || "[]"); }
    catch (e) { return []; }
  }
  function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  window.Auth = {
    currentUser() {
      return localStorage.getItem(SESSION_KEY);
    },
    isLoggedIn() {
      return !!this.currentUser();
    },
    register(username, password) {
      username = (username || "").trim();
      if (!username || username.length < 3) throw new Error("Username troppo corto (min 3).");
      if (!password || password.length < 6) throw new Error("Password troppo corta (min 6).");
      const users = loadUsers();
      if (users.some(u => u.username === username)) throw new Error("Username già in uso.");
      const bc = getBcrypt();
      if (!bc) throw new Error("Libreria bcrypt non caricata. Riprova tra poco.");
      const hash = bc.hashSync(password, 10);
      users.push({ username, hash });
      saveUsers(users);
      localStorage.setItem(SESSION_KEY, username);
      return username;
    },
    login(username, password) {
      username = (username || "").trim();
      const users = loadUsers();
      const u = users.find(x => x.username === username);
      if (!u) throw new Error("Utente non trovato.");
      const bc = getBcrypt();
      if (!bc) throw new Error("Libreria bcrypt non caricata. Riprova tra poco.");
      const ok = bc.compareSync(password, u.hash);
      if (!ok) throw new Error("Password errata.");
      localStorage.setItem(SESSION_KEY, username);
      return username;
    },
    logout() {
      localStorage.removeItem(SESSION_KEY);
    }
  };
})();
