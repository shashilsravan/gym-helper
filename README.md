# Gym Diary

A mobile-first workout and nutrition diary. It runs as a static site without accounts, a backend, or a build step.

- **Today** — choose a workout and date, log sets or timed activity, and see workout progress, macro progress, and estimated active calories for the day.
- **Macros** — log calories, protein, carbs, fat, and water. Each configured target shows progress up to its goal and flags intake above an optional upper limit.
- **History** — view workout and nutrition progress by day and monthly intake averages.
- **Plan** — compare the weekly schedule for your goal, see how to progress, set your own daily targets, log body weight, and export or import your data.

## Workout schedules

Athletic / Lean Muscle allots 60 minutes Monday through Friday and 70 minutes on Saturday, including warm-up, rests, and cool-down. It has five strength days, a short Friday ab finisher, and a Tuesday session that combines two 15-minute cardio stations with a bodyweight circuit and mobility. Fat Loss and Muscle Gain allot 70 minutes to each workout. Fat Loss pairs strength with steady cardio. Muscle Gain uses four upper/lower lifting sessions. General Fitness retains its shorter sessions. Open **Plan** for the weekly schedule and progression guidance. **Today** shows the time allotted to each block. Earlier workout logs keep their original exercise mapping. Use **Use current plan** on a saved workout date to access the latest routine.

Plan design draws on the [ACSM resistance training position stand](https://doi.org/10.1249/MSS.0000000000003897) and [CDC adult activity guidelines](https://www.cdc.gov/physical-activity-basics/guidelines/adults.html).

## Active calorie estimates

The app uses the most recent body weight logged on or before the date of the workout. For lifting, it estimates time from completed reps at three seconds each and uses lifted weight as a rough proxy for effort. For holds and cardio, it uses the duration you log. The model uses broad activity intensities informed by the [Adult Compendium of Physical Activities](https://pacompendium.com/conditioning-exercise/) and excludes resting energy and rest time between sets. It is a rough approximation and does not change food targets. Older logs without set details or durations are excluded from the estimate.

## Run locally

```sh
python3 -m http.server 4178
```

Open http://localhost:4178. On an HTTPS deployment, use your browser’s **Add to Home Screen** action to install the app. The service worker caches the app shell for offline use. Exercise GIFs load from [ExerciseGymGifsDB](https://github.com/JahelCuadrado/ExerciseGymGifsDB) through jsDelivr. You can add a GIF link for a movement that lacks one.

## Data

Logs and settings are stored in the browser for this site. Use **Plan → Backup** before switching devices, browsers, or deployment addresses, or before clearing site data. Import your JSON backup from **Plan → Import**. CSV export is also available.
