// Which plan day each weekday defaults to (0=Sun..6=Sat). User can override per date.
window.WEEKDAY_DEFAULT = { 0: "day7", 1: "day1", 2: "day2", 3: "day3", 4: "day4", 5: "day5", 6: "day6" };

// Original Athletic schedule for older, position-based workout logs.
window.PLAN = {
  schedule: {
    day1: {
      label: "Monday", focus: "Push — Chest, Shoulders, Triceps",
      secondary: "Core finisher + 15 min HIIT",
      sections: [
        { title: "Warm-up", kind: "warmup", note: "5 min", items: [
          { name: "Arm circles + band pull-apart", note: "Start with controlled movements and light resistance." }
        ]},
        { title: "Main Work", kind: "main", items: [
          { name: "Flat barbell / dumbbell bench press", sets: 4, reps: "8–10", note: "Keep scapulas retracted — don't flare elbows wide" },
          { name: "Overhead dumbbell press (seated)", sets: 3, reps: "10–12", note: "Core tight, no arching lower back" },
          { name: "Incline dumbbell press", sets: 3, reps: "10", note: "Lower the dumbbells under control." },
          { name: "Lateral raises (light dumbbell)", sets: 3, reps: "15", note: "Use a light load and avoid swinging." },
          { name: "Tricep cable pushdown", sets: 3, reps: "12", note: "Superset with overhead tricep extension for efficiency" }
        ]},
        { title: "Core Finisher", kind: "core", note: "8 min", items: [
          { name: "Hanging leg raises or lying leg raises", sets: 3, reps: "15", note: "Keep the movement slow and controlled." },
          { name: "Plank hold", sets: 3, reps: "40s hold", note: "Full body tension — squeeze glutes at top" }
        ]},
        { title: "Cardio — HIIT", kind: "cardio", note: "15 min", items: [
          { name: "Treadmill sprints", reps: "30s sprint / 90s walk × 6–7", note: "Adjust the pace to your fitness and recover between efforts." }
        ]}
      ]
    },

    day2: {
      label: "Tuesday", focus: "Pull — Back, Biceps, Rear Delts",
      secondary: "Strength accessories + steady cardio",
      sections: [
        { title: "Main Work", kind: "main", items: [
          { name: "Deadlift (conventional or Romanian)", sets: 4, reps: "6–8", note: "Brace before each rep and keep the load close." },
          { name: "Pull-ups or lat pulldown", sets: 4, reps: "6–10", note: "Use a comfortable grip and a controlled range." },
          { name: "Seated cable row", sets: 3, reps: "12", note: "Elbows to hips, squeeze mid-back for 1 sec" },
          { name: "Face pull (cable)", sets: 3, reps: "15", note: "Pull toward eye level and control the return." },
          { name: "Reverse flyes (dumbbell)", sets: 3, reps: "15", note: "Use a light weight and keep a soft bend in the elbows." },
          { name: "Barbell or dumbbell curl", sets: 3, reps: "12", note: "No swinging — strict form only" }
        ]},
        { title: "Accessories", kind: "posture", note: "5 min", items: [
          { name: "Dumbbell shrugs (slow, controlled)", sets: 3, reps: "15", note: "Lift and lower the shoulders under control." },
          { name: "Neck isometric resistance (4 directions)", sets: 3, reps: "10s each dir", archived: true }
        ]},
        { title: "Cardio — Steady", kind: "cardio", note: "15 min", items: [
          { name: "Incline treadmill walk", reps: "Comfortable incline and speed", note: "Use a pace that lets you speak in short sentences." }
        ]}
      ]
    },

    day3: {
      label: "Wednesday", focus: "Legs + Glutes Focus",
      secondary: "Core + 20 min HIIT",

      sections: [
        { title: "Main Work", kind: "main", items: [
          { name: "Barbell back squat", sets: 4, reps: "8", note: "Keep your feet planted and use a comfortable depth." },
          { name: "Romanian deadlift", sets: 3, reps: "10", note: "Hamstrings + glute stretch." },
          { name: "Leg press (wide stance)", sets: 3, reps: "12", note: "Don't lock knees. Feet wide for glute involvement." },
          { name: "Walking lunges", sets: 3, reps: "20 steps", note: "Start with body weight or light dumbbells." },
          { name: "Leg curl (seated or lying)", sets: 3, reps: "12", note: "Hamstring isolation. Slow eccentric — 3s down." }
        ]},
        { title: "Core Finisher", kind: "core", note: "8 min", items: [
          { name: "Cable woodchops", sets: 3, reps: "12 / side", note: "Rotate under control on both sides." },
          { name: "Ab wheel or dragon flag progression", sets: 3, reps: "10", note: "Start on your knees and shorten the range if needed." }
        ]},
        { title: "Cardio — HIIT", kind: "cardio", note: "20 min", items: [
          { name: "Stationary bike intervals", reps: "20s hard / 40s easy", note: "Adjust the resistance to match your energy today." }
        ]}
      ]
    },

    day4: {
      label: "Thursday", focus: "Push — Shoulder dominant",
      secondary: "Core + 15 min HIIT",
      sections: [
        { title: "Main Work", kind: "main", items: [
          { name: "Overhead barbell press (standing)", sets: 4, reps: "8", note: "Standing = more core engagement than seated." },
          { name: "Dips (chest version — lean forward)", sets: 3, reps: "10", note: "Full range. Add weight when bodyweight feels easy." },
          { name: "Arnold press", sets: 3, reps: "10", note: "Full rotation — hits all 3 deltoid heads" },
          { name: "Cable lateral raise (single arm)", sets: 3, reps: "12 / side", note: "Better constant tension than dumbbell" },
          { name: "Tricep overhead extension + skull crushers superset", sets: 3, reps: "12", note: "Arms are secondary — don't overtrain" }
        ]},
        { title: "Core Finisher", kind: "core", note: "8 min", items: [
          { name: "Bicycle crunches (slow, controlled)", sets: 3, reps: "20", note: "Don't rush — obliques and rectus both active" },
          { name: "Hollow body hold", sets: 3, reps: "30s hold", note: "Keep your lower back supported and bend your knees to make it easier." }
        ]},
        { title: "Cardio — Steady", kind: "cardio", note: "15 min", items: [
          { name: "Rowing machine", reps: "moderate intensity", note: "Full body — lightly hits back and arms" }
        ]}
      ]
    },

    day5: {
      label: "Friday", focus: "Pull — Back width & thickness",
      secondary: "Strength accessories + steady cardio",
      sections: [
        { title: "Main Work", kind: "main", items: [
          { name: "Weighted pull-ups", sets: 4, reps: "6–8", note: "Add plate/belt if bodyweight is easy. Full stretch at bottom." },
          { name: "T-bar row or bent-over barbell row", sets: 4, reps: "8", note: "Keep your torso steady as you row." },
          { name: "Single arm dumbbell row", sets: 3, reps: "10 / side", note: "Full stretch at bottom, row to hip" },
          { name: "Face pull + band pull-apart superset", sets: 3, reps: "15", note: "Use controlled reps for both movements." },
          { name: "Hammer curls + reverse curls superset", sets: 3, reps: "12", note: "Keep your wrists neutral and avoid swinging." }
        ]},
        { title: "Accessories", kind: "posture", note: "5 min", items: [
          { name: "Barbell shrugs (heavy)", sets: 3, reps: "15", note: "Pause briefly at the top and lower slowly." },
          { name: "Neck flexion/extension with plate (light)", sets: 2, reps: "10", archived: true }
        ]},
        { title: "Cardio — Steady", kind: "cardio", note: "15 min", items: [
          { name: "Incline treadmill walk", reps: "steady, low stress", note: "Choose a comfortable pace." }
        ]}
      ]
    },

    day6: {
      label: "Saturday", focus: "Legs — Quad dominant",
      secondary: "Core circuit + cardio",
      sections: [
        { title: "Main Work", kind: "main", items: [
          { name: "Front squat or goblet squat", sets: 4, reps: "8", note: "Use a comfortable stance and controlled depth." },
          { name: "Bulgarian split squat", sets: 3, reps: "10 / leg", note: "Use support for balance if needed." },
          { name: "Leg extension", sets: 3, reps: "15", note: "Lift and lower under control." },
          { name: "Calf raises (heavy)", sets: 4, reps: "20", note: "Full stretch at bottom — don't bounce." }
        ]},
        { title: "Core Circuit", kind: "core", note: "10 min", items: [
          { name: "Hanging leg raises", sets: 3, reps: "15", note: "Go slow — don't swing" },
          { name: "Cable crunch (kneeling)", sets: 3, reps: "15", note: "Exhale as you curl your torso down." },
          { name: "Side plank + hip dip", sets: 3, reps: "30s / side", note: "Keep your shoulder stacked over your elbow." }
        ]},
        { title: "Cardio — Run", kind: "cardio", note: "20 min", items: [
          { name: "Outdoor or treadmill run", reps: "Easy or moderate pace", note: "Mix in walking breaks as needed." }
        ]}
      ]
    },

    day7: {
      label: "Sunday", focus: "Full rest", rest: true,
      secondary: "Rest or try an easy walk.",
      sections: [
        { title: "Recovery", kind: "rest", items: [
          { name: "Rest / light 20-min walk", note: "Take an easy walk if you feel like moving." }
        ]}
      ]
    }
  }
};
