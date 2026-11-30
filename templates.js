/* Current workouts. Durations include transitions and rest between sets. */
(function () {
  const previous = window.TEMPLATES_V3;
  const timed = (title, kind, minutes, name, met, note) => ({
    title, kind, minutes, items: [{ name, reps: `${minutes} min`, minutes, met, note }]
  });
  const exercise = (name, sets, reps, note) => ({ name, sets, reps, note });
  const station = (title, name, note) => timed(title, "cardio", 15, name, 4.5, note);
  const mobility = minutes => timed("Mobility and cool-down", "mobility", minutes, "Hip, ankle, and upper-back mobility", 2.3,
    "Alternate gentle hip rotations, calf and hip-flexor stretches, and upper-back rotations. Breathe slowly and keep the range comfortable.");

  const bodyweight = [
    exercise("Split squat", 2, "8 / leg", "Use body weight. Hold a wall for balance and lower only as far as comfortable."),
    exercise("Incline push-up", 2, "8–12", "Use a stable bench or wall. Choose a height that lets you finish with two or three clean reps left."),
    exercise("Dead bug", 2, "8 / side", "Breathe out as you lower the opposite arm and leg. Shorten the range if your low back arches."),
    exercise("Bird dog", 2, "8 / side", "Reach the opposite arm and leg, then return slowly. Keep your hips level.")
  ];

  function conditioning(day, bodyweightMinutes, mobilityMinutes, secondStation = "Brisk treadmill walk") {
    return {
      label: day.label,
      focus: "Conditioning + bodyweight",
      sections: [
        timed("Floor warm-up", "warmup", 8, "March, step, and mobilize", 2.8,
          "Start with easy marching. Add side steps, arm circles, heel raises, and a few controlled bodyweight squats."),
        station("Cardio station 1", "Stationary bike", "Ride at a conversational pace. Stop after 15 minutes. If the bike is busy, brisk walk outdoors or do low step-ups."),
        station("Cardio station 2", secondStation, "Use a different machine for up to 15 minutes. A brisk walk outdoors also works if the machine is busy."),
        { title: "Bodyweight circuit", kind: "bodyweight", minutes: bodyweightMinutes,
          items: bodyweight.slice(0, bodyweightMinutes >= 20 ? 4 : 3) },
        mobility(mobilityMinutes)
      ]
    };
  }

  function floorRecovery(day) {
    return { ...day, sections: day.sections.map(section => section.title === "Easy movement"
      ? timed(section.title, "recovery", section.minutes, "Easy walk away from machines", 2.8,
        "Walk outdoors or in an open area at an easy pace.")
      : section) };
  }

  const athleticWeek = previous.athletic.schedule;
  const friday = {
    label: athleticWeek.day5.label,
    focus: "Upper accessories + abs",
    sections: [
      athleticWeek.day3.sections[0],
      { title: "Strength", kind: "main", minutes: 30, items: [
        exercise("Lateral raises (light dumbbell)", 3, "12–15", "Lift with control and keep two or three clean reps in reserve."),
        exercise("Reverse flyes (dumbbell)", 3, "12–15", "Use light dumbbells and a soft bend in your elbows."),
        exercise("Barbell or dumbbell curl", 3, "10–15", "Use dumbbells if available. Keep your torso steady.")
      ]},
      { title: "Abs & core", kind: "core", minutes: 20, items: [
        exercise("Cable woodchops", 3, "10–12 / side", "Rotate with control. Swap to dead bugs if the cable is busy."),
        exercise("Hanging leg raises or lying leg raises", 2, "8–12", "Use the lying variation if the bar is busy or you can’t avoid swinging."),
        exercise("Side plank", 2, "20–30s / side", "Keep your hips stacked and shorten the hold if your form changes.")
      ]},
      mobility(10)
    ]
  };

  const athletic = {
    ...previous.athletic,
    blurb: "Five strength days, direct ab work three times a week, and one conditioning day with cardio and bodyweight work.",
    schedule: {
      ...athleticWeek,
      day2: conditioning(athleticWeek.day2, 22, 10),
      day5: friday,
      day6: {
        ...athleticWeek.day6,
        sections: athleticWeek.day6.sections.map(section => section.kind === "main"
          ? { ...section, items: [...section.items.slice(0, -1), exercise("Calf raises (heavy)", 2, "12–18", "Pause briefly at the top and lower with control.")] }
          : section)
      }
    }
  };

  const fatLossWeek = previous.weightloss.schedule;
  const weightloss = {
    ...previous.weightloss,
    blurb: "Two full-body lifting days, three conditioning sessions that mix short cardio blocks with bodyweight work, and an easy recovery day.",
    progression: "Start with one round of the bodyweight circuit and an easy pace on both stations. Once that feels repeatable, complete the second round. Track your waist and lifting performance over several weeks.",
    schedule: {
      ...fatLossWeek,
      day2: conditioning(fatLossWeek.day2, 22, 10),
      day3: floorRecovery(fatLossWeek.day3),
      day5: conditioning(fatLossWeek.day5, 22, 10, "Elliptical"),
      day6: conditioning(fatLossWeek.day6, 22, 10)
    }
  };

  const bulkWeek = previous.bulk.schedule;
  const bulk = {
    ...previous.bulk,
    schedule: { ...bulkWeek, day3: floorRecovery(bulkWeek.day3), day6: conditioning(bulkWeek.day6, 22, 10) }
  };

  const generalWeek = previous.general.schedule;
  const general = {
    ...previous.general,
    progression: "Start at a pace you can repeat comfortably. Aim for two rounds of the bodyweight circuit as your stamina improves. Keep using the same lifts long enough to see your reps improve.",
    schedule: {
      ...generalWeek,
      day2: conditioning(generalWeek.day2, 12, 5),
      day3: floorRecovery(generalWeek.day3),
      day5: conditioning(generalWeek.day5, 12, 5),
      day6: conditioning(generalWeek.day6, 15, 7)
    }
  };

  window.TEMPLATES = { athletic, weightloss, bulk, general };
  window.TEMPLATE_ORDER = ["weightloss", "athletic", "bulk", "general"];
})();
