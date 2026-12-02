/* Athletic program. A workout records its week, split, and deload status. */
(function () {
  const phases = [
    { end: 4, cardio: "40–60", steps: 7000, rir: "3–4", objective: "Learn the lifts and establish a repeatable workload." },
    { end: 8, cardio: "60–80", steps: 8000, rir: "2–3", objective: "Add reps and build working sets as recovery permits." },
    { end: 13, cardio: "80–100", steps: 8000, rir: "1–3", objective: "Keep five days or trial six when strength, sleep, and soreness are stable." },
    { end: 17, cardio: "100–120", steps: 9000, rir: "1–3", objective: "Build aerobic work and add an optional skill or power drill." },
    { end: 21, cardio: "120–150", steps: 9000, rir: "1–3", objective: "Hold your lifting quality as aerobic minutes increase." },
    { end: 26, cardio: "150", steps: 10000, rir: "1–3", objective: "Consolidate progress and choose a sustainable schedule." }
  ];

  function phaseFor(week) {
    const index = phases.findIndex(phase => week <= phase.end);
    return { ...phases[index < 0 ? 5 : index], month: index < 0 ? 6 : index + 1 };
  }

  // Set targets at week 8 and from week 9. Week 3–4 adds at most one set on each day's first lift.
  const lift = (name, reps, monthTwoSets, laterSets, groups, compound = false, note = "") =>
    ({ name, reps, monthTwoSets, laterSets, groups, rest: compound ? "2–3 min" : "1–2 min", note });
  const incline = lift("Incline dumbbell press", "8–12", 3, 4, ["Chest"], true);
  const bench = lift("Dumbbell bench press", "8–12", 3, 3, ["Chest"], true);
  const press = lift("Overhead dumbbell press (seated)", "8–12", 2, 2, ["Shoulders"], true);
  const raises = lift("Lateral raises (light dumbbell)", "12–20", 3, 3, ["Shoulders"]);
  const triceps = lift("Tricep cable pushdown", "10–15", 2, 3, ["Triceps"]);
  const pulldown = lift("Lat pulldown", "8–12", 3, 4, ["Back"], true);
  const row = lift("Seated cable row", "8–12", 3, 3, ["Back"], true);
  const rear = lift("Reverse flyes (dumbbell)", "12–20", 2, 2, ["Shoulders"]);
  const curl = lift("Barbell or dumbbell curl", "10–15", 2, 3, ["Biceps"]);
  const squat = lift("Goblet squat", "8–12", 3, 4, ["Quads"], true, "Use a load you can control at a comfortable depth.");
  const hinge = lift("Romanian deadlift", "8–10", 3, 4, ["Hamstrings", "Glutes"], true);
  const pressLeg = lift("Leg press (wide stance)", "8–12", 3, 4, ["Quads"], true);
  const splitSquat = lift("Split squat", "8–10 / leg", 2, 2, ["Quads", "Glutes"], true);
  const legCurl = lift("Leg curl (seated or lying)", "10–15", 3, 4, ["Hamstrings"]);
  const bridge = lift("Glute bridge", "10–15", 2, 2, ["Glutes"], false, "Start with body weight. Add a light dumbbell across your hips when ready.");
  const calf = lift("Calf raises (heavy)", "12–18", 2, 3, ["Calves"]);
  const plank = lift("Plank hold", "25–40s", 2, 2, ["Core"]);
  const crunch = lift("Cable crunch (kneeling)", "10–15", 2, 2, ["Core"]);

  const entry = (focus, lifts, cardio = 0, cap = 60) => ({ focus, lifts, cardio, cap });
  const recovery = { focus: "Optional cardio and mobility", optional: true };
  const rest = { focus: "Rest", rest: true, secondary: "Keep daily protein steady. An easy walk is optional.", sections: [] };
  const fiveDays = [
    entry("Push", [incline, bench, press, raises, triceps], 10),
    entry("Pull", [pulldown, row, rear, curl], 10),
    entry("Legs", [squat, hinge, bridge, calf, plank]),
    recovery,
    entry("Upper body", [
      { ...incline, laterSets: 3 }, row, { ...pulldown, laterSets: 3 },
      { ...raises, monthTwoSets: 2, laterSets: 2 }, rear, { ...curl, laterSets: 2 }
    ]),
    entry("Lower body", [pressLeg, splitSquat, legCurl, { ...calf, laterSets: 2 }, crunch], 10, 70),
    rest
  ];
  const sixDays = [
    entry("Push A", [incline, { ...bench, laterSets: 2 }, press, raises, { ...triceps, laterSets: 2 }], 10),
    entry("Pull A", [pulldown, row, rear, { ...curl, laterSets: 2 }], 10),
    entry("Legs A", [squat, hinge, bridge, calf, plank]),
    entry("Push B", [
      { ...bench, laterSets: 3 }, { ...incline, laterSets: 2 }, raises, triceps
    ], 10),
    entry("Pull B", [
      { ...row, name: "Single arm dumbbell row", reps: "8–12 / side" },
      { ...pulldown, laterSets: 3 }, { ...rear, laterSets: 3 }, curl
    ]),
    entry("Legs B", [pressLeg, splitSquat, legCurl, { ...calf, laterSets: 2 }, crunch], 10, 70),
    rest
  ];

  const dayNames = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const timed = (title, kind, minutes, name, met, note) => ({
    title, kind, minutes, items: [{ name, minutes, reps: `${minutes} min`, met, note }]
  });
  const cardio = minutes => timed("Steady cardio", "cardio", minutes, "Incline walk or cycle", 4.5,
    "Use one machine for at most 15 minutes. Keep a pace where you can speak in sentences. A brisk walk away from the machines also works.");
  const mobility = minutes => timed("Mobility and cooldown", "mobility", minutes, "Easy walk and mobility", 2.3,
    "Ease off with a short floor walk and gentle ankle, hip, and upper-back movements.");
  const warmup = timed("Exercise preparation", "warmup", 8, "Floor warm-up and practice sets", 2.8,
    "Start with 3 minutes of easy movement. Do 1–2 progressively heavier, easy sets before your first compound, and one practice set before a new pattern. Keep those out of the working set log.");

  function trainingSets(item, index, week, deload) {
    const normal = week <= 2 ? 2 : week <= 4 ? (index === 0 ? 3 : 2) :
      week <= 8 ? item.monthTwoSets : item.laterSets;
    return deload ? Math.ceil(normal / 2) : normal;
  }

  const schedules = new Map();
  function schedule(week = 1, six = false, deload = false) {
    week = Math.max(1, Math.min(26, Number(week) || 1));
    six = six && week >= 9;
    const key = `${week}/${six}/${deload}`;
    if (schedules.has(key)) return schedules.get(key);
    const days = (six ? sixDays : fiveDays).map((day, index) => {
      const label = dayNames[index];
      if (day.rest) return { ...day, label };
      if (day.optional) return { ...day, label, sections: [
        cardio(15),
        timed("Second cardio station or floor walk", "cardio", 10, "Brisk walk or a different machine", 4.5,
          "Use a different station for this block, or walk off the machines. Start with the first block only if you're tired."),
        mobility(10)
      ] };
      const items = day.lifts.map((item, exerciseIndex) => ({
        ...item, sets: trainingSets(item, exerciseIndex, week, deload)
      }));
      const cooldown = 5;
      const sections = [warmup, { title: "Working sets", kind: "main", minutes: day.cap - 8 - day.cardio - cooldown, items }];
      if (day.cardio) sections.push(cardio(day.cardio));
      sections.push(mobility(cooldown));
      return { label, focus: day.focus, sections };
    });
    const result = Object.fromEntries(days.map((day, index) => [`day${index + 1}`, day]));
    schedules.set(key, result);
    return result;
  }

  function volume(schedule) {
    const totals = {};
    for (const day of Object.values(schedule)) {
      for (const block of day.sections) for (const item of block.items) {
        for (const group of item.groups || []) totals[group] = (totals[group] || 0) + item.sets;
      }
    }
    return totals;
  }

  window.ATHLETIC_PROGRAM = { phaseFor, schedule, volume };
})();
