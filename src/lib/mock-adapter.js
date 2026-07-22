/**
 * Adaptateur axios mock : intercepte les requêtes HTTP et sert
 * une base de données en mémoire persistée dans localStorage.
 * Sera automatiquement désactivé dès que VITE_API_URL est fournie.
 */

const STORAGE_KEY = "scolabf_db";

const seed = () => ({
  users: [
    { id: "u1", email: "admin@scolabf.bf", password: "admin", role: "ADMIN", name: "Diarra Ouédraogo" },
    { id: "u2", email: "censeur@scolabf.bf", password: "censeur", role: "CENSEUR", name: "Karim Sawadogo" },
    { id: "u3", email: "prof@scolabf.bf", password: "prof", role: "ENSEIGNANT", name: "Awa Traoré", teacherId: "t1" },
    { id: "u4", email: "eleve@scolabf.bf", password: "eleve", role: "ELEVE", name: "Boureima Kaboré", studentId: "s1" },
    { id: "u5", email: "parent@scolabf.bf", password: "parent", role: "PARENT", name: "Salif Kaboré", parentId: "p1" },
  ],
  students: [
    { id: "s1", matricule: "2024-001", firstName: "Boureima", lastName: "Kaboré", classroom: "3e A", gender: "M", birthDate: "2010-05-12", parentId: "p1" },
    { id: "s2", matricule: "2024-002", firstName: "Fatimata", lastName: "Zongo", classroom: "3e A", gender: "F", birthDate: "2010-08-04", parentId: "p2" },
    { id: "s3", matricule: "2024-003", firstName: "Issa", lastName: "Compaoré", classroom: "Tle D", gender: "M", birthDate: "2007-01-23", parentId: null },
  ],
  parents: [
    { id: "p1", firstName: "Salif", lastName: "Kaboré", phone: "+22670000001", email: "parent@scolabf.bf" },
    { id: "p2", firstName: "Aminata", lastName: "Zongo", phone: "+22670000002", email: "aminata@example.bf" },
  ],
  teachers: [
    { id: "t1", firstName: "Awa", lastName: "Traoré", subject: "Mathématiques", phone: "+22670111111" },
    { id: "t2", firstName: "Boubacar", lastName: "Diallo", subject: "Français", phone: "+22670222222" },
  ],
  subjects: [
    { id: "sub1", name: "Mathématiques", coefficient: 4 },
    { id: "sub2", name: "Français", coefficient: 4 },
    { id: "sub3", name: "Histoire-Géo", coefficient: 2 },
    { id: "sub4", name: "SVT", coefficient: 3 },
  ],
  grades: [
    { id: "g1", studentId: "s1", subjectId: "sub1", value: 14.5, term: "T1", date: "2025-11-05" },
    { id: "g2", studentId: "s1", subjectId: "sub2", value: 12, term: "T1", date: "2025-11-06" },
    { id: "g3", studentId: "s2", subjectId: "sub1", value: 16, term: "T1", date: "2025-11-05" },
  ],
  enrollments: [
    { id: "e1", studentId: "s1", schoolYear: "2025-2026", classroom: "3e A", status: "VALIDE", date: "2025-09-15" },
    { id: "e2", studentId: "s2", schoolYear: "2025-2026", classroom: "3e A", status: "VALIDE", date: "2025-09-15" },
  ],
  payments: [
    { id: "pay1", studentId: "s1", amount: 75000, method: "ESPECES", date: "2025-10-01", description: "Scolarité T1" },
    { id: "pay2", studentId: "s2", amount: 75000, method: "MOBILE_MONEY", date: "2025-10-03", description: "Scolarité T1" },
  ],
  schedule: [
    { id: "sc1", classroom: "3e A", subjectId: "sub1", teacherId: "t1", day: "Lundi", start: "08:00", end: "10:00" },
    { id: "sc2", classroom: "3e A", subjectId: "sub2", teacherId: "t2", day: "Mardi", start: "10:00", end: "12:00" },
  ],
  absences: [
    { id: "a1", studentId: "s1", date: "2025-10-10", justified: false, motif: "" },
  ],
});

function loadDB() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  const initial = seed();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
  return initial;
}

function saveDB(db) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

const uid = () => Math.random().toString(36).slice(2, 10);

function delay(ms = 200) {
  return new Promise((r) => setTimeout(r, ms));
}

function parseBody(config) {
  if (!config.data) return {};
  if (config.data instanceof FormData) {
    const parsed = {};
    for (const [key, value] of config.data.entries()) {
      const entry = value instanceof File ? { name: value.name, size: value.size, type: value.type } : value;
      if (parsed[key]) {
        parsed[key] = Array.isArray(parsed[key]) ? [...parsed[key], entry] : [parsed[key], entry];
      } else {
        parsed[key] = entry;
      }
    }
    return parsed;
  }
  try {
    return JSON.parse(config.data || "{}");
  } catch {
    return {};
  }
}

const collectionFromPath = (url) => {
  const clean = url.replace(/^\/+|\/+$/g, "").split("?")[0];
  const parts = clean.split("/");
  return { collection: parts[0], id: parts[1] };
};

async function handle(config) {
  await delay();
  const db = loadDB();
  const method = (config.method || "get").toLowerCase();
  const url = config.url || "";

  // Auth spécifique
  if (url === "/auth/login" && method === "post") {
    const { email, password } = JSON.parse(config.data || "{}");
    const user = db.users.find((u) => u.email === email && u.password === password);
    if (!user) return { status: 401, data: { message: "Identifiants invalides" } };
    const { password: _p, ...safe } = user;
    return { status: 200, data: { token: `mock-${user.id}-${Date.now()}`, user: safe } };
  }
  if (url === "/auth/me" && method === "get") {
    const token = (config.headers?.Authorization || "").replace("Bearer ", "");
    const id = token.split("-")[1];
    const user = db.users.find((u) => u.id === id);
    if (!user) return { status: 401, data: {} };
    const { password: _p, ...safe } = user;
    return { status: 200, data: safe };
  }

  const { collection, id } = collectionFromPath(url);
  if (!db[collection]) return { status: 404, data: { message: "Collection inconnue" } };

  if (method === "get" && !id) return { status: 200, data: db[collection] };
  if (method === "get" && id) {
    const item = db[collection].find((x) => x.id === id);
    return item ? { status: 200, data: item } : { status: 404, data: {} };
  }
  if (method === "post") {
    const body = parseBody(config);
    const item = { id: uid(), ...body };
    db[collection].push(item);
    saveDB(db);
    return { status: 201, data: item };
  }
  if (method === "put" || method === "patch") {
    const body = parseBody(config);
    const idx = db[collection].findIndex((x) => x.id === id);
    if (idx === -1) return { status: 404, data: {} };
    db[collection][idx] = { ...db[collection][idx], ...body };
    saveDB(db);
    return { status: 200, data: db[collection][idx] };
  }
  if (method === "delete") {
    db[collection] = db[collection].filter((x) => x.id !== id);
    saveDB(db);
    return { status: 204, data: {} };
  }
  return { status: 405, data: { message: "Méthode non supportée" } };
}

export function installMockAdapter(instance) {
  instance.defaults.adapter = async (config) => {
    const res = await handle(config);
    if (res.status >= 400) {
      const err = new Error(res.data?.message || `HTTP ${res.status}`);
      err.response = { status: res.status, data: res.data, config };
      throw err;
    }
    return {
      data: res.data,
      status: res.status,
      statusText: "OK",
      headers: {},
      config,
      request: {},
    };
  };
}

export function resetMockDB() {
  localStorage.removeItem(STORAGE_KEY);
}
