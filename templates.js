/* Current workouts. Durations include transitions and rest between sets. */
(function () {
  const previous = window.TEMPLATES_V4;
  const athleticWeek = previous.athletic.schedule;

  function withMinutes(day, minutesByKind) {
    return {
      ...day,
      sections: day.sections.map(block => {
        const minutes = minutesByKind[block.kind];
        if (minutes == null) return block;
        return {
          ...block,
          minutes,
          items: block.items.map(item => item.minutes == null ? item : { ...item, minutes, reps: `${minutes} min` })
        };
      })
    };
  }

  function withItems(day, kind, update) {
    return {
      ...day,
      sections: day.sections.map(block => block.kind === kind ? { ...block, items: update(block.items) } : block)
    };
  }

  const tuesday = withItems(
    withMinutes(athleticWeek.day2, { bodyweight: 15, mobility: 7 }), "bodyweight",
    items => [
      { name: "Glute bridge", sets: 2, reps: "10–12",
        note: "Use body weight. Squeeze your glutes at the top and keep your lower back relaxed." },
      ...items.slice(1)
    ]
  );

  const friday = withItems(
    withMinutes(athleticWeek.day5, { core: 10 }), "core",
    items => [
      { ...items[0], sets: 2, reps: "8–10 / side" },
      { ...items[2], sets: 2, reps: "20s / side" }
    ]
  );

  const saturday = withItems(athleticWeek.day6, "main", items => [
    ...items.slice(1),
    { name: "Dumbbell farmer carry", sets: 3, reps: "30–40s",
      note: "Walk slowly with a dumbbell in each hand and stay tall. If the aisle is busy, stand still and hold the weights for the same time." }
  ]);

  const athletic = {
    ...previous.athletic,
    blurb: "Five strength days, one conditioning day, and a short Friday ab finisher.",
    schedule: {
      ...athleticWeek,
      day1: withMinutes(athleticWeek.day1, { warmup: 8, main: 35 }),
      day2: tuesday,
      day3: withMinutes(athleticWeek.day3, { warmup: 8, main: 32 }),
      day4: withMinutes(athleticWeek.day4, { warmup: 8, main: 37 }),
      day5: friday,
      day6: saturday
    }
  };

  window.TEMPLATES = { ...previous, athletic };
  window.TEMPLATE_ORDER = ["weightloss", "athletic", "bulk", "general"];
})();
