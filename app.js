/* ===========================================================
   Gym Diary — vanilla JS, localStorage, zero build.
   =========================================================== */
(function () {
  "use strict";
  const KEY = "gymdiary_v1";
  const scheduleVersionFor = goal => goal === "athletic" ? 6 : 4;
  const $ = (s, r = document) => r.querySelector(s);

  /* ---------- inline SVG icons (no emojis) ---------- */
  function svg(inner, fill) {
    return `<svg class="micon" viewBox="0 0 24 24" fill="${fill ? "currentColor" : "none"}" stroke="${fill ? "none" : "currentColor"}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
  }
  const ICONS = {
    bolt: `<path d="M13 2 5 13h6l-1 9 9-12h-6z"/>`,
    nutrition: `<path d="M6 3v5a2 2 0 0 0 2 2 2 2 0 0 0 2-2V3M8 10v11M16.5 3c-1.4 0-2.2 1.9-2.2 4.2s.8 3.6 2.2 3.6M16.5 3v18"/>`,
    download: `<path d="M12 3.5v11M7.5 10.5l4.5 4 4.5-4M5 20h14"/>`,
    upload: `<path d="M12 20.5v-11M7.5 13.5l4.5-4 4.5 4M5 4h14"/>`,
    trash: `<path d="M4 6.5h16M9.5 6.5V5a1.5 1.5 0 0 1 1.5-1.5h2A1.5 1.5 0 0 1 14.5 5v1.5M6.5 6.5 7.5 20a1.5 1.5 0 0 0 1.5 1.4h6a1.5 1.5 0 0 0 1.5-1.4l1-13.5"/>`,
    plus: `<path d="M12 5.5v13M5.5 12h13"/>`,
    flame: `<path d="M12.8 2c.4 2.4 1.8 3.5 3 5 1.2 1.6 2.2 3.2 2.2 5.7a6 6 0 1 1-12 0c0-1.5.5-2.7 1.4-3.7-.1 1 .5 2 1.4 2.6-.4-1.9.2-4 1.4-5.3 1-1.1.8-2.7.5-4.1 1 .5 1.9 1.5 2.4 2.9.5-1.1.4-2.3-.7-3.1z"/>`,
    today: `<path d="M4 9v6M7 7v10M17 7v10M20 9v6M7 12h10"/>`,
    chevL: `<path d="M14.5 5l-7 7 7 7"/>`,
    chevR: `<path d="M9.5 5l7 7-7 7"/>`,
    chevD: `<path d="M5 9l7 7 7-7"/>`,
    moon: `<path d="M20 14.2A8 8 0 0 1 9.8 4 7 7 0 1 0 20 14.2z"/>`,
    sun: `<circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.3 4.3l1.6 1.6M18.1 18.1l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.3 19.7l1.6-1.6M18.1 5.9l1.6-1.6"/>`,
    check: `<path d="M5 13l4 4L19 7"/>`,
    user: `<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/>`,
    // goal icons (iOS line style)
    cut: `<path d="M13 2.5c.4 2.5 1.9 3.6 3.1 5.2 1.2 1.6 2.1 3.2 2.1 5.4a6.2 6.2 0 1 1-12.4 0c0-1.5.5-2.8 1.5-3.8-.1 1.1.5 2.1 1.5 2.7-.5-2 .2-4.1 1.4-5.4 1.1-1.2.9-2.8.5-4.3 1 .6 2 1.6 2.5 3 .5-1.1.4-2.4-.7-2.8z"/>`,
    trophy: `<path d="M8 4h8v4a4 4 0 0 1-8 0V4z"/><path d="M8 5H5v1a3 3 0 0 0 3 3M16 5h3v1a3 3 0 0 1-3 3M10 13.5h4M9 21h6M12 13.5V21"/>`,
    bell: `<path d="M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6"/><path d="M10 19a2 2 0 0 0 4 0"/>`,
    droplet: `<path d="M12 3.5c3 4 6 6.5 6 10a6 6 0 0 1-12 0c0-3.5 3-6 6-10z"/>`,
    download2: `<path d="M12 3.5v11M7.5 10.5l4.5 4 4.5-4M5 20h14"/>`,
    bulk: `<path d="M4 20h16M7 20v-7M12 20V8M17 20v-4"/><path d="M14.5 6.5 17 4l2.5 2.5"/>`,
    heart: `<path d="M12 20.4S3.6 15.7 3.6 9.9A4.3 4.3 0 0 1 12 8a4.3 4.3 0 0 1 8.4 1.9c0 5.8-8.4 10.5-8.4 10.5z"/>`

  };

  /* Apple-Fitness double ring for a calendar day (outer = workout, inner = macros) */
  function dayRings(wpct, mpct, o) {
    o = o || {};
    const size = 44, c = size / 2, sw = 3.2;
    const rO = c - sw / 2 - 0.5;        // outer ring radius
    const rI = rO - sw - 1.6;           // inner ring radius
    const cO = 2 * Math.PI * rO, cI = 2 * Math.PI * rI;
    const clamp = v => Math.max(0, Math.min(100, v));
    const offO = cO * (1 - clamp(wpct) / 100), offI = cI * (1 - clamp(mpct) / 100);
    const wcol = o.wcol || "var(--green)", mcol = o.mcol || "var(--blue)";
    return `<svg viewBox="0 0 ${size} ${size}" class="dayrings">
      <circle cx="${c}" cy="${c}" r="${rO}" fill="none" stroke="var(--track)" stroke-width="${sw}"/>
      <circle cx="${c}" cy="${c}" r="${rI}" fill="none" stroke="var(--track)" stroke-width="${sw}"/>
      <circle cx="${c}" cy="${c}" r="${rO}" fill="none" stroke="${wcol}" stroke-width="${sw}" stroke-linecap="round" stroke-dasharray="${cO.toFixed(1)}" stroke-dashoffset="${offO.toFixed(1)}" transform="rotate(-90 ${c} ${c})"/>
      <circle cx="${c}" cy="${c}" r="${rI}" fill="none" stroke="${mcol}" stroke-width="${sw}" stroke-linecap="round" stroke-dasharray="${cI.toFixed(1)}" stroke-dashoffset="${offI.toFixed(1)}" transform="rotate(-90 ${c} ${c})"/>
    </svg>`;
  }

  /* Apple-style activity ring (rounded-cap SVG arc) */
  function ringSVG(pct, o) {
    o = o || {};
    const size = o.size || 68, sw = o.sw || 7, r = (size - sw) / 2, c = 2 * Math.PI * r;
    const p = Math.max(0, Math.min(100, pct));
    const off = c * (1 - p / 100);
    const col = o.color || "var(--green)";
    const cx = size / 2;
    return `<div class="ringwrap" style="width:${size}px;height:${size}px">
      <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
        <circle cx="${cx}" cy="${cx}" r="${r}" fill="none" stroke="var(--track)" stroke-width="${sw}"/>
        <circle cx="${cx}" cy="${cx}" r="${r}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round"
          stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}" transform="rotate(-90 ${cx} ${cx})"/>
      </svg>
      <div class="ringctr">${o.center || ""}</div>
    </div>`;
  }

  /* ---------- state ---------- */
  let state = load();
  function load() {
    try { return Object.assign(blank(), JSON.parse(localStorage.getItem(KEY))); }
    catch (e) { return blank(); }
  }
  function blank() { return { logs: {}, customGifs: {}, targets: {}, weights: {} }; }
  function save() { localStorage.setItem(KEY, JSON.stringify(state)); }
  function initializeState() {
    state.targets ||= {};
    state.weights ||= {};
    state.reminders ||= { workout: false, macros: false, water: { on: false, every: 2, start: 8, end: 22 }, _last: {} };
    if (!state.profile && Object.keys(state.logs).length) {
      state.profile = { goal: "athletic", heightCm: null, startDate: Object.keys(state.logs).sort()[0] };
    }
    let changed = state.profile?.goal === "athletic" && !state.profile.athleticProgram;
    if (changed) ensureAthleticProgram();
    for (const [date, log] of Object.entries(state.logs)) {
      if ((log.scheduleVersion || 1) >= scheduleVersionFor(log.goal || "athletic")) continue;
      // Each recorded set belongs to its original exercise slots, including today's sets.
      if (log.savedWorkouts?.length || hasWorkoutEntries(log)) continue;
      const goal = date === todayKey() ? curGoal() : log.goal || curGoal();
      const dayKey = log.dayKey;
      useCurrentSchedule(log, date, goal);
      if (schedFor(log)[dayKey]) log.dayKey = dayKey;
      changed = true;
    }
    if (state.settings && Object.hasOwn(state.settings, "restSeconds")) {
      delete state.settings.restSeconds;
      if (Object.keys(state.settings).length === 0) delete state.settings;
      changed = true;
    }
    if (changed) save();
  }

  /* ---------- goal / templates ---------- */
  function curGoal() { return (state.profile && state.profile.goal) || "athletic"; }
  function tmpl(g) { return window.TEMPLATES[g] || window.TEMPLATES.athletic; }
  function schedFor(log, date = todayKey()) {
    if (log && (log.scheduleVersion || 1) === 1) return window.LEGACY_SCHEDULES[log.goal] || window.LEGACY_SCHEDULES.athletic;
    if (log?.scheduleVersion === 2) return (window.TEMPLATES_V2[log.goal] || window.TEMPLATES_V2.athletic).schedule;
    if (log?.scheduleVersion === 3) return (window.TEMPLATES_V3[log.goal] || window.TEMPLATES_V3.athletic).schedule;
    if (log?.scheduleVersion === 4) return (window.TEMPLATES_V4[log.goal] || window.TEMPLATES_V4.athletic).schedule;
    if (log?.scheduleVersion === 5) return (window.TEMPLATES_V5[log.goal] || window.TEMPLATES_V5.athletic).schedule;
    const goal = log?.goal || curGoal();
    if (goal === "athletic") {
      const program = log?.program || athleticProgramAt(date);
      return window.ATHLETIC_PROGRAM.schedule(program.week, program.six, program.deload);
    }
    return tmpl(goal).schedule;
  }
  function plannedMinutes(day) {
    return day.sections.reduce((minutes, section) => minutes + (section.minutes || 0), 0);
  }

  const NUTRIENTS = {
    calories: { name: "Calories", unit: "kcal", step: 50 },
    protein: { name: "Protein", unit: "g", step: 5 },
    carbs: { name: "Carbs", unit: "g", step: 10 },
    fats: { name: "Fats", unit: "g", step: 5 },
    water: { name: "Water", unit: "L", step: 0.25 }
  };
  function targetFor(k) {
    const t = state.targets?.[k] || {};
    const min = positive(t.min), max = positive(t.max);
    // A maximum on its own acts as the goal; legacy minimum-only targets still work.
    return { goal: min || max, max: min && max ? Math.max(min, max) : 0 };
  }
  function positive(value) {
    const n = Number(value);
    return Number.isFinite(n) && n > 0 ? n : 0;
  }

  /* ---------- dates ---------- */
  const pad = n => String(n).padStart(2, "0");
  const fmt = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const todayKey = () => fmt(new Date());
  const parseKey = k => { const [y, m, dd] = k.split("-").map(Number); return new Date(y, m - 1, dd); };
  const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const MONTHS_FULL = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  const DOW = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
  const validDateKey = key => typeof key === "string" && /^\d{4}-\d{2}-\d{2}$/.test(key) && fmt(parseKey(key)) === key;

  function ensureAthleticProgram() {
    return (state.profile.athleticProgram ||= { start: todayKey(), six: false });
  }
  function athleticProgramAt(date) {
    const settings = state.profile?.athleticProgram;
    const utcDay = key => {
      const [year, month, day] = key.split("-").map(Number);
      return Date.UTC(year, month - 1, day);
    };
    const start = validDateKey(settings?.start) ? settings.start : todayKey();
    const elapsed = (utcDay(date) - utcDay(start)) / 86400000;
    const week = Math.max(1, Math.min(26, 1 + Math.floor(elapsed / 7)));
    return { week, six: week >= 9 && !!settings?.six, deload: settings?.deloadWeek === week };
  }

  /* ---------- theme ---------- */
  function applyTheme() {
    const pref = localStorage.getItem("gymdiary_theme") || "dark";
    const mode = pref === "auto"
      ? (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark")
      : pref;
    document.documentElement.setAttribute("data-theme", mode);
    const tc = mode === "light" ? "#f2f3f9" : "#0b0e17";
    const m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute("content", tc);
  }
  matchMedia("(prefers-color-scheme: light)").addEventListener("change", () => {
    if ((localStorage.getItem("gymdiary_theme") || "dark") === "auto") applyTheme();
  });

  /* ---------- log helpers ---------- */
  function useCurrentSchedule(log, date, goal) {
    log.goal = goal;
    log.scheduleVersion = scheduleVersionFor(goal);
    if (goal === "athletic") log.program = athleticProgramAt(date);
    else delete log.program;
    log.dayKey = WEEKDAY_DEFAULT[parseKey(date).getDay()];
    log.progress = {};
  }
  function hasWorkoutEntries(log) {
    return Object.values(log.progress || {}).some(p =>
      Object.values(p.loads || {}).some(sets => sets.some(set => set?.done || positive(set?.w) || positive(set?.reps))) ||
      Object.values(p.sets || {}).some(Boolean) ||
      Object.values(p.done || {}).some(Boolean) ||
      Object.values(p.minutes || {}).some(Boolean)
    );
  }
  function isCurrentWorkout(workout, date) {
    if (workout.scheduleVersion !== scheduleVersionFor(workout.goal) || workout.goal !== curGoal()) return false;
    if (workout.goal !== "athletic") return true;
    const current = athleticProgramAt(date);
    return workout.program?.week === current.week && workout.program.six === current.six &&
      workout.program.deload === current.deload;
  }
  function workoutsFor(log) {
    return [log, ...(log.savedWorkouts || [])];
  }
  function saveWorkoutVariant(log) {
    // Set IDs are local to a particular version of a routine.
    const { dayKey, goal, scheduleVersion, program, progress } = log;
    (log.savedWorkouts ||= []).push({ dayKey, goal, scheduleVersion, program, progress });
  }
  function switchWorkout(log, index) {
    const next = log.savedWorkouts?.[index];
    if (!next) return;
    log.savedWorkouts.splice(index, 1);
    if (hasWorkoutEntries(log)) saveWorkoutVariant(log);
    log.dayKey = next.dayKey;
    log.goal = next.goal || "athletic";
    log.scheduleVersion = next.scheduleVersion || 1;
    if (next.program) log.program = next.program;
    else delete log.program;
    log.progress = next.progress || {};
  }
  function openCurrentWorkout(log, date) {
    const current = log.savedWorkouts?.findIndex(workout => isCurrentWorkout(workout, date));
    if (current >= 0) {
      switchWorkout(log, current);
      return;
    }
    const dayKey = log.dayKey;
    if (hasWorkoutEntries(log)) saveWorkoutVariant(log);
    useCurrentSchedule(log, date, curGoal());
    if (schedFor(log)[dayKey]) log.dayKey = dayKey;
  }
  function loggedWorkout(log) {
    if (!log || hasWorkoutEntries(log)) return log;
    return log.savedWorkouts?.find(hasWorkoutEntries) || log;
  }
  function getLog(date) {
    if (!state.logs[date]) {
      state.logs[date] = { nutrition: {} };
      useCurrentSchedule(state.logs[date], date, curGoal());
    }
    const l = state.logs[date];
    if (!l.progress) l.progress = {};
    if (!l.nutrition) l.nutrition = {};
    if (!l.goal) l.goal = "athletic";
    if (l.goal === "athletic" && curGoal() === l.goal && !l.savedWorkouts?.length &&
        !hasWorkoutEntries(l) && !isCurrentWorkout(l, date)) {
      const key = l.dayKey;
      useCurrentSchedule(l, date, l.goal);
      if (schedFor(l)[key]) l.dayKey = key;
    }
    return l;
  }
  function prog(date) {
    const l = getLog(date);
    if (!l.progress[l.dayKey]) l.progress[l.dayKey] = { sets: {}, done: {} };
    return l.progress[l.dayKey];
  }

  /* ---------- gif resolution ---------- */
  function gifFor(name) {
    return state.customGifs[name] || (window.EXERCISE_META[name] && window.EXERCISE_META[name].gif) || null;
  }
  function howtoFor(name) {
    return (window.EXERCISE_META[name] && window.EXERCISE_META[name].howto) || null;
  }

  /* ---------- completion / status ---------- */
  function trackableItems(day, p) {
    // every item across sections is trackable (sets-based or single toggle)
    const out = [];
    day.sections.forEach((sec, si) =>
      sec.items.forEach((it, ii) => {
        const id = si + "-" + ii;
        if (!it.archived || setsDone(p, id)) out.push({ id, sec, it });
      }));
    return out;
  }
  function setsDone(p, id) {
    const L = p?.loads?.[id];
    if (L) return L.filter(s => s && s.done).length;
    return p?.sets?.[id] || 0;   // legacy data
  }
  function loadsFor(p, id, count) {
    const saved = p.loads?.[id];
    const legacyDone = saved ? 0 : p.sets?.[id] || 0;
    return Array.from({ length: Math.max(count, saved?.length || 0) }, (_, index) =>
      saved?.[index] || { w: "", reps: "", done: index < legacyDone });
  }
  function editableSet(id, index) {
    const progress = prog(selectedDate);
    const { it } = currentItem(id);
    const rows = loadsFor(progress, id, it.sets);
    (progress.loads ||= {})[id] = rows;
    return rows[index];
  }
  function itemDone(p, entry) {
    const { id, it } = entry;
    if (it.sets) return setsDone(p, id) >= it.sets;
    return !!(p.done && p.done[id]);
  }
  function isTimedSet(it) {
    return /^\d+(?:[–-]\d+)?\s*(?:s|sec)\b/i.test(it.reps || "");
  }
  function currentItem(id) {
    const log = getLog(selectedDate);
    const day = schedFor(log)[log.dayKey];
    const [si, ii] = id.split("-").map(Number);
    return day && day.sections[si] ? { sec: day.sections[si], it: day.sections[si].items[ii] } : null;
  }

  /* ---------- exercise history / suggestions ---------- */
  const e1rm = (w, r) => (+w || 0) * (1 + (+r || 0) / 30);
  function exHistory(name) {
    const out = [];
    for (const date of Object.keys(state.logs).sort()) {
      for (const workout of workoutsFor(state.logs[date])) {
        const schedule = schedFor(workout);
        for (const [key, progress] of Object.entries(workout.progress || {})) {
          if (!schedule[key] || !progress.loads) continue;
          for (const { id, it } of trackableItems(schedule[key], progress)) {
            if (it.name !== name || isTimedSet(it)) continue;
            let top = null, vol = 0;
            for (const set of progress.loads[id] || []) {
              if (!set?.done || !positive(set.reps)) continue;
              const w = positive(set.w), r = positive(set.reps), e = e1rm(w, r);
              vol += w * r;
              if (!top || e > top.e) top = { w, reps: r, e };
            }
            if (top) out.push({ date, top, vol });
          }
        }
      }
    }
    return out;
  }
  function lastEntry(name, before) {
    const h = exHistory(name).filter(x => x.date < before);
    return h.length ? h[h.length - 1] : null;
  }
  function isPR(name, date, p, id) {
    const L = p.loads && p.loads[id]; if (!L) return false;
    let today = 0; L.forEach(s => { if (s && s.done && +s.reps > 0) today = Math.max(today, e1rm(s.w, s.reps)); });
    if (today <= 0) return false;
    const prev = exHistory(name).filter(x => x.date !== date);
    const best = prev.reduce((m, x) => Math.max(m, x.top.e), 0);
    return today > best && best > 0;
  }
  function shortD(date) { const d = parseKey(date); return d.getDate() + " " + MONTHS[d.getMonth()]; }
  function dayStatus(date, preferLogged = false) {
    const l = preferLogged ? loggedWorkout(state.logs[date]) : state.logs[date];
    const wd = parseKey(date).getDay();
    const dk = l ? l.dayKey : WEEKDAY_DEFAULT[wd];
    const day = schedFor(l, date)[dk];
    const p = (l && l.progress && l.progress[dk]) || { sets: {}, done: {} };
    const items = trackableItems(day, p);
    let done = 0, mainDone = 0, mainTotal = 0;
    let setsD = 0, setsT = 0;
    items.forEach(e => {
      const { id, it, sec } = e;
      const fullyDone = itemDone(p, e);
      if (fullyDone) done++;
      if (it.sets) {
        setsT += it.sets;
        setsD += setsDone(p, id);
        if (sec.kind === "main") { mainTotal++; if (fullyDone) mainDone++; }
      } else {
        setsT += 1;
        if (p.done && p.done[id]) setsD += 1;
        if (sec.kind === "main") { mainTotal++; if (fullyDone) mainDone++; }
      }
    });
    const ratio = setsT ? setsD / setsT : 0;
    let status;
    if (day.rest) status = setsD > 0 ? "rest" : "none";
    else if (ratio >= 0.8 && (mainTotal === 0 || mainDone >= 1)) status = "done";
    else if (setsD > 0) status = "part";
    else status = isPast(date) && !day.optional ? "miss" : "none";
    return { dk, day, status, done, total: items.length, ratio, mainDone, mainTotal, setsD, setsT };
  }
  function isPast(date) { return parseKey(date) < parseKey(todayKey()); }

  /* ---------- streak ---------- */
  function computeStreak() {
    let n = 0; const cur = new Date();
    for (let i = 0; i < 400; i++) {
      const k = fmt(cur);
      const { day, status } = dayStatus(k, true);
      if (status === "done" || status === "part") n++;
      else if (day.rest || day.optional) { /* recovery days bridge */ }
      else if (i === 0) { /* today is still in progress */ }
      else break;
      cur.setDate(cur.getDate() - 1);
    }
    return n;
  }

  /* ---------- workout activity and milestones ---------- */
  function weekStart(date) {
    const start = parseKey(date);
    start.setDate(start.getDate() - (start.getDay() + 6) % 7);
    return start;
  }

  function didTrain(log) {
    if (!log) return false;
    return workoutsFor(log).some(workout => {
      const schedule = schedFor(workout);
      return Object.entries(workout.progress || {}).some(([key, progress]) => {
        const day = schedule[key];
        if (!day || day.rest) return false;
        return trackableItems(day, progress).some(({ id, it, sec }) =>
          it.sets ? setsDone(progress, id) > 0 : sec.kind === "cardio" && !!progress.done?.[id]
        );
      });
    });
  }

  function trainingLog() {
    const days = new Set(), weeks = new Map();
    let foodDays = 0;
    const today = todayKey();
    for (const [date, log] of Object.entries(state.logs)) {
      if (!validDateKey(date) || date > today) continue;
      if (["calories", "protein", "carbs", "fats"].some(k => positive(log.nutrition?.[k]))) foodDays++;
      if (!didTrain(log)) continue;
      days.add(date);
      const monday = fmt(weekStart(date));
      weeks.set(monday, (weeks.get(monday) || 0) + 1);
    }
    return { days, weeks, foodDays };
  }

  function milestones({ days, weeks, foodDays }) {
    const bestWeek = Math.max(0, ...weeks.values());
    return [
      { name: "First session", goal: 1, value: days.size, unit: "training days", icon: "bolt" },
      { name: "Five workouts", goal: 5, value: days.size, unit: "training days", icon: "today" },
      { name: "Weekly rhythm", goal: 3, value: bestWeek, unit: "workouts in one week", icon: "flame" },
      { name: "Nutrition habit", goal: 7, value: foodDays, unit: "days with food logged", icon: "nutrition" },
      { name: "Ten workouts", goal: 10, value: days.size, unit: "training days", icon: "trophy" },
      { name: "Twenty-five workouts", goal: 25, value: days.size, unit: "training days", icon: "trophy" }
    ];
  }

  function milestoneProgress({ value, goal }) {
    const earned = Math.min(value, goal);
    return `<div class="milestone-track" role="progressbar" aria-label="Progress" aria-valuemin="0" aria-valuemax="${goal}" aria-valuenow="${earned}">
      <i style="width:${(earned / goal) * 100}%"></i></div>`;
  }

  /* ===========================================================
     RENDER
     =========================================================== */
  let tab = "today";
  let selectedDate = todayKey();   // Today + Macros operate on this date
  let calMonth = (function () { const d = new Date(); d.setDate(1); d.setHours(0, 0, 0, 0); return d; })();
  let onbGoal = null;              // goal picked during onboarding

  /* ---------- profile / bodyweight ---------- */
  function weightEntries() {
    return Object.keys(state.weights || {}).sort().map(d => ({ date: d, kg: positive(state.weights[d]) })).filter(e => e.kg);
  }
  function latestWeight() {
    const e = weightEntries(); return e.length ? e[e.length - 1].kg : null;
  }
  function bmi() {
    const w = latestWeight(), h = state.profile && state.profile.heightCm;
    if (!w || !h) return null;
    return +(w / Math.pow(h / 100, 2)).toFixed(1);
  }
  function weightTrendHTML() {
    const e = weightEntries();
    if (!e.length) return "";
    const start = e[0].kg, last = e[e.length - 1].kg, d = +(last - start).toFixed(1);
    if (e.length < 2) return `<div class="pf-trend">Logged <b>${last}kg</b>. Log again next month to track the trend.</div>`;
    const sd = parseKey(e[0].date);
    const cls = d < 0 ? "s-good" : d > 0 ? "s-warn" : "";
    return `<div class="pf-trend">Since ${sd.getDate()} ${MONTHS[sd.getMonth()]}: <b class="${cls}">${d > 0 ? "+" : ""}${d}kg</b> &nbsp;(${start} → ${last}kg)</div>`;
  }
  function render() {
    const onb = !state.profile;
    document.body.classList.toggle("onboarding", onb);
    if (onb) { $("#view").innerHTML = viewOnboarding(); return; }
    const now = new Date();
    $("#todayDate").textContent = `${DOW[now.getDay()]}, ${now.getDate()} ${MONTHS[now.getMonth()]}`;
    $("#streakCount").textContent = computeStreak();
    const resolved = document.documentElement.getAttribute("data-theme");
    const tt = $("#themeToggle"); if (tt) tt.innerHTML = svg(resolved === "dark" ? ICONS.sun : ICONS.moon);
    document.querySelectorAll(".tab").forEach(button => {
      const current = button.dataset.tab === tab;
      button.classList.toggle("active", current);
      if (current) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    });
    const v = $("#view");
    v.dataset.screen = tab;
    if (tab === "today") v.innerHTML = viewToday();
    else if (tab === "macros") v.innerHTML = viewMacros();
    else if (tab === "history") v.innerHTML = viewHistory();
    else v.innerHTML = viewPlan();
    // NOTE: no scroll reset here — in-place updates (logging a set) must keep
    // the user's scroll position. Tab/date changes scroll to top explicitly.
  }
  function toTop() { window.scrollTo(0, 0); }

  /* ---------- TODAY (logs the selectedDate) ---------- */
  function relDateLabel(date) {
    const diff = Math.round((parseKey(todayKey()) - parseKey(date)) / 86400000);
    if (diff === 0) return "Today";
    if (diff === 1) return "Yesterday";
    if (diff > 1) return diff + " days ago";
    return "Upcoming";
  }
  /* ---------- ONBOARDING ---------- */
  let onbH = "", onbW = "";
  function viewOnboarding() {
    const cards = window.TEMPLATE_ORDER.map(k => {
      const t = window.TEMPLATES[k];
      return `<button class="goal-card${onbGoal === k ? " on" : ""}" onclick="GD.pickGoal('${k}')">
        <span class="goal-ic">${svg(ICONS[t.icon] || ICONS.today)}</span>
        <span class="goal-txt"><span class="goal-name">${t.name}</span><span class="goal-blurb">${t.blurb}</span></span>
        <span class="goal-tick">${svg(ICONS.check)}</span>
      </button>`;
    }).join("");
    return `<div class="onb">
      <div class="onb-mark">${svg(ICONS.today)}</div>
      <h1 class="onb-title">Welcome to Gym&nbsp;Diary</h1>
      <p class="onb-sub">Choose a routine with workouts up to 70 minutes. Set your own nutrition targets in Plan.</p>
      <div class="goal-grid">${cards}</div>
      <div class="onb-fields">
        <label class="onb-field"><span>Height</span><div class="onb-inp"><input id="onbHeight" type="number" inputmode="numeric" min="1" placeholder="Optional" value="${onbH}" oninput="GD.onb('h',this.value)"><i>cm</i></div></label>
        <label class="onb-field"><span>Weight</span><div class="onb-inp"><input id="onbWeight" type="number" inputmode="decimal" min="1" placeholder="Optional" value="${onbW}" oninput="GD.onb('w',this.value)"><i>kg</i></div></label>
      </div>
      <button class="onb-start" onclick="GD.finishOnboarding()">Start training →</button>
      <p class="onb-foot">Workout and food logs are saved on this device.</p>
    </div>`;
  }

  function dateBarHTML() {
    const date = selectedDate, isToday = date === todayKey(), dt = parseKey(date);
    return `<div class="datebar${isToday ? "" : " editing"}">
      <button class="datenav" aria-label="Previous day" onclick="GD.shiftDate(-1)">${svg(ICONS.chevL)}</button>
      <label class="datefield">
        <span class="datefield-main">${DOW[dt.getDay()]}, ${dt.getDate()} ${MONTHS[dt.getMonth()]}</span>
        <span class="datefield-sub">${relDateLabel(date)}${isToday ? "" : " · editing"}</span>
        <input type="date" aria-label="Log date" value="${date}" max="${todayKey()}" onchange="GD.setDate(this.value)">
      </label>
      <button class="datenav" aria-label="Next day"${isToday ? " disabled" : ""} onclick="GD.shiftDate(1)">${svg(ICONS.chevR)}</button>
      ${isToday ? "" : `<button class="today-jump" onclick="GD.gotoToday()">Today</button>`}
    </div>`;
  }
  function viewToday() {
    const date = selectedDate, log = getLog(date);
    const schedule = schedFor(log), day = schedule[log.dayKey], p = log.progress[log.dayKey] || {};
    const bodyWeight = bodyWeightFor(date);

    const opts = Object.keys(schedule).map(key => {
      const option = schedule[key];
      return `<option value="${key}"${key === log.dayKey ? " selected" : ""}>${option.label} · ${option.focus}</option>`;
    }).join("");
    const st = dayStatus(date);
    let html = dateBarHTML() + `<div class="home-layout">
      <div id="homeOverview" class="home-overview">${homeOverview(date, log, st, bodyWeight)}</div>
      <section class="workout-column" aria-label="Workout log">
      <div class="today-overview">
      <div id="workoutHero">${heroCard(day, st)}</div>
      <div class="splitselect">
        <span class="splitselect-ic">${svg(ICONS.today)}</span>
        <select aria-label="Choose workout split" onchange="GD.pickDay(this.value)">${opts}</select>
        <span class="splitselect-chev">${svg(ICONS.chevD)}</span>
      </div>
      ${log.program ? `<p class="muted small workout-phase">Week ${log.program.week} · ${log.program.deload ? "Deload" : window.ATHLETIC_PROGRAM.phaseFor(log.program.week).rir + " reps in reserve"}</p>` : ""}
      ${workoutSwitcher(log, date)}
    </div>`;

    const items = trackableItems(day, p);
    let lastSection;
    for (const { id, sec, it } of items) {
      if (sec !== lastSection) {
        html += `<div class="section-h"><h2>${sec.title}</h2>${sec.minutes || sec.note ? `<span class="meta">${sec.minutes ? sec.minutes + " min" : sec.note}</span>` : ""}</div>`;
        lastSection = sec;
      }
      html += exCard(sec, id, it, p, bodyWeight);
    }
    return html + "</section></div>";
  }

  function workoutSwitcher(log, date) {
    if (!isCurrentWorkout(log, date)) {
      return `<div class="workout-switch"><span>Viewing a saved workout</span>
        <button class="text-action" onclick="GD.openCurrentWorkout()">Use current plan</button></div>`;
    }
    const options = (log.savedWorkouts || []).map((workout, index) => {
      const day = schedFor(workout)[workout.dayKey];
      const program = workout.program;
      const phase = program ? ` · Week ${program.week}${program.deload ? " deload" : ""}` : "";
      return `<button class="text-action" onclick="GD.openSavedWorkout(${index})">Saved: ${day.focus}${phase}</button>`;
    });
    return options.length ? `<div class="workout-switch">${options.join("")}</div>` : "";
  }

  function bodyWeightFor(date) {
    const entries = weightEntries();
    return entries.filter(e => e.date <= date).pop()?.kg || null;
  }

  function exerciseEnergy(sec, it, p, id, bodyWeight) {
    if (!bodyWeight || sec.kind === "rest") return null;
    if (!it.sets) {
      const minutes = positive(p.minutes?.[id]);
      if (!p.done?.[id] || !minutes) return null;
      const met = it.met ?? (sec.kind === "warmup" ? 3 : /HIIT|run/i.test(sec.title) ? 7 : 4);
      return (met - 1) * 0.0175 * bodyWeight * minutes;
    }

    const timed = isTimedSet(it);
    const perSide = /\/\s*(?:side|leg)|each\s*(?:side|leg)/i.test(it.reps || "");
    const sides = perSide ? 2 : /each dir/i.test(it.reps || "") ? 4 : 1;
    let kcal = 0;
    for (const set of p.loads?.[id] || []) {
      const amount = positive(set?.reps);
      if (!set?.done || !amount) continue;
      const seconds = amount * sides * (timed ? 1 : 3);
      // Scale a broad activity intensity band using external load as a rough proxy.
      // Absolute load is not a measure of effort, and rest time is excluded.
      const loadRatio = Math.min(1, positive(set.w) / bodyWeight);
      const met = (timed ? 2.8 : sec.kind === "core" ? 3.5 : 4) + 2 * loadRatio;
      kcal += (met - 1) * 0.0175 * bodyWeight * seconds / 60;
    }
    return kcal || null;
  }

  function dayEnergy(log, bodyWeight) {
    if (!bodyWeight) return 0;
    let energy = 0;
    for (const workout of workoutsFor(log)) {
      const schedule = schedFor(workout);
      for (const [key, progress] of Object.entries(workout.progress || {})) {
        const day = schedule[key];
        if (!day) continue;
        for (const { sec, it, id } of trackableItems(day, progress)) {
          energy += exerciseEnergy(sec, it, progress, id, bodyWeight) || 0;
        }
      }
    }
    return energy;
  }

  function weeklyActivity(date, activity) {
    const monday = weekStart(date), key = fmt(monday);
    const count = activity.weeks.get(key) || 0;
    const letters = ["M", "T", "W", "T", "F", "S", "S"];
    const cells = letters.map((label, i) => {
      const d = new Date(monday);
      d.setDate(d.getDate() + i);
      const k = fmt(d);
      const logged = activity.days.has(k);
      const name = `${DOW[d.getDay()]}, ${shortD(k)} · ${logged ? "Workout logged" : "No workout logged"}`;
      return `<button class="activity-day${logged ? " trained" : ""}"${k === date ? ' aria-current="date"' : ""}${k > todayKey() ? " disabled" : ""}
        aria-label="${name}" onclick="GD.setDate('${k}')"><span>${label}</span><i>${logged ? svg(ICONS.check) : ""}</i></button>`;
    });
    return `<section class="card activity-card">
      <div class="dash-card-head"><h2>Weekly activity</h2><strong>${count} ${count === 1 ? "day" : "days"}</strong></div>
      <div class="activity-week">${cells.join("")}</div>
    </section>`;
  }

  function dashboardRing(pct, value, label, detail, tone, action) {
    return `<button class="overview-metric ${tone}" onclick="${action}">
      ${ringSVG(pct, { size: 98, sw: 7, color: "var(--metric-color)", center: `<b class="summary-number">${value}</b>` })}
      <strong>${label}</strong><small>${detail}</small>
    </button>`;
  }

  function homeOverview(date, log, st, bodyWeight) {
    const activity = trainingLog();
    const goals = milestones(activity);
    const next = goals.find(goal => goal.value < goal.goal);
    const nutrition = macroSummary(log.nutrition);
    const energy = dayEnergy(log, bodyWeight);
    const pct = Math.round(st.ratio * 100);
    return `<section class="card overview-card" aria-label="Daily overview">
      <div class="dash-card-head"><h2>Daily overview</h2></div>
      <div class="overview-metrics">
        ${dashboardRing(pct, st.day.rest ? "—" : pct + "%", "Training", st.day.rest ? "Rest day" : `${st.setsD}/${st.setsT} logged`, "training-card", "GD.focusWorkout()")}
        ${dashboardRing(nutrition.pct, nutrition.count ? nutrition.pct + "%" : "—", "Nutrition",
          nutrition.count ? `${nutrition.met}/${nutrition.count} targets met` : "Set daily targets",
          "nutrition-card", nutrition.count ? "GD.go('macros')" : "GD.go('plan')")}
      </div>
      <div class="energy-card">
        <span class="overview-energy-icon">${svg(ICONS.flame, true)}</span>
        <div><h3>Active calories</h3><p>${bodyWeight ? "Workout estimate" : "Add body weight to estimate"}</p></div>
        <strong class="summary-number">${kcalLabel(energy || null)}</strong>
        <button class="energy-info" aria-label="${bodyWeight ? "How active calories are estimated" : "Add body weight"}"
          onclick="${bodyWeight ? "GD.energyInfo()" : "GD.logWeight(true)"}">${svg(bodyWeight ? ICONS.chevR : ICONS.plus)}</button>
      </div>
    </section>
    ${weeklyActivity(date, activity)}
    <button class="card milestone-teaser" onclick="GD.showMilestones()">
      <span class="milestone-icon">${svg(ICONS[next?.icon ?? "trophy"])}</span>
      <span class="milestone-copy"><small>${next ? "Next milestone" : "Milestones"}</small>
        <strong>${next?.name || "All milestones earned"}</strong>
        ${next ? `<span>${next.value}/${next.goal} ${next.unit}</span>` : ""}
      </span>
      ${svg(ICONS.chevR)}
    </button>`;
  }

  function trainingTrend(activity) {
    const monday = weekStart(todayKey());
    const weeks = Array.from({ length: 8 }, (_, i) => {
      const d = new Date(monday);
      d.setDate(d.getDate() - (7 - i) * 7);
      const date = fmt(d);
      return { date, count: activity.weeks.get(date) || 0 };
    });
    const cells = weeks.map(({ date, count }) => `<div class="trend-column" title="Week of ${shortD(date)}">
      <strong>${count}</strong><span class="trend-track"><i style="height:${(count / 7) * 100}%"></i></span>
      <small>${shortD(date)}</small></div>`);
    return `<section class="card trend-card">
      <div class="dash-card-head"><h2>Training trend</h2><small>Last 8 weeks</small></div>
      <div class="trend-grid" aria-label="Training days per week">${cells.join("")}</div>
    </section>`;
  }

  function milestoneHistory(activity) {
    const goals = milestones(activity);
    const count = goals.filter(goal => goal.value >= goal.goal).length;
    return `<section class="milestone-section" id="milestones" tabindex="-1">
      <div class="section-h"><h2>Milestones</h2><span class="meta">${count}/${goals.length} earned</span></div>
      <div class="milestone-grid">${goals.map(goal => {
        const earned = goal.value >= goal.goal;
        return `<article class="card milestone-card${earned ? " earned" : ""}">
          <div class="milestone-head"><span class="milestone-icon">${svg(ICONS[goal.icon])}</span>
            ${earned ? '<span class="milestone-badge">Earned</span>' : ""}</div>
          <h3>${goal.name}</h3><p>${Math.min(goal.value, goal.goal)}/${goal.goal} ${goal.unit}</p>
          ${milestoneProgress(goal)}
        </article>`;
      }).join("")}</div>
    </section>`;
  }

  function kcalLabel(kcal) {
    if (kcal == null) return "—";
    return kcal < 1 ? "&lt;1 kcal" : `≈${Math.round(kcal)} kcal`;
  }
  function shortFocus(f) {
    if (typeof f !== "string") return "Workout";
    if (/Rest/i.test(f)) return "Rest";
    if (/Push/i.test(f)) return "Push"; if (/Pull/i.test(f)) return "Pull";
    if (/Legs|Lower/i.test(f)) return "Legs"; if (/Upper/i.test(f)) return "Upper";
    if (/Full[-\s]*Body/i.test(f)) return "Full Body"; if (/Cardio|Endurance|Intervals/i.test(f)) return "Cardio";
    return f.split(/[—+,]/)[0].trim();
  }
  function catColorFor(day) {
    if (day.rest) return "var(--label3)";
    const map = { Push: "var(--blue)", Upper: "var(--blue)", Pull: "var(--green)", Legs: "var(--orange)", Lower: "var(--orange)", "Full Body": "var(--purple)", Cardio: "var(--pink)" };
    return map[shortFocus(day.focus)] || "var(--blue)";
  }
  function heroCard(day, st) {
    if (day.rest) {
      return `<div class="hero" style="--cat:var(--label3)"><div class="hero-top">
        <div class="hero-l"><div class="hero-day">${day.label} · Rest</div><h1>Recovery</h1></div>
        <div class="hero-ic">${svg(ICONS.moon)}</div></div>
        <div class="hero-pills"><span class="hpill">${day.secondary || "Rest"}</span></div></div>`;
    }
    const focusTitle = day.focus.replace(/^.*?—\s*/, "").replace(/\s*,\s*/g, " · ");
    const pills = [];
    const liftingItems = st.mainTotal + day.sections.filter(s => s.kind === "core").reduce((count, s) => count + s.items.length, 0);
    if (liftingItems > 0) pills.push(`${liftingItems} ${liftingItems === 1 ? "exercise" : "exercises"}`);
    const minutes = plannedMinutes(day);
    if (minutes) pills.unshift(`${minutes} min planned`);
    else {
      day.sections.forEach(s => { if (s.kind === "core") pills.push("Core"); });
      day.sections.forEach(s => { if (s.kind === "cardio") pills.push(s.title.replace(/^Cardio\s*—\s*/, "") + (s.note ? " · " + s.note : "")); });
    }
    return `<div class="hero" style="--cat:${catColorFor(day)}">
      <div class="hero-top">
        <div class="hero-l">
          <div class="hero-day">${day.label}</div>
          <h1>${focusTitle}</h1>
        </div>
        <div class="hero-ic workout-hero-icon">${svg(ICONS.today)}</div>
      </div>
      <div class="hero-pills">${pills.map(p => `<span class="hpill">${p}</span>`).join("")}<span class="hpill hpill-stat">${st.setsD}/${st.setsT} logged</span></div>
    </div>`;
  }

  function exerciseTags(it, p, id) {
    const tags = [];
    if (it.sets) {
      const remaining = Math.max(0, it.sets - setsDone(p, id));
      tags.push(`<span class="tag">${it.sets} × ${it.reps || ""}</span>`);
      tags.push(`<span class="tag reps">${remaining ? remaining + " sets left" : "All sets logged"}</span>`);
      if (!isTimedSet(it) && isPR(it.name, selectedDate, p, id)) tags.push(`<span class="tag pr">${svg(ICONS.trophy)} PR</span>`);
    } else if (it.reps) {
      tags.push(`<span class="tag">${it.reps}</span>`);
    }
    return tags.join("");
  }

  function energyBadge(sec, it, p, id, bodyWeight) {
    const kcal = exerciseEnergy(sec, it, p, id, bodyWeight);
    return kcal == null ? "" : `<span class="exercise-energy" title="Estimated active calories">${kcalLabel(kcal)}</span>`;
  }

  function exCard(sec, id, it, p, bodyWeight) {
    const gif = gifFor(it.name);
    const done = itemDone(p, { it, id });
    const esc = encodeURIComponent(it.name).replaceAll("'", "%27");
    const thumb = gif
      ? `<img src="${escapeAttr(gif)}" alt="" loading="lazy" onerror="GD.gifErr(this,'${esc}')">`
      : it.sets ? `<button class="addgif" onclick="GD.addGif('${esc}')">${svg(ICONS.plus)}<span>Add GIF</span></button>` : "";

    let body = "";
    const bodyweight = sec.kind === "bodyweight";
    if (it.sets) {
      const timed = isTimedSet(it), last = timed ? null : lastEntry(it.name, selectedDate);
      const amountLabel = timed ? "Seconds" : "Reps";
      const hint = (it.reps || "").match(/^\d+/)?.[0] || "";
      const rows = loadsFor(p, id, it.sets).map((set, index) => `<div class="setrow${set.done ? " done" : ""}">
        <span class="setno">${index + 1}</span>
        ${bodyweight ? "" : `<input class="setw" type="number" min="0" step="any" inputmode="decimal" aria-label="Set ${index + 1} weight in kg" value="${positive(set.w) || (set.w === 0 ? 0 : "")}" placeholder="—" onchange="GD.logSet('${id}',${index},'w',this.value)" onfocus="this.select()">`}
        <input class="setr" type="number" min="0" step="any" inputmode="numeric" aria-label="Set ${index + 1} ${amountLabel.toLowerCase()}" value="${positive(set.reps) || ""}" placeholder="${hint}" onchange="GD.logSet('${id}',${index},'reps',this.value)" onfocus="this.select()">
        <button class="setdone" aria-label="Set ${index + 1} done" aria-pressed="${!!set.done}" onclick="GD.toggleSet('${id}',${index})">${svg(ICONS.check)}</button>
      </div>`).join("");
      body = `${last ? `<div class="exsub"><span class="lasttime">Last: ${last.top.w ? last.top.w + " kg × " : ""}${last.top.reps} · ${shortD(last.date)}</span></div>` : ""}
        <div class="set-columns" aria-hidden="true"><span>Set</span>${bodyweight ? "" : "<span>Weight (kg)</span>"}<span>${amountLabel}</span><span>Done</span></div>
        <div class="setlog">${rows}</div>`;
    }

    const howBtn = (howtoFor(it.name) || gif) ? `<button class="howto-btn" onclick="GD.howto('${esc}')">How to</button>` : "";
    const progBtn = it.sets && !bodyweight && !isTimedSet(it) ? `<button class="howto-btn" onclick="GD.exHistorySheet('${esc}')">Progress</button>` : "";
    const duration = !it.sets && sec.kind !== "rest" ? `<label class="duration-field"><input type="number" min="0" step="any" inputmode="decimal" aria-label="${it.name} minutes" placeholder="${it.minutes || "—"}" value="${positive(p.minutes?.[id]) || ""}" onchange="GD.logMinutes('${id}',this.value)"> min</label>` : "";
    const doneBtn = !it.sets ? `<button class="donebtn${done ? " on" : ""}" aria-pressed="${done}" onclick="GD.toggleDone('${id}')">${done ? svg(ICONS.check) + " Done" : "Mark done"}</button>` : "";

    return `<article class="ex${done ? " done" : ""}" data-exercise="${id}">
      <div class="ex-head">
        ${thumb ? `<div class="ex-thumb">${thumb}</div>` : ""}
        <div class="ex-meta">
          <h3 class="ex-name">${it.name}</h3>
          <div class="ex-tags">${exerciseTags(it, p, id)}</div>
          ${it.rest ? `<div class="ex-note">Rest ${it.rest} between sets</div>` : ""}
          ${it.note ? `<div class="ex-note">${it.note}</div>` : ""}
        </div>
      </div>
      ${body ? `<div class="ex-log${bodyweight ? " bodyweight" : ""}">${body}</div>` : ""}
      <div class="ex-foot">${howBtn}${progBtn}<span class="energy-slot">${energyBadge(sec, it, p, id, bodyWeight)}</span><span class="spacer"></span>${duration}${doneBtn}</div>
    </article>`;
  }

  function refreshWorkout(id) {
    const date = selectedDate, log = getLog(date), p = prog(date);
    const st = dayStatus(date), bodyWeight = bodyWeightFor(date), { it, sec } = currentItem(id);
    $("#workoutHero").innerHTML = heroCard(st.day, st);
    $("#homeOverview").innerHTML = homeOverview(date, log, st, bodyWeight);
    $("#streakCount").textContent = computeStreak();
    const card = $(`[data-exercise="${id}"]`);
    card.classList.toggle("done", itemDone(p, { it, id }));
    $(".ex-tags", card).innerHTML = exerciseTags(it, p, id);
    $(".energy-slot", card).innerHTML = energyBadge(sec, it, p, id, bodyWeight);
    card.querySelectorAll(".setrow").forEach((row, index) => {
      const done = !!p.loads?.[id]?.[index]?.done;
      row.classList.toggle("done", done);
      $(".setdone", row).setAttribute("aria-pressed", done);
    });
  }

  function escapeAttr(value) {
    return String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  }

  /* ---------- MACROS ---------- */
  function viewMacros() {
    const n = getLog(selectedDate).nutrition;
    return dateBarHTML() + `<div id="macroSummary" aria-live="polite">${macroSummaryCard(n)}</div>
      <div class="section-h"><h2>${selectedDate === todayKey() ? "Today's intake" : "Intake"}</h2></div>
      <div class="macro-grid">${Object.keys(NUTRIENTS).map(k => macroCard(k, positive(n[k]))).join("")}</div>`;
  }

  function macroEval(k, val) {
    const { unit } = NUTRIENTS[k], { goal, max } = targetFor(k);
    if (!goal) return { cls: "unset", txt: "Target not set", pct: null };
    const pct = val >= goal ? 100 : Math.min(99, Math.round(val / goal * 100));
    if (max && val > max) return { cls: "bad", txt: `${round(val - max)} ${unit} above range`, pct };
    if (val >= goal) return { cls: "good", txt: "Target met", pct };
    return { cls: "warn", txt: `${round(goal - val)} ${unit} to go`, pct };
  }

  function macroSummary(n) {
    const results = Object.keys(NUTRIENTS).map(k => macroEval(k, positive(n?.[k]))).filter(e => e.pct !== null);
    const count = results.length;
    const total = results.reduce((sum, e) => sum + e.pct, 0);
    const pct = count ? (total === 100 * count ? 100 : Math.min(99, Math.round(total / count))) : 0;
    return { count, pct, met: results.filter(e => e.cls === "good").length };
  }

  function macroSummaryCard(n) {
    const { count, pct, met } = macroSummary(n);
    return `<section class="card ringcard macro-summary">
      ${ringSVG(pct, { size: 78, sw: 7, color: "var(--blue)", center: count ? `<b>${pct}%</b>` : "<b>—</b>" })}
      <div class="ringcard-txt"><h1>Macro progress</h1>
        <p class="muted small">${count ? `${met} of ${count} targets met · averaged across your targets` : "Set daily targets to track progress."}</p>
        ${count ? "" : `<button class="text-action" onclick="GD.go('plan')">Set targets</button>`}
      </div>
    </section>`;
  }

  function macroBar(k, result) {
    const color = result.cls === "good" ? "f-good" : result.cls === "bad" ? "f-bad" : "f-progress";
    return `<div class="bar"${result.pct === null ? ' aria-hidden="true"' : ` role="progressbar" aria-label="${NUTRIENTS[k].name} target progress" aria-valuenow="${result.pct}"`}><i class="${color}" style="width:${result.pct ?? 0}%"></i></div>`;
  }

  function macroMetrics(k, val) {
    const { name, unit } = NUTRIENTS[k], { goal, max } = targetFor(k), result = macroEval(k, val);
    return `<div class="macro-top"><h3 class="macro-name">${name}</h3><span class="macro-percent">${result.pct === null ? "—" : result.pct + "%"}</span></div>
      <div class="macro-val"><b>${round(val)}</b> ${unit}${goal ? ` / ${goal}${max && max !== goal ? "–" + max : ""} ${unit}` : ""}</div>
      ${macroBar(k, result)}
      <div class="macro-status s-${result.cls}">${result.txt}</div>`;
  }

  function macroCard(k, val) {
    const { name, unit, step } = NUTRIENTS[k];
    return `<section class="card macro" data-macro="${k}">
      <div class="macro-metrics">${macroMetrics(k, val)}</div>
      <div class="stepper">
        <button aria-label="Subtract ${step} ${unit} from ${name}" onclick="GD.macro('${k}',-1)">−</button>
        <input aria-label="${name} consumed in ${unit}" type="number" min="0" step="any" inputmode="decimal" value="${round(val)}" onchange="GD.macroSet('${k}',this.value)">
        <button aria-label="Add ${step} ${unit} to ${name}" onclick="GD.macro('${k}',1)">+</button>
      </div>
    </section>`;
  }

  function round(x) { return Math.round(x * 100) / 100; }

  /* ---------- HISTORY ---------- */
  function monthlyAverages(year, month) {
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const keys = Object.keys(NUTRIENTS), sums = {}; keys.forEach(k => sums[k] = 0);
    let count = 0;
    for (let d = 1; d <= daysInMonth; d++) {
      const date = fmt(new Date(year, month, d));
      if (parseKey(date) > parseKey(todayKey())) break;
      const log = state.logs[date];
      if (log?.nutrition && keys.some(k => positive(log.nutrition[k]))) {
        count++; keys.forEach(k => sums[k] += +log.nutrition[k] || 0);
      }
    }
    const macros = {};
    keys.forEach(k => {
      const avg = count ? sums[k] / count : 0;
      macros[k] = { avg: k === "water" ? round(avg) : Math.round(avg), result: macroEval(k, avg) };
    });
    return { count, macros };
  }
  function viewHistory() {
    const year = calMonth.getFullYear(), month = calMonth.getMonth();
    const now = new Date();
    const isCurMonth = year === now.getFullYear() && month === now.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const startOffset = (new Date(year, month, 1).getDay() + 6) % 7; // Monday-first

    const activity = trainingLog();
    let trained = 0, macroDays = 0;
    for (let d = 1; d <= daysInMonth; d++) {
      const date = fmt(new Date(year, month, d));
      if (parseKey(date) > parseKey(todayKey())) break;
      if (activity.days.has(date)) trained++;
      const log = state.logs[date];
      if (log && log.nutrition && +log.nutrition.calories > 0) macroDays++;
    }
    const streak = computeStreak();

    let html = `<div class="statgrid">
      <div class="stat"><div class="n">${streak}<span class="stat-flame">${svg(ICONS.flame, true)}</span></div><div class="l">Day streak</div></div>
      <div class="stat"><div class="n">${trained}</div><div class="l">Trained</div></div>
      <div class="stat"><div class="n">${macroDays}</div><div class="l">Macros logged</div></div>
    </div>`;

    html += trainingTrend(activity);
    html += `<div class="section-h"><h2>Activity calendar</h2></div><div class="month-nav">
      <button aria-label="Previous month" onclick="GD.shiftMonth(-1)">${svg(ICONS.chevL)}</button>
      <div class="month-title">${MONTHS_FULL[month]} ${year}</div>
      <button aria-label="Next month"${isCurMonth ? " disabled" : ""} onclick="GD.shiftMonth(1)">${svg(ICONS.chevR)}</button>
    </div>`;

    // calendar grid (Monday-first)
    html += `<div class="cal"><div class="cal-head">${["M", "T", "W", "T", "F", "S", "S"].map(x => `<span>${x}</span>`).join("")}</div><div class="cal-grid">`;
    for (let i = 0; i < startOffset; i++) html += `<span class="cal-day blank"></span>`;
    for (let d = 1; d <= daysInMonth; d++) {
      const date = fmt(new Date(year, month, d));
      const isToday = date === todayKey();
      const future = parseKey(date) > parseKey(todayKey());
      if (future) {
        html += `<span class="cal-day st-future"><span class="cal-rings">${dayRings(0, 0, { wcol: "var(--track)", mcol: "var(--track)" })}</span><span class="cal-num">${d}</span></span>`;
        continue;
      }
      const st = dayStatus(date, true), day = st.day;
      const log = state.logs[date], n = (log && log.nutrition) || {};
      const wpct = day.rest ? (st.status === "rest" ? 100 : 0) : Math.round(st.ratio * 100);
      const mpct = macroSummary(n).pct;
      const wcol = day.rest ? "var(--label3)" : "var(--green)";
      html += `<button class="cal-day${isToday ? " is-today" : ""}" onclick="GD.dayDetail('${date}')">
        <span class="cal-rings">${dayRings(wpct, mpct, { wcol })}</span>
        <span class="cal-num">${d}</span>
      </button>`;
    }
    html += `</div>
      <div class="cal-legend">
        <span><i class="lg-ring lg-ring-w"></i>Workout</span>
        <span><i class="lg-ring lg-ring-m"></i>Macros</span>
        <span class="cal-legend-note">rings fill with % completed</span>
      </div></div>`;

    html += `<p class="muted small" style="text-align:center;margin:14px 6px 8px;line-height:1.5">Tap any day for its workout % and macros %.</p>`;

    // monthly averages vs targets
    const avg = monthlyAverages(year, month);
    if (avg.count > 0) {
      html += `<div class="section-h"><h2>Monthly averages</h2><span class="meta">${avg.count} logged ${avg.count === 1 ? "day" : "days"}</span></div>`;
      html += `<div class="card">`;
      Object.keys(NUTRIENTS).forEach(k => {
        const { name, unit } = NUTRIENTS[k], { avg: value, result } = avg.macros[k];
        html += `<div class="avg-row">
          <div class="avg-top"><span class="avg-name">${name}</span><span class="avg-pct s-${result.cls}">${result.pct === null ? "No target" : result.pct + "% of goal"}</span></div>
          ${macroBar(k, result)}
          <div class="avg-foot">Average ${value} ${unit}</div>
        </div>`;
      });
      html += `</div>`;
    }
    return html + milestoneHistory(activity);
  }

  /* ---------- PLAN ---------- */
  function athleticPlanCard(date, schedule) {
    const program = athleticProgramAt(date);
    const plan = window.ATHLETIC_PROGRAM;
    const phase = plan.phaseFor(program.week);
    const storedStart = state.profile.athleticProgram?.start;
    const start = validDateKey(storedStart) ? storedStart : date;
    const volume = Object.entries(plan.volume(schedule));
    return `<div class="section-h"><h2>26-week program</h2><span class="meta">Month ${phase.month}</span></div>
      <div class="card program-card">
        <h3>Week ${program.week} of 26</h3>
        <p class="muted small">${phase.objective}</p>
        <dl class="program-targets">
          <div><dt>Cardio per week</dt><dd>${phase.cardio} min</dd></div>
          <div><dt>Daily steps</dt><dd>${phase.steps.toLocaleString()}</dd></div>
          <div><dt>Reps in reserve</dt><dd>${program.deload ? "4+" : phase.rir}</dd></div>
        </dl>
        <label class="program-field">Program start <input type="date" value="${start}" max="${date}" onchange="GD.setProgramStart(this.value)"></label>
        <label class="program-field">Lifting split
          <select aria-label="Athletic lifting split" onchange="GD.setProgramSplit(this.value==='six')"${program.week < 9 ? " disabled" : ""}>
            <option value="five"${program.six ? "" : " selected"}>Five days</option>
            <option value="six"${program.six ? " selected" : ""}>Six days</option>
          </select>
        </label>
        ${program.week < 9 ? '<p class="muted small">The six-day option unlocks in week 9.</p>' : ""}
        <label class="program-deload"><input type="checkbox" onchange="GD.setProgramDeload(this.checked)"${program.deload ? " checked" : ""}> Deload this week</label>
      </div>
      <details class="card progression-card">
        <summary>Cardio, recovery, and weekly sets</summary>
        <p>Walk or cycle at a pace you can talk at. Lift first on combined days. If you start midweek, choose Push as your first session or take a 10-minute brisk walk after that day’s workout. Use separate brisk walks to reach the weekly target.</p>
        <p>If performance drops across two comparable sessions, or soreness or sleep worsens, stay on five days and consider a deload. Use about half the sets and keep four or more reps in reserve for a week.</p>
        ${phase.month >= 4 ? '<p>Optional: try controlled intervals in place of one cardio block, or add one short skill drill when fresh. Choose carries, assisted pull-ups, push-ups, skipping, mobility, or two sets of three low jumps with soft landings.</p>' : ""}
        <p>Planned working sets by main muscle group. Pressing and pulling also train the arms.</p>
        <dl class="program-volume">${volume.map(([group, sets]) => `<div><dt>${group}</dt><dd>${sets}</dd></div>`).join("")}</dl>
      </details>`;
  }

  function viewPlan() {
    const TP = tmpl(curGoal()), athletic = curGoal() === "athletic";
    const date = todayKey(), schedule = schedFor(null, date);
    const maxMinutes = Math.max(...Object.values(schedule).map(plannedMinutes));
    let html = `<div class="hero" style="--cat:var(--purple)">
      <div class="hero-top">
        <div class="hero-l">
          <div class="hero-day">Your plan</div>
          <h1>${TP.name}</h1>
        </div>
        <div class="hero-ic">${svg(ICONS[TP.icon] || ICONS.today)}</div>
      </div>
      <p class="hero-goal">${TP.blurb}</p>
    </div>`;

    // profile
    const pf = state.profile, w = latestWeight(), b = bmi();
    html += `<div class="section-h"><h2>Profile</h2></div>`;
    html += `<div class="card profile-card">
      <div class="pf-row"><span class="pf-k">Goal</span>
        <div class="splitselect pf-select">
          <span class="splitselect-ic">${svg(ICONS.today)}</span>
          <select aria-label="Goal" onchange="GD.setGoal(this.value)">${window.TEMPLATE_ORDER.map(k => `<option value="${k}"${curGoal() === k ? " selected" : ""}>${window.TEMPLATES[k].name}</option>`).join("")}</select>
          <span class="splitselect-chev">${svg(ICONS.chevD)}</span>
        </div>
      </div>
      <div class="pf-grid">
        <div class="pf-stat"><div class="pf-n">${w != null ? w : "—"}<i>kg</i></div><div class="pf-l">Weight</div></div>
        <div class="pf-stat"><div class="pf-n">${pf.heightCm ? pf.heightCm : "—"}<i>cm</i></div><div class="pf-l">Height</div></div>
        <div class="pf-stat"><div class="pf-n">${b != null ? b : "—"}</div><div class="pf-l">BMI</div></div>
      </div>
      <div class="pf-edit">
        <label class="pf-h">Height<input type="number" inputmode="numeric" value="${pf.heightCm || ""}" placeholder="cm" onchange="GD.setHeight(this.value)"></label>
        <button class="btn pf-logw" onclick="GD.logWeight()">${svg(ICONS.plus)} Log weight</button>
      </div>
      ${weightTrendHTML()}
    </div>`;

    if (athletic) html += athleticPlanCard(date, schedule);

    html += `<div class="section-h"><h2>Weekly schedule</h2><span class="meta">${maxMinutes} min max</span></div>
      <div class="card week-card">
        <ol class="week-list">${Object.values(schedule).map(day => `<li>
          <span class="week-day">${day.label.slice(0, 3)}</span>
          <span class="week-workout">${day.focus}</span>
          <span class="week-duration">${day.rest ? "Off" : plannedMinutes(day) + " min"}</span>
        </li>`).join("")}</ol>
      </div>
      <details class="card progression-card">
        <summary>How to progress</summary>
        <p>${TP.progression}</p>
        <p>${athletic ? "Rest 2–3 minutes on compound lifts and 1–2 minutes on isolation work. When every set hits the top of its rep range at the prescribed reps in reserve, add the smallest available weight." : "Rest 90–120 seconds on main lifts and 60–90 seconds on smaller movements. At the top of the rep range with two clean reps left, add the smallest available weight."} For holds, build toward the top of the time range.</p>
        <p>Warm-up, rests, and transitions count toward the session. Keep any shared machine or station to 15–20 minutes. If the block runs out, skip the last accessory set and move on.</p>
      </details>`;

    html += `<div class="section-h"><h2>Daily targets</h2></div>
      <p class="muted small target-help">Enter a goal for any metric you want to track. Add an optional upper limit to track a range.</p>
      <div class="card tgt-card">`;
    Object.keys(NUTRIENTS).forEach(k => {
      const { name, unit } = NUTRIENTS[k], { goal, max } = targetFor(k);
      html += `<div class="tgt-row">
        <span class="tgt-name">${name}</span>
        <span class="tgt-inputs">
          <input type="number" min="0" step="any" inputmode="decimal" value="${goal || ""}" placeholder="Goal" aria-label="${name} goal" onchange="GD.setTarget('${k}','min',this.value)">
          <span class="tgt-dash">–</span>
          <input type="number" min="0" step="any" inputmode="decimal" value="${max || ""}" placeholder="Max" aria-label="${name} maximum" onchange="GD.setTarget('${k}','max',this.value)">
          <span class="tgt-unit">${unit}</span>
        </span>
      </div>`;
    });
    html += `</div><div class="btnrow"><button class="btn" onclick="GD.resetTargets()">Clear targets</button></div>`;

    // reminders
    const r = state.reminders;
    html += `<div class="section-h"><h2>Reminders</h2></div>`;
    html += `<div class="card rem-card">
      <div class="rem-row"><div class="rem-txt"><div class="rem-t">Workout nudge</div><div class="rem-s">~6pm if you haven't trained</div></div>${switchHTML(r.workout, "GD.toggleReminder('workout')")}</div>
      <div class="rem-row"><div class="rem-txt"><div class="rem-t">Log macros</div><div class="rem-s">~8pm if meals aren't logged</div></div>${switchHTML(r.macros, "GD.toggleReminder('macros')")}</div>
      <div class="rem-row"><div class="rem-txt"><div class="rem-t">Drink water</div><div class="rem-s">every ${r.water.every}h · ${fmtHour(r.water.start)}–${fmtHour(r.water.end)}</div></div>${switchHTML(r.water.on, "GD.toggleReminder('water')")}</div>
      ${r.water.on ? `<div class="rem-water">
        <label>Every<select onchange="GD.setWater('every',this.value)">${[1, 1.5, 2, 3, 4].map(x => `<option value="${x}"${r.water.every == x ? " selected" : ""}>${x}h</option>`).join("")}</select></label>
        <label>From<select onchange="GD.setWater('start',this.value)">${hourOpts(r.water.start)}</select></label>
        <label>To<select onchange="GD.setWater('end',this.value)">${hourOpts(r.water.end)}</select></label>
      </div>` : ""}
    </div>
    <p class="muted small" style="margin:-2px 6px 16px;line-height:1.5">Add the app to your Home Screen and allow notifications. Reminders fire while the app is open — iOS can't run them in the background without a server.</p>`;

    // appearance
    const theme = localStorage.getItem("gymdiary_theme") || "dark";
    html += `<div class="section-h"><h2>Appearance</h2></div>
      <div class="segmented">${["auto", "light", "dark"].map(o =>
        `<button class="seg${theme === o ? " on" : ""}" onclick="GD.setTheme('${o}')">${o[0].toUpperCase() + o.slice(1)}</button>`).join("")}</div>`;

    // data
    html += `<div class="section-h"><h2>Your data</h2></div>`;
    html += `
      <p class="muted small" style="margin:0 6px 10px;line-height:1.5">Everything is saved on this device. Export a backup or a CSV for spreadsheets.</p>
      <div class="btnrow">
        <button class="btn" onclick="GD.exportData()">${svg(ICONS.download)} Backup</button>
        <button class="btn" onclick="GD.exportCSV()">${svg(ICONS.download2)} CSV</button>
        <button class="btn" onclick="GD.importData()">${svg(ICONS.upload)} Import</button>
      </div>
      <div class="btnrow"><button class="btn danger" onclick="GD.reset()">${svg(ICONS.trash)} Reset all data</button></div>
      <input type="file" id="importFile" accept="application/json" style="display:none">
      <div style="height:10px"></div>`;
    return html;
  }
  /* ---------- actions ---------- */
  const GD = {
    focusWorkout() {
      $("#workoutHero").scrollIntoView({ block: "start" });
      $("#workoutHero h1").setAttribute("tabindex", "-1");
      $("#workoutHero h1").focus({ preventScroll: true });
    },
    showMilestones() {
      GD.go("history");
      $("#milestones").scrollIntoView({ block: "start" });
      $("#milestones").focus({ preventScroll: true });
    },
    go(t) { tab = t; render(); toTop(); },
    gotoToday() { selectedDate = todayKey(); render(); toTop(); },
    shiftMonth(delta) {
      const d = new Date(calMonth); d.setMonth(d.getMonth() + delta);
      const now = new Date();
      if (d.getFullYear() > now.getFullYear() || (d.getFullYear() === now.getFullYear() && d.getMonth() > now.getMonth())) return;
      calMonth = d; render();
    },
    setTheme(pref) { localStorage.setItem("gymdiary_theme", pref); applyTheme(); render(); },
    setProgramStart(value) {
      if (!validDateKey(value) || value > todayKey()) { render(); return; }
      const plan = ensureAthleticProgram();
      plan.start = value;
      delete plan.deloadWeek;
      save(); render();
    },
    setProgramSplit(six) {
      if (athleticProgramAt(todayKey()).week < 9) return;
      ensureAthleticProgram().six = six;
      save(); render();
    },
    setProgramDeload(enabled) {
      const plan = ensureAthleticProgram();
      if (enabled) plan.deloadWeek = athleticProgramAt(todayKey()).week;
      else delete plan.deloadWeek;
      save(); render();
    },
    pickGoal(k) { onbGoal = k; render(); },
    onb(f, v) { if (f === "h") onbH = v; else onbW = v; },
    finishOnboarding() {
      const h = parseFloat(($("#onbHeight") || {}).value || onbH);
      const w = parseFloat(($("#onbWeight") || {}).value || onbW);
      if (!onbGoal) { toast("Pick a goal first"); return; }
      state.profile = { goal: onbGoal, heightCm: positive(h) || null, startDate: todayKey() };
      if (onbGoal === "athletic") ensureAthleticProgram();
      if (positive(w)) state.weights[todayKey()] = w;
      save(); render(); toTop();
    },
    setGoal(k) {
      if (!state.profile) return;
      state.profile.goal = k;
      if (k === "athletic") ensureAthleticProgram();
      const date = todayKey(), log = state.logs[date];
      if (log && !hasWorkoutEntries(log) && log.goal !== k) useCurrentSchedule(log, date, k);
      save(); render();
      toast(window.TEMPLATES[k].name + " selected");
    },
    setHeight(v) { if (state.profile) { state.profile.heightCm = positive(v) || null; save(); render(); } },
    logWeight(forSelectedDate = false) {
      const date = forSelectedDate ? selectedDate : todayKey();
      const value = prompt(`Body weight (kg) for ${shortD(date)}:`, bodyWeightFor(date) || "");
      const kg = positive(value);
      if (kg) { state.weights[date] = kg; save(); render(); toast("Weight logged"); }
    },
    setTarget(k, field, val) {
      const current = targetFor(k), value = positive(val);
      if (field === "min") {
        state.targets[k] = value ? { min: value, max: current.max ? Math.max(value, current.max) : 0 } : {};
      } else if (current.goal) {
        state.targets[k] = { min: current.goal, max: value ? Math.max(current.goal, value) : 0 };
      } else {
        state.targets[k] = { min: value };
      }
      save();
      const next = targetFor(k);
      $(`[aria-label="${NUTRIENTS[k].name} goal"]`).value = next.goal || "";
      $(`[aria-label="${NUTRIENTS[k].name} maximum"]`).value = next.max || "";
    },
    resetTargets() {
      if (confirm("Clear your daily nutrition targets?")) {
        state.targets = {}; save(); render();
      }
    },
    pickDay(dk) { getLog(selectedDate).dayKey = dk; save(); render(); /* keep scroll */ },
    openCurrentWorkout() {
      openCurrentWorkout(getLog(selectedDate), selectedDate);
      save(); render(); toTop();
    },
    openSavedWorkout(index) {
      switchWorkout(getLog(selectedDate), index);
      save(); render(); toTop();
    },
    shiftDate(delta) {
      const d = parseKey(selectedDate); d.setDate(d.getDate() + delta);
      const k = fmt(d);
      if (parseKey(k) > parseKey(todayKey())) return; // no future
      selectedDate = k; render(); toTop();
    },
    setDate(val) {
      if (!val) return;
      if (parseKey(val) > parseKey(todayKey())) val = todayKey();
      selectedDate = val; render(); toTop();
    },
    edit(date) { selectedDate = date; tab = "today"; render(); toTop(); },
    logSet(id, index, field, val) {
      const cell = editableSet(id, index);
      cell[field] = val === "" ? "" : positive(val);
      if (field === "reps") cell.done = cell.reps > 0;
      save();
      refreshWorkout(id);
    },
    toggleSet(id, index) {
      const cell = editableSet(id, index);
      cell.done = !cell.done;
      if (cell.done && !positive(cell.reps)) {
        const { it } = currentItem(id);
        cell.reps = +(it.reps || "").match(/^\d+/)?.[0] || 1;
        $(`[data-exercise="${id}"]`).querySelectorAll(".setr")[index].value = cell.reps;
      }
      save();
      refreshWorkout(id);
    },
    logMinutes(id, val) {
      const p = prog(selectedDate);
      if (!p.minutes) p.minutes = {};
      p.minutes[id] = positive(val);
      save();
      refreshWorkout(id);
    },
    toggleDone(id) {
      const p = prog(selectedDate);
      if (!p.done) p.done = {};
      p.done[id] = !p.done[id];
      save(); render();
    },
    energyInfo() {
      showSheet(`<div class="grab"></div><h3>Active calories</h3>
        <p class="muted">A rough estimate based on your logged body weight, completed sets, reps and lifted weight, or the minutes you enter for timed activity.</p>
        <p class="muted">The estimate assumes about 3 seconds per rep. It includes logged exercise time and excludes rest between sets. The numbers do not change your nutrition targets.</p>
        <button class="closebtn" onclick="GD.closeModal()">Close</button>`);
    },
    exHistorySheet(esc) {
      const name = decodeURIComponent(esc), h = exHistory(name);
      let body = `<div class="grab"></div><h3>${name}</h3>`;
      if (!h.length) {
        body += `<p class="muted">No logged sets yet. Enter weight × reps on this exercise and your progress will chart here.</p>`;
      } else {
        const best = h.reduce((m, x) => x.top.e > m.top.e ? x : m, h[0]);
        body += `<div class="dd-rings" style="gap:10px">
          <div class="dd-ring"><div class="pf-n">${Math.round(best.top.w)}<i>kg</i></div><div class="pf-l">Best · ${best.top.reps} reps</div></div>
          <div class="dd-ring"><div class="pf-n">${h.length}</div><div class="pf-l">Sessions</div></div>
        </div>`;
        body += chartHTML(h);
        body += `<div class="exh-list">${h.slice(-8).reverse().map(x => `<div class="exh-row"><span>${shortD(x.date)}</span><b>${x.top.w ? x.top.w + "kg × " : ""}${x.top.reps}</b><span class="muted">vol ${Math.round(x.vol)}</span></div>`).join("")}</div>`;
      }
      body += `<button class="closebtn" onclick="GD.closeModal()">Close</button>`;
      showSheet(body);
    },
    exportCSV() {
      const rows = [["date", "goal", "workout", "section", "exercise", "set", "weight_kg", "reps", "calories", "protein_g", "carbs_g", "fats_g", "water_l"]];
      for (const date of Object.keys(state.logs).sort()) {
        const log = state.logs[date];
        for (const workout of workoutsFor(log)) {
          const schedule = schedFor(workout);
          for (const [key, progress] of Object.entries(workout.progress || {})) {
            const day = schedule[key];
            if (!day || !progress.loads) continue;
            for (const { id, sec, it } of trackableItems(day, progress)) {
              (progress.loads[id] || []).forEach((set, index) => {
                if (set?.done) rows.push([date, workout.goal || "", day.label, sec.title, it.name, index + 1, set.w || "", set.reps || "", "", "", "", "", ""]);
              });
            }
          }
        }
        const n = log.nutrition || {};
        if (Object.values(n).some(Boolean)) {
          const workout = loggedWorkout(log);
          const day = schedFor(workout)[workout.dayKey];
          rows.push([date, workout.goal || "", day?.label || "", "Nutrition", "", "", "", "", n.calories || "", n.protein || "", n.carbs || "", n.fats || "", n.water || ""]);
        }
      }
      const csv = rows.map(r => r.map(c => { const v = "" + c; return /[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v; }).join(",")).join("\n");
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
      a.download = `gym-diary-${todayKey()}.csv`; a.click(); URL.revokeObjectURL(a.href); toast("CSV exported");
    },
    toggleReminder(key) {
      const r = state.reminders;
      const willEnable = key === "water" ? !r.water.on : !r[key];
      const finish = () => {
        if (key === "water") r.water.on = !r.water.on; else r[key] = !r[key];
        save(); render();
        if (willEnable && "Notification" in window && Notification.permission !== "granted") toast("Allow notifications to get reminders");
      };
      if (willEnable && "Notification" in window && Notification.permission === "default") Notification.requestPermission().then(finish);
      else finish();
    },
    setWater(field, val) { state.reminders.water[field] = +val; save(); render(); },
    macro(k, dir) {
      const n = getLog(selectedDate).nutrition;
      GD.macroSet(k, positive(n[k]) + dir * NUTRIENTS[k].step);
    },
    macroSet(k, val) {
      const n = getLog(selectedDate).nutrition;
      n[k] = round(positive(val));
      save();
      const card = $(`[data-macro="${k}"]`);
      $(".macro-metrics", card).innerHTML = macroMetrics(k, n[k]);
      $("input", card).value = n[k];
      $("#macroSummary").innerHTML = macroSummaryCard(n);
    },
    addGif(esc) {
      const name = decodeURIComponent(esc);
      const url = prompt(`Paste a GIF/image URL for:\n"${name}"\n\n(Right-click any exercise gif online → Copy image address)`, state.customGifs[name] || "");
      if (url && /^https?:\/\//.test(url.trim())) { state.customGifs[name] = url.trim(); save(); render(); toast("GIF added ✓"); }
      else if (url !== null && url.trim() !== "") alert("Please paste a full http(s):// link.");
    },
    gifErr(img, esc) {
      img.parentElement.innerHTML = `<button class="addgif" onclick="GD.addGif('${esc}')">${svg(ICONS.plus)}<span>Add GIF</span></button>`;
    },
    howto(esc) {
      const name = decodeURIComponent(esc);
      const gif = gifFor(name), steps = howtoFor(name);
      const body = `<div class="grab"></div><h3>${name}</h3>` +
        (gif ? `<img class="gifbig" src="${escapeAttr(gif)}" alt="${name}" onerror="this.style.display='none'">` : "") +
        (steps ? `<ol>${steps.map(s => `<li>${s}</li>`).join("")}</ol>`
               : `<p class="muted">No step-by-step guide stored for this one yet. ${gif ? "" : "Add a GIF link from the card and search the movement name on YouTube."}</p>`) +
        `<button class="closebtn" onclick="GD.closeModal()">Close</button>`;
      showSheet(body);
    },
    dayDetail(date) {
      const st = dayStatus(date, true), day = st.day;
      const dt = parseKey(date);
      const log = state.logs[date], n = (log && log.nutrition) || {};
      const isToday = date === todayKey();
      const wpct = day.rest ? 0 : Math.round(st.ratio * 100);
      const { count, pct: mpct, met } = macroSummary(n);
      const cat = catColorFor(day);
      const macroRows = Object.keys(NUTRIENTS).map(k => {
        const { name, unit } = NUTRIENTS[k], val = positive(n[k]), result = macroEval(k, val);
        return `<div class="dd-macro"><span class="dd-mname">${name}</span>
          ${macroBar(k, result)}
          <span class="dd-mval">${result.pct === null ? `${round(val)} ${unit}` : result.pct + "%"}</span></div>`;
      }).join("");
      const body = `<div class="grab"></div>
        <h3>${DOW[dt.getDay()]}, ${dt.getDate()} ${MONTHS_FULL[dt.getMonth()]}</h3>
        <div class="dd-sub">${day.label} · ${day.rest ? "Rest day" : day.focus}</div>
        <div class="dd-rings">
          <div class="dd-ring">${ringSVG(wpct, { size: 92, sw: 9, color: cat, center: `<b>${wpct}</b><i>%</i>` })}<div class="dd-rlabel">Workout<span>${day.rest ? "Rest" : st.done + "/" + st.total + " done"}</span></div></div>
          <div class="dd-ring">${ringSVG(mpct, { size: 92, sw: 9, color: "var(--blue)", center: count ? `<b>${mpct}%</b>` : "<b>—</b>" })}<div class="dd-rlabel">Macros<span>${count ? `${met}/${count} targets met` : "No targets set"}</span></div></div>
        </div>
        <div class="dd-macros">${macroRows}</div>
        <div class="btnrow">
          <button class="btn" onclick="GD.editWorkout('${date}')">${svg(ICONS.today)} ${isToday ? "Open" : "Edit"} workout</button>
          <button class="btn" onclick="GD.editMacros('${date}')">${svg(ICONS.nutrition)} Log macros</button>
        </div>
        <button class="closebtn" onclick="GD.closeModal()">Close</button>`;
      showSheet(body);
    },
    editWorkout(date) {
      GD.closeModal();
      const log = state.logs[date], workout = loggedWorkout(log);
      if (workout && workout !== log) {
        switchWorkout(log, log.savedWorkouts.indexOf(workout));
        save();
      }
      selectedDate = date; tab = "today"; render(); toTop();
    },
    editMacros(date) { GD.closeModal(); selectedDate = date; tab = "macros"; render(); toTop(); },
    toggleTheme() {
      const resolved = document.documentElement.getAttribute("data-theme");
      GD.setTheme(resolved === "light" ? "dark" : "light");
    },
    closeModal() { const m = $("#modal"); if (m) m.classList.remove("show"); },
    exportData() {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `gym-diary-${todayKey()}.json`;
      a.click(); URL.revokeObjectURL(a.href); toast("Backup downloaded");
    },
    importData() {
      const inp = $("#importFile");
      inp.onchange = () => {
        const f = inp.files[0]; if (!f) return;
        const r = new FileReader();
        r.onload = () => {
          try { const d = JSON.parse(r.result); if (!d.logs) throw 0; state = Object.assign(blank(), d); initializeState(); save(); render(); toast("Data imported ✓"); }
          catch (e) { alert("That doesn't look like a valid backup file."); }
        };
        r.readAsText(f);
      };
      inp.click();
    },
    reset() {
      if (confirm("Delete ALL workout & nutrition history on this device? This cannot be undone.")) {
        state = blank(); initializeState(); onbGoal = null; onbH = onbW = ""; tab = "today"; selectedDate = todayKey(); save(); render(); toast("All data cleared");
      }
    },
  };
  window.GD = GD;

  /* ---------- mini progress chart ---------- */
  function chartHTML(h) {
    const data = h.slice(-10).map(x => x.top.w || 0);
    if (data.length < 2) return `<p class="muted small" style="margin:10px 2px">Log a couple more sessions to see your trend line.</p>`;
    const W = 300, H = 110, pad = 10, max = Math.max(...data), min = Math.min(...data), rng = (max - min) || 1;
    const sx = (W - 2 * pad) / (data.length - 1);
    const pts = data.map((v, i) => [pad + i * sx, H - pad - ((v - min) / rng) * (H - 2 * pad)]);
    const poly = pts.map(p => p[0].toFixed(1) + "," + p[1].toFixed(1)).join(" ");
    const dots = pts.map(p => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.2" fill="var(--blue)"/>`).join("");
    return `<div class="exh-chart"><svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block">
      <polyline fill="none" stroke="var(--blue)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" points="${poly}"/>${dots}</svg>
      <div class="exh-axis"><span>${min}kg</span><span>${max}kg</span></div></div>`;
  }

  /* ---------- reminders ---------- */
  function fmtHour(h) { h = +h; const ap = h < 12 ? "am" : "pm"; let hr = h % 12; if (hr === 0) hr = 12; return hr + ap; }
  function hourOpts(sel) { let o = ""; for (let h = 0; h < 24; h++) o += `<option value="${h}"${+sel === h ? " selected" : ""}>${fmtHour(h)}</option>`; return o; }
  function switchHTML(on, onclick) { return `<button class="sw${on ? " on" : ""}" role="switch" aria-checked="${on}" onclick="${onclick}"><span class="sw-knob"></span></button>`; }
  function notify(title, body) {
    if (!("Notification" in window) || Notification.permission !== "granted") return;
    try {
      if (navigator.serviceWorker && navigator.serviceWorker.ready) {
        navigator.serviceWorker.ready.then(r => r.showNotification(title, { body, icon: "icon-192.png", badge: "icon-192.png" })).catch(() => new Notification(title, { body }));
      } else new Notification(title, { body });
    } catch (e) {}
  }
  function checkReminders() {
    const r = state.reminders; if (!r) return;
    const now = new Date(), hour = now.getHours(), today = todayKey(); r._last = r._last || {};
    if (r.water && r.water.on && hour >= r.water.start && hour < r.water.end) {
      if (Date.now() - (r._last.water || 0) >= r.water.every * 3600 * 1000) {
        notify("Hydration check", "Take a few sips — keep that water topped up."); r._last.water = Date.now(); save();
      }
    }
    if (r.workout && hour === 18 && r._last.workoutDay !== today) {
      const { status, day } = dayStatus(today, true);
      if (status !== "done" && !day.rest && !day.optional) notify("Training time", "Your " + day.focus + " session is waiting.");
      r._last.workoutDay = today; save();
    }
    if (r.macros && hour === 20 && r._last.macrosDay !== today) {
      if (!getLog(today).nutrition.calories) notify("Log your day", "Don't forget to record today's meals.");
      r._last.macrosDay = today; save();
    }
  }
  function initReminders() { clearInterval(window.__remIv); window.__remIv = setInterval(checkReminders, 60000); }

  /* ---------- bottom sheet ---------- */
  function showSheet(inner) {
    let m = $("#modal");
    if (!m) { m = document.createElement("div"); m.id = "modal"; m.className = "modal"; m.addEventListener("click", e => { if (e.target === m) GD.closeModal(); }); document.body.appendChild(m); }
    m.innerHTML = `<div class="sheet">${inner}</div>`;
    requestAnimationFrame(() => m.classList.add("show"));
  }

  /* ---------- toast ---------- */
  let toastTimer;
  function toast(msg) {
    let t = $("#toast");
    if (!t) { t = document.createElement("div"); t.id = "toast"; t.className = "toast"; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 1600);
  }

  /* ---------- wire tabs ---------- */
  document.querySelectorAll(".tab").forEach(b => b.addEventListener("click", () => GD.go(b.dataset.tab)));
  document.addEventListener("keydown", e => { if (e.key === "Escape") GD.closeModal(); });

  initializeState();
  applyTheme();
  initReminders();
  render();
})();
