/* Current workout schedules. Timed blocks include transitions and set rests. */
(function () {
  const effort = {
    lift: "Start with two or three clean reps in reserve. Do a light practice set before the first two lifts.",
    moderate: "Aim for a pace where you can talk in sentences but singing would be hard.",
    easy: "Keep the pace easy enough to hold a conversation comfortably."
  };

  const lift = (name, sets, reps, note = "") => ({ name, sets, reps, note });
  const block = (title, kind, minutes, items) => ({ title, kind, minutes, items });
  const timed = (name, minutes, met, note) => ({ name, reps: `${minutes} min`, minutes, met, note });
  const stationaryBike = "Stationary bike";
  const easyWalk = "Easy walk";
  const steadyCardio = "Brisk walk, bike, or easy jog";
  const warmup = (minutes, note = "Start easy and build the pace gradually.") =>
    block("Warm-up", "warmup", minutes, [timed("Easy walk or cycle", minutes, 2.8, note)]);
  const cooldown = minutes =>
    block("Cool-down", "cooldown", minutes, [timed("Slow walk or easy pedaling", minutes, 2.3, "Gradually ease your breathing.")]);
  const cardio = (title, name, minutes, met, note) =>
    block(title, "cardio", minutes, [timed(name, minutes, met, note)]);
  const strength = (minutes, exercises) => block("Strength", "main", minutes, exercises);

  const session = (focus, ...sections) => ({ focus, sections });
  const rest = {
    focus: "Rest",
    rest: true,
    secondary: "Take the day off. An easy walk is optional.",
    sections: []
  };
  const week = (...days) => {
    const names = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
    return Object.fromEntries(days.map((day, index) => [
      "day" + (index + 1), { label: names[index], ...day }
    ]));
  };

  const fullBodyA = [
    lift("Goblet squat", 3, "6–8", "Keep your feet planted and use a comfortable depth."),
    lift("Dumbbell bench press", 3, "8–10", "Lower the dumbbells with control."),
    lift("Seated cable row", 3, "8–12", "Pull toward your lower ribs and keep your torso steady."),
    lift("Romanian deadlift", 2, "8–10", "Push your hips back and keep the load close."),
    lift("Plank hold", 2, "30–40s", "Stop the set when you can no longer hold a steady position.")
  ];
  const fullBodyB = [
    lift("Split squat", 3, "8 / leg", "Use a rack or wall for balance if needed."),
    lift("Lat pulldown", 3, "8–12", "Pull toward your upper chest without rocking."),
    lift("Overhead dumbbell press (seated)", 3, "8–10", "Keep your ribs stacked over your hips."),
    lift("Leg curl (seated or lying)", 2, "10–15", "Control the return."),
    lift("Side plank", 2, "20–30s / side", "Use a bent-knee position if needed.")
  ];

  function fullBody(focus, exercises, finish, finishMinutes, easy = false, strengthMinutes = 35) {
    return session(focus, warmup(8, effort.lift), strength(strengthMinutes, exercises),
      cardio("Cardio finish", finish, finishMinutes, easy ? 3.2 : 4.5, easy ? effort.easy : effort.moderate),
      cooldown(5));
  }

  function steadySession(focus, name, minutes, finish = 7) {
    return session(focus, warmup(8), cardio("Steady cardio", name, minutes, 4.5, effort.moderate), cooldown(finish));
  }

  function recovery(walkMinutes, mobilityMinutes) {
    return session("Active recovery",
      cardio("Easy movement", easyWalk, walkMinutes, 2.8, effort.easy),
      block("Mobility", "mobility", mobilityMinutes, [
        timed("Ankle, hip, and upper-back mobility", mobilityMinutes, 2.3,
          "Try ankle rocks, seated hip rotations, cat-cow, and wall slides. Move gently through a comfortable range.")
      ]));
  }

  const athletic = {
    name: "Athletic / Lean Muscle",
    icon: "bolt",
    blurb: "Two full-body strength days, steady cardio, and one session with short, controlled intervals.",
    progression: "Start with two sets per lift and steady Friday rides for the first two weeks if you’re returning to training. Build toward the listed sets, then add the Friday intervals. Track your weights and reps plus how the same steady route feels over time.",
    schedule: week(
      fullBody("Full-body strength A", fullBodyA, "Brisk incline walk", 12),
      steadySession("Endurance", steadyCardio, 45),
      recovery(40, 20),
      fullBody("Full-body strength B", fullBodyB, "Easy cycling", 12, true),
      session("Bike intervals",
        warmup(10),
        cardio("Controlled intervals", stationaryBike, 40, 5.5,
          "Ride 15 min steady. Then do 6 rounds of 30 sec faster and 90 sec easy. Finish with 13 min steady. Use a brisk, controlled pace you can repeat. Steady riding is an alternative."),
        cooldown(10)),
      steadySession("Longer cardio", steadyCardio, 45),
      rest
    )
  };

  const weightloss = {
    name: "Weight Loss",
    icon: "cut",
    blurb: "Two full-body strength days and three steady cardio sessions, with low-impact options throughout.",
    progression: "If you’re starting out, shorten each cardio block by 10–15 minutes. Add about five minutes to one or two sessions when the current week feels manageable. Track your waist and lifting performance over several weeks.",
    schedule: week(
      fullBody("Full-body strength A", fullBodyA, "Brisk walk", 12),
      steadySession("Low-impact cardio", "Brisk walk or stationary bike", 45),
      recovery(30, 15),
      fullBody("Full-body strength B", fullBodyB, "Brisk walk or cycle", 12),
      steadySession("Low-impact cardio", "Brisk walk, bike, or elliptical", 45),
      steadySession("Longer cardio", "Brisk walk or stationary bike", 45),
      rest
    )
  };

  function hypertrophy(focus, exercises) {
    return session(focus, warmup(8, effort.lift), strength(47, exercises), cooldown(5));
  }

  const bulk = {
    name: "Muscle Gain",
    icon: "bulk",
    blurb: "Four upper/lower lifting days with more weekly working sets for muscle growth.",
    progression: "If this is more lifting than you’re used to, begin with two sets per exercise. Build toward the listed volume as you recover. Put your first two lifts ahead of any accessories when time is tight.",
    schedule: week(
      hypertrophy("Upper body A", [
        lift("Dumbbell bench press", 3, "6–10"),
        lift("Seated cable row", 3, "8–12"),
        lift("Incline dumbbell press", 2, "8–12"),
        lift("Lat pulldown", 2, "8–12"),
        lift("Lateral raises (light dumbbell)", 2, "12–15"),
        lift("Tricep cable pushdown", 2, "10–15")
      ]),
      hypertrophy("Lower body A", [
        lift("Barbell back squat", 3, "6–10"),
        lift("Romanian deadlift", 3, "8–12"),
        lift("Leg press (wide stance)", 2, "10–15"),
        lift("Leg curl (seated or lying)", 2, "10–15"),
        lift("Calf raises (heavy)", 2, "12–20", "Use a load you can control through the full range.")
      ]),
      recovery(30, 15),
      hypertrophy("Upper body B", [
        lift("Incline dumbbell press", 3, "8–12"),
        lift("Lat pulldown", 3, "8–12"),
        lift("Dumbbell bench press", 2, "8–12"),
        lift("Single arm dumbbell row", 2, "10–12 / side"),
        lift("Overhead dumbbell press (seated)", 2, "8–12"),
        lift("Barbell or dumbbell curl", 2, "10–15")
      ]),
      hypertrophy("Lower body B", [
        lift("Leg press (wide stance)", 3, "8–12"),
        lift("Romanian deadlift", 3, "8–12"),
        lift("Split squat", 2, "8–12 / leg"),
        lift("Leg curl (seated or lying)", 2, "10–15"),
        lift("Calf raises (heavy)", 2, "12–20")
      ]),
      steadySession("Steady cardio", "Brisk walk or stationary bike", 35),
      rest
    )
  };

  const general = {
    name: "General Fitness",
    icon: "heart",
    blurb: "Two shorter full-body sessions, easy-to-scale cardio, and time to recover.",
    progression: "Start with the time or pace you can repeat comfortably. Build the cardio blocks gradually toward 45 minutes as your stamina improves. Use the same lifts long enough to see your reps improve.",
    schedule: week(
      fullBody("Full-body basics A", fullBodyA.map(it => ({ ...it, sets: 2 })), "Brisk walk", 15, false, 25),
      steadySession("Steady cardio", "Brisk walk or stationary bike", 35),
      recovery(25, 15),
      fullBody("Full-body basics B", fullBodyB.map(it => ({ ...it, sets: 2 })), "Brisk walk or cycle", 15, false, 25),
      steadySession("Steady cardio", "Brisk walk, bike, or elliptical", 35),
      steadySession("Longer cardio", "Brisk walk or stationary bike", 45),
      rest
    )
  };

  window.TEMPLATES = { athletic, weightloss, bulk, general };
  window.TEMPLATE_ORDER = ["weightloss", "athletic", "bulk", "general"];
})();
