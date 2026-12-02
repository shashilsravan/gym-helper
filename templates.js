(function () {
  const previous = window.TEMPLATES_V5;
  const athletic = {
    ...previous.athletic,
    blurb: "A 26-week strength and conditioning program with a five-day base and optional six-day split from week 9.",
    progression: "Use the same exercises long enough to track progress. Add clean reps first, then increase the load by the smallest available amount. Let technique and recovery decide how quickly you progress.",
    schedule: window.ATHLETIC_PROGRAM.schedule()
  };
  window.TEMPLATES = { ...previous, athletic };
  window.TEMPLATE_ORDER = ["weightloss", "athletic", "bulk", "general"];
})();
