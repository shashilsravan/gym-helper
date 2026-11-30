/* Current workouts. Block lengths include transitions and rest between sets. */
(function () {
  const previous = window.TEMPLATES_V2;
  const lift = (name, sets, reps, note = "") => ({ name, sets, reps, note });
  const timed = (title, kind, minutes, name, met, note) => ({
    title, kind, minutes, items: [{ name, reps: `${minutes} min`, minutes, met, note }]
  });
  const warmup = (lifting = false) => timed("Warm-up", "warmup", 10,
    lifting ? "Easy movement and practice sets" : "Easy walk or cycle", 2.8,
    lifting ? "Start with easy movement, then do light practice sets for the first two lifts." :
      "Start easy and build the pace gradually.");
  const cooldown = minutes => timed("Cool-down", "cooldown", minutes,
    "Slow walk or easy pedaling", 2.3, "Gradually ease your breathing.");
  const cardio = (minutes, name) => timed("Steady cardio", "cardio", minutes, name, 4.5,
    "Aim for a pace where you can talk in sentences but singing would be hard.");
  const mobility = minutes => timed("Mobility", "mobility", minutes,
    "Ankle, hip, and upper-back mobility", 2.3,
    "Cycle through ankle rocks, hip rotations, cat-cow, and wall slides. Use a comfortable range and take breaks as needed.");
  const strength = (minutes, items) => ({ title: "Strength", kind: "main", minutes, items });
  const abs = (minutes, items) => ({ title: "Abs & core", kind: "core", minutes, items });
  const session = (focus, ...sections) => ({ focus, sections });
  const priorLifts = (goal, day) => previous[goal].schedule[day].sections.find(block => block.kind === "main").items;
  const week = (...days) => Object.fromEntries(days.map((day, index) => {
    const key = `day${index + 1}`;
    return [key, { label: previous.athletic.schedule[key].label, ...day }];
  }));
  const rest = previous.athletic.schedule.day7;
  const steadySession = (focus, name) => session(focus, warmup(), cardio(50, name), cooldown(10));
  const recovery = (walkMinutes, mobilityMinutes) => session("Active recovery",
    timed("Easy movement", "recovery", walkMinutes, "Easy walk", 2.8, "Keep the pace relaxed."),
    mobility(mobilityMinutes));

  const athletic = {
    name: "Athletic / Lean Muscle",
    icon: "bolt",
    blurb: "Four lifting days, three direct ab sessions, and cardio on Tuesday and for part of Friday.",
    progression: "Start with two sets per exercise if this is more lifting than you’re used to. Add reps before adding weight. For abs, add reps or hold time with good form, then increase resistance on cable crunches and woodchops. Direct ab work strengthens your abs. How visible they are also depends on overall body fat.",
    schedule: week(
      session("Full-body strength A + abs",
        warmup(true),
        strength(43, priorLifts("athletic", "day1").slice(0, 4)),
        abs(12, [
          lift("Cable crunch (kneeling)", 3, "10–15", "Curl your ribs toward your hips without pulling with your arms."),
          lift("Plank hold", 2, "30–40s", "Breathe steadily and stop before your lower back starts to sag.")
        ]),
        cooldown(5)),
      steadySession("Endurance", "Brisk walk, bike, or easy jog"),
      session("Upper body + abs",
        warmup(true),
        strength(40, [
          lift("Incline dumbbell press", 3, "8–12"),
          lift("Lat pulldown", 3, "8–12"),
          lift("Overhead dumbbell press (seated)", 2, "8–10"),
          lift("Single arm dumbbell row", 2, "10–12 / side")
        ]),
        abs(15, [
          lift("Hanging leg raises or lying leg raises", 3, "8–12", "Start with the lying variation if you can’t avoid swinging."),
          lift("Side plank", 2, "20–30s / side", "Keep your hips stacked. Use bent knees if needed.")
        ]),
        cooldown(5)),
      session("Lower body + mobility",
        warmup(true),
        strength(45, [
          lift("Leg press (wide stance)", 3, "8–12"),
          lift("Split squat", 2, "8–10 / leg"),
          lift("Leg curl (seated or lying)", 3, "10–15"),
          lift("Calf raises (heavy)", 3, "12–18", "Use a weight you can lower under control.")
        ]),
        mobility(10),
        cooldown(5)),
      session("Cardio + abs",
        warmup(),
        cardio(30, "Stationary bike or incline walk"),
        abs(15, [
          lift("Cable woodchops", 3, "10–12 / side", "Rotate with control rather than swinging the cable."),
          lift("Plank hold", 2, "30–45s")
        ]),
        mobility(10),
        cooldown(5)),
      session("Full-body strength B",
        warmup(true),
        strength(45, [
          lift("Goblet squat", 2, "8–12"),
          lift("Dumbbell bench press", 3, "8–12"),
          lift("Seated cable row", 3, "8–12"),
          lift("Romanian deadlift", 2, "8–10"),
          lift("Lateral raises (light dumbbell)", 2, "12–15")
        ]),
        mobility(10),
        cooldown(5)),
      rest
    )
  };

  function fatLossLift(day, focus, finish) {
    return session(focus, warmup(true), strength(43, priorLifts("weightloss", day)),
      cardio(12, finish), cooldown(5));
  }

  const weightloss = {
    name: "Fat Loss",
    icon: "cut",
    blurb: "Two full-body lifting days, steady low-impact cardio, and an easy recovery session.",
    progression: previous.weightloss.progression,
    schedule: week(
      fatLossLift("day1", "Full-body strength A", "Brisk walk"),
      steadySession("Low-impact cardio", "Brisk walk or stationary bike"),
      recovery(45, 25),
      fatLossLift("day4", "Full-body strength B", "Brisk walk or cycle"),
      steadySession("Low-impact cardio", "Brisk walk, bike, or elliptical"),
      steadySession("Longer cardio", "Brisk walk or stationary bike"),
      rest
    )
  };

  function muscleGainLift(day) {
    return session(previous.bulk.schedule[day].focus,
      warmup(true), strength(55, priorLifts("bulk", day)), cooldown(5));
  }

  const bulk = {
    name: "Muscle Gain",
    icon: "bulk",
    blurb: "Four upper/lower lifting days with more time for working sets and rest.",
    progression: previous.bulk.progression,
    schedule: week(
      muscleGainLift("day1"),
      muscleGainLift("day2"),
      recovery(40, 30),
      muscleGainLift("day4"),
      muscleGainLift("day5"),
      steadySession("Steady cardio", "Brisk walk or stationary bike"),
      rest
    )
  };

  window.TEMPLATES = { athletic, weightloss, bulk, general: previous.general };
  window.TEMPLATE_ORDER = ["weightloss", "athletic", "bulk", "general"];
})();
