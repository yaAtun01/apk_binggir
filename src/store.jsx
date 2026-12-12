import { createContext, useContext, useEffect, useReducer } from 'react';
import { dailyChallenges } from './data.js';

const KEY = 'gravity-state-v1';
const today = () => new Date().toISOString().slice(0, 10);

const initial = {
  onboarded: false,
  name: '',
  goal: 'travel',
  minutes: 10,
  points: 50,
  xp: 0,
  streak: 0,
  lastDay: null,
  unlocked: [],
  premium: false,
  daily: { day: null, idx: 0, progress: 0, done: false },
  stats: { convos: 0, speech: 0, map: [], vr: 0 },
  pendingSync: 0,
};

// Level & "berat" bahasa: makin tinggi XP, makin ringan (gravitasi turun)
export const levelOf = (xp) => Math.floor(Math.sqrt(xp / 40)) + 1;
export const gravityOf = (xp) => Math.max(0.1, 9.8 - xp / 120); // m/s² simbolis
export const xpForLevel = (l) => (l - 1) ** 2 * 40;

function ensureDaily(s) {
  if (s.daily.day === today()) return s;
  const idx = Math.floor(Date.now() / 864e5) % dailyChallenges.length;
  // streak
  const y = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
  const streak = s.lastDay === y || s.lastDay === today() ? s.streak : 0;
  return { ...s, streak, daily: { day: today(), idx, progress: 0, done: false } };
}

function progressDaily(s, type) {
  const ch = dailyChallenges[s.daily.idx];
  if (s.daily.done || ch.type !== type) return s;
  const progress = s.daily.progress + 1;
  const done = progress >= ch.target;
  return {
    ...s,
    points: s.points + (done ? 100 : 0),
    daily: { ...s.daily, progress, done },
  };
}

function reducer(s, a) {
  let n = s;
  switch (a.type) {
    case 'onboard':
      n = { ...s, ...a.data, onboarded: true };
      break;
    case 'earn': {
      // Semakin berat tantangan (weight), semakin besar poin
      const mult = s.premium ? 1.5 : 1;
      n = {
        ...s,
        points: s.points + Math.round(a.points * mult),
        xp: s.xp + a.xp,
        streak: s.lastDay === today() ? s.streak : s.streak + 1,
        lastDay: today(),
      };
      if (a.stat) {
        const st = { ...n.stats };
        if (a.stat === 'map') st.map = st.map.includes(a.id) ? st.map : [...st.map, a.id];
        else st[a.stat] += 1;
        n = { ...n, stats: st };
        if (a.stat !== 'map' || !s.stats.map.includes(a.id)) {
          n = progressDaily(n, a.stat === 'convos' ? 'convo' : a.stat);
        }
      }
      break;
    }
    case 'buy':
      if (s.points < a.cost || s.unlocked.includes(a.id)) return s;
      n = { ...s, points: s.points - a.cost, unlocked: [...s.unlocked, a.id] };
      break;
    case 'premium':
      n = { ...s, premium: a.value };
      break;
    case 'synced':
      n = { ...s, pendingSync: 0 };
      break;
    case 'reset':
      return { ...initial };
    default:
      return s;
  }
  if (a.type !== 'synced') n = { ...n, pendingSync: n.pendingSync + 1 };
  return n;
}

const Ctx = createContext(null);

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, null, () => {
    try {
      return ensureDaily({ ...initial, ...JSON.parse(localStorage.getItem(KEY)) });
    } catch {
      return ensureDaily(initial);
    }
  });

  useEffect(() => localStorage.setItem(KEY, JSON.stringify(state)), [state]);

  // Simulasi sinkronisasi otomatis saat online
  useEffect(() => {
    if (!state.pendingSync || !navigator.onLine) return;
    const t = setTimeout(() => dispatch({ type: 'synced' }), 1500);
    return () => clearTimeout(t);
  }, [state.pendingSync]);

  useEffect(() => {
    const on = () => dispatch({ type: 'synced' });
    window.addEventListener('online', on);
    return () => window.removeEventListener('online', on);
  }, []);

  return <Ctx.Provider value={{ state, dispatch }}>{children}</Ctx.Provider>;
}

export const useStore = () => useContext(Ctx);

// Utilitas suara
export function speak(text, lang = 'en-US', rate = 0.95) {
  if (!('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang;
  u.rate = rate;
  speechSynthesis.speak(u);
}
