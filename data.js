/* Plan data for Fitness System. Week index: 0 = Sunday ... 6 = Saturday. */
var PLANS = {
  "home-beginner": {
    name: "Home Beginner",
    place: "home",
    level: "beginner",
    sub: "No equipment. About 20 minutes.",
    tip: "Do the push-up on the wall first. Move to the table only when 3 x 12 feels easy.",
    week: [
      { type: "rest", title: "Rest", focus: "Sleep 8 hours, eat protein", min: 0, ex: [] },
      { type: "workout", title: "Push and Core", focus: "Chest, shoulders, belly", min: 22, ex: [
        { n: "Wall push-up", s: "3 sets x 10 reps", r: "60 sec", how: "Stand one arm away from a wall, hands at shoulder height, bend the elbows and push back slowly." },
        { n: "Table push-up", s: "2 sets x 6 reps", r: "60 sec", how: "Hands on the edge of a table, body straight, lower the chest to the table and push up." },
        { n: "Plank", s: "3 sets x 20 sec", r: "45 sec", how: "Elbows under the shoulders, body in one straight line, squeeze the belly." },
        { n: "Knee push-up", s: "2 sets x 5 reps", r: "60 sec", how: "Knees on the floor, hands a little wide, go down slow and come up." }
      ]},
      { type: "walk", title: "Walk 20 min", focus: "Light day", min: 20, ex: [] },
      { type: "workout", title: "Legs and Glutes", focus: "Legs, hips", min: 22, ex: [
        { n: "Bodyweight squat", s: "3 sets x 12 reps", r: "60 sec", how: "Feet shoulder width, sit back like a chair, chest up, stand tall." },
        { n: "Glute bridge", s: "3 sets x 12 reps", r: "45 sec", how: "Lie on your back, knees bent, lift the hips and squeeze at the top." },
        { n: "Reverse lunge", s: "2 sets x 8 each leg", r: "60 sec", how: "Step back, drop the back knee, push through the front foot." },
        { n: "Calf raise", s: "3 sets x 15 reps", r: "30 sec", how: "Stand tall, rise on the toes, come down slow." }
      ]},
      { type: "rest", title: "Rest", focus: "Full rest day", min: 0, ex: [] },
      { type: "workout", title: "Pull and Core", focus: "Back, arms, belly", min: 22, ex: [
        { n: "Towel row", s: "3 sets x 10 reps", r: "60 sec", how: "Loop a towel round a door handle, hold both ends and pull to your ribs." },
        { n: "Superman", s: "3 sets x 10 reps", r: "45 sec", how: "Lie face down, lift arms and legs, hold 2 sec, lower slow." },
        { n: "Dead bug", s: "3 sets x 8 each side", r: "45 sec", how: "On your back, push the lower back down, stretch the opposite arm and leg out slow." },
        { n: "Leg raise", s: "2 sets x 8 reps", r: "45 sec", how: "Lie flat, legs straight, lift to 45 degrees, lower without touching the floor." }
      ]},
      { type: "walk", title: "Walk 20 min", focus: "Light day", min: 20, ex: [] },
      { type: "rest", title: "Rest", focus: "Full rest day", min: 0, ex: [] }
    ]
  },

  "gym-beginner": {
    name: "Gym Beginner",
    place: "gym",
    level: "beginner",
    sub: "Machines and light weights. About 35 minutes.",
    tip: "Start light. Add a little weight only when the last 2 reps feel easy.",
    week: [
      { type: "rest", title: "Rest", focus: "Sleep 8 hours, eat protein", min: 0, ex: [] },
      { type: "workout", title: "Push Day", focus: "Chest, shoulders, triceps", min: 35, ex: [
        { n: "Machine chest press", s: "3 sets x 10 reps", r: "90 sec", how: "Back on the pad, push the handles forward, come back slow." },
        { n: "Seated shoulder press", s: "3 sets x 10 reps", r: "90 sec", how: "Sit tall, press the dumbbells up, elbows not locked at the top." },
        { n: "Triceps pushdown", s: "3 sets x 12 reps", r: "60 sec", how: "Elbows glued to the sides, push down, control the way up." },
        { n: "Plank", s: "3 sets x 30 sec", r: "45 sec", how: "Body straight, belly tight, do not let the hips drop." }
      ]},
      { type: "walk", title: "Walk 20 min", focus: "Light day", min: 20, ex: [] },
      { type: "workout", title: "Pull Day", focus: "Back, biceps", min: 35, ex: [
        { n: "Lat pulldown", s: "3 sets x 10 reps", r: "90 sec", how: "Pull the bar to the chest, elbows down, no swinging." },
        { n: "Seated cable row", s: "3 sets x 10 reps", r: "90 sec", how: "Chest up, pull to the belly, squeeze the back." },
        { n: "Dumbbell curl", s: "3 sets x 12 reps", r: "60 sec", how: "Elbows still, curl up, lower slow." },
        { n: "Face pull", s: "2 sets x 15 reps", r: "45 sec", how: "Pull the rope to the face, elbows high, for the shoulders." }
      ]},
      { type: "walk", title: "Walk 20 min", focus: "Light day", min: 20, ex: [] },
      { type: "workout", title: "Leg Day", focus: "Legs, glutes", min: 35, ex: [
        { n: "Leg press", s: "3 sets x 12 reps", r: "90 sec", how: "Feet flat, push through the heels, do not lock the knees hard." },
        { n: "Leg curl machine", s: "3 sets x 12 reps", r: "60 sec", how: "Curl the pad to the glutes, lower slow." },
        { n: "Goblet squat", s: "3 sets x 10 reps", r: "90 sec", how: "Hold one dumbbell at the chest, sit down between the knees." },
        { n: "Standing calf raise", s: "3 sets x 15 reps", r: "45 sec", how: "Up on the toes, hold 1 sec at the top." }
      ]},
      { type: "rest", title: "Rest", focus: "Full rest day", min: 0, ex: [] },
      { type: "rest", title: "Rest", focus: "Full rest day", min: 0, ex: [] }
    ]
  },

  "home-intermediate": {
    name: "Home Intermediate",
    place: "home",
    level: "intermediate",
    sub: "One bag or one dumbbell. About 35 minutes.",
    tip: "The bag is your dumbbell. Slow down on the way back, that is where the muscle grows.",
    week: [
      { type: "rest", title: "Rest", focus: "Sleep 8 hours, eat protein", min: 0, ex: [] },
      { type: "workout", title: "Push", focus: "Chest, shoulders", min: 35, ex: [
        { n: "Bag floor press", s: "3 sets x 10 reps", r: "90 sec", how: "Lie on the floor, bag on the chest, press up, elbows to the floor." },
        { n: "Bag shoulder press", s: "3 sets x 10 reps", r: "90 sec", how: "Stand tall, press the bag overhead, belly tight." },
        { n: "Feet-up push-up", s: "3 sets x 8 reps", r: "90 sec", how: "Feet on a chair, hands on the floor, lower the chest." },
        { n: "Plank", s: "3 sets x 40 sec", r: "45 sec", how: "Body in one line, do not hold the breath." }
      ]},
      { type: "workout", title: "Legs", focus: "Legs, glutes", min: 35, ex: [
        { n: "Bag goblet squat", s: "4 sets x 10 reps", r: "90 sec", how: "Bag at the chest, sit down slow, drive up." },
        { n: "Bag deadlift", s: "3 sets x 10 reps", r: "90 sec", how: "Hinge at the hips, flat back, stand up by squeezing the glutes." },
        { n: "Split squat", s: "3 sets x 8 each leg", r: "90 sec", how: "One foot forward, drop straight down, push up." },
        { n: "Calf raise", s: "3 sets x 20 reps", r: "45 sec", how: "Rise on the toes, slow down." }
      ]},
      { type: "rest", title: "Rest", focus: "Full rest day", min: 0, ex: [] },
      { type: "workout", title: "Pull", focus: "Back, biceps", min: 35, ex: [
        { n: "Bag bent-over row", s: "4 sets x 10 reps", r: "90 sec", how: "Hinge forward, flat back, pull the bag to the belly." },
        { n: "Bag curl", s: "3 sets x 12 reps", r: "60 sec", how: "Elbows still, curl up, lower slow." },
        { n: "Towel row", s: "3 sets x 12 reps", r: "60 sec", how: "Towel round a door handle, pull the chest to the hands." },
        { n: "Superman", s: "3 sets x 12 reps", r: "45 sec", how: "Lift arms and legs, hold 2 sec." }
      ]},
      { type: "workout", title: "Full Body", focus: "Everything, short", min: 30, ex: [
        { n: "Bag thruster", s: "3 sets x 10 reps", r: "90 sec", how: "Squat with the bag at the chest, stand and press it up." },
        { n: "Knee push-up", s: "3 sets x 8 reps", r: "90 sec", how: "Knees down, chest to the floor, push up." },
        { n: "Reverse lunge", s: "3 sets x 10 each leg", r: "60 sec", how: "Step back, drop the knee, push up." },
        { n: "Leg raise", s: "3 sets x 10 reps", r: "45 sec", how: "Legs straight, lift to 45 degrees, lower slow." }
      ]},
      { type: "walk", title: "Walk 25 min", focus: "Light day", min: 25, ex: [] },
      { type: "rest", title: "Rest", focus: "Full rest day", min: 0, ex: [] }
    ]
  },

  "gym-intermediate": {
    name: "Gym Intermediate",
    place: "gym",
    level: "intermediate",
    sub: "Upper and lower split, 4 days. About 55 minutes.",
    tip: "Add 2.5 kg on the big lifts when you hit the top of the rep range on all sets.",
    week: [
      { type: "rest", title: "Rest", focus: "Sleep 8 hours, eat protein", min: 0, ex: [] },
      { type: "workout", title: "Upper A", focus: "Chest, back, shoulders", min: 55, ex: [
        { n: "Barbell bench press", s: "4 sets x 6-8 reps", r: "120 sec", how: "Feet planted, bar to the chest, press up." },
        { n: "Barbell row", s: "4 sets x 6-8 reps", r: "120 sec", how: "Hinge forward, flat back, pull to the belly." },
        { n: "Seated dumbbell press", s: "3 sets x 8-10 reps", r: "90 sec", how: "Sit tall, press up, do not arch the back." },
        { n: "Lat pulldown", s: "3 sets x 10 reps", r: "90 sec", how: "Pull to the chest, elbows down." },
        { n: "Lateral raise", s: "3 sets x 15 reps", r: "45 sec", how: "Light weight, arms out to the sides, small movement." }
      ]},
      { type: "workout", title: "Lower A", focus: "Squat, hamstrings", min: 55, ex: [
        { n: "Back squat", s: "4 sets x 6-8 reps", r: "150 sec", how: "Bar on the back, sit down between the knees, drive up." },
        { n: "Romanian deadlift", s: "3 sets x 8-10 reps", r: "120 sec", how: "Hinge at the hips, bar close to the legs, feel the hamstrings." },
        { n: "Leg press", s: "3 sets x 12 reps", r: "90 sec", how: "Feet flat, push through the heels." },
        { n: "Standing calf raise", s: "4 sets x 15 reps", r: "45 sec", how: "Full stretch at the bottom, squeeze at the top." },
        { n: "Plank", s: "3 sets x 40 sec", r: "45 sec", how: "Body straight, belly tight." }
      ]},
      { type: "walk", title: "Walk 25 min", focus: "Light day", min: 25, ex: [] },
      { type: "workout", title: "Upper B", focus: "Back, arms", min: 55, ex: [
        { n: "Incline dumbbell press", s: "4 sets x 8-10 reps", r: "90 sec", how: "Bench at 30 degrees, press up and slightly in." },
        { n: "Pull-up or assisted pull-up", s: "3 sets x 6-8 reps", r: "120 sec", how: "Pull the chest to the bar, lower slow." },
        { n: "Seated cable row", s: "3 sets x 10 reps", r: "90 sec", how: "Chest up, pull to the belly, squeeze." },
        { n: "Dumbbell curl", s: "3 sets x 12 reps", r: "60 sec", how: "Elbows still, curl up, lower slow." },
        { n: "Overhead triceps extension", s: "3 sets x 12 reps", r: "60 sec", how: "Elbows near the head, stretch and press." }
      ]},
      { type: "workout", title: "Lower B", focus: "Deadlift, legs", min: 55, ex: [
        { n: "Deadlift", s: "3 sets x 5 reps", r: "180 sec", how: "Bar over the middle of the foot, flat back, stand up strong." },
        { n: "Hack squat or leg press", s: "3 sets x 8 reps", r: "120 sec", how: "Controlled down, push up through the whole foot." },
        { n: "Walking lunge", s: "3 sets x 10 each leg", r: "90 sec", how: "Long step, back knee down, push up." },
        { n: "Leg curl", s: "3 sets x 12 reps", r: "60 sec", how: "Curl to the glutes, lower slow." },
        { n: "Hanging knee raise", s: "3 sets x 10 reps", r: "60 sec", how: "Hang, raise the knees to the chest, no swinging." }
      ]},
      { type: "rest", title: "Rest", focus: "Full rest day", min: 0, ex: [] },
      { type: "rest", title: "Rest", focus: "Full rest day", min: 0, ex: [] }
    ]
  }
};

var LEVELS = [
  { xp: 0, name: "Rookie" },
  { xp: 80, name: "Starter" },
  { xp: 200, name: "Builder" },
  { xp: 400, name: "Grinder" },
  { xp: 700, name: "Athlete" },
  { xp: 1100, name: "Beast" },
  { xp: 1600, name: "Machine" },
  { xp: 2300, name: "Legend" }
];
