import { ActivityLevel } from "./fitness-calculator.enums";
import { WorkoutData } from './fitness-calculator.models';

export const workoutActivityLevelMap: any = {
  running: {
    beginner: ActivityLevel.LightlyActive,
    intermediate: ActivityLevel.ModeratelyActive,
    advanced: ActivityLevel.VeryActive,
  },
  weightlifting: {
    beginner: ActivityLevel.LightlyActive,
    intermediate: ActivityLevel.ModeratelyActive,
    advanced: ActivityLevel.VeryActive,
  }
};

export const activityLevelValue: any = {
  [ActivityLevel.Sedentary]: 1,
  [ActivityLevel.LightlyActive]: 2,
  [ActivityLevel.ModeratelyActive]: 3,
  [ActivityLevel.VeryActive]: 4,
  [ActivityLevel.ExtraActive]: 5,
};

export const WORKOUT_DATA: WorkoutData = {
  running: {
    name: 'Running',
    levels: {
      beginner: {
        name: 'Beginner Runner (Couch to 5K style)',
        description: 'A 3-day/week plan focusing on a run/walk method to build stamina.',
        schedule: [
          { day: 'Day 1', routine: '5-min walk warm-up. Alt. 60s jog / 90s walk for 20 mins. Cool-down.' },
          { day: 'Day 2', routine: 'Rest or cross-train.' },
          { day: 'Day 3', routine: '5-min walk warm-up. Alt. 90s jog / 2-min walk for 21 mins. Cool-down.' },
          { day: 'Day 4', routine: 'Rest.' },
          { day: 'Day 5', routine: '5-min walk warm-up. 2x (90s jog/90s walk + 3m jog/3m walk). Cool-down.' },
          { day: 'Day 6-7', routine: 'Rest.' },
        ]
      },
      intermediate: {
        name: 'Intermediate Runner (10K Training Focus)',
        description: 'A 4-day/week plan to improve 10K time, incorporating tempo and interval runs.',
        schedule: [
          { day: 'Day 1', routine: 'Tempo Run: 10-min warm-up, 15-20 mins at a comfortably hard pace, 10-min cool-down.' },
          { day: 'Day 2', routine: 'Easy Run: 3-4 miles at a conversational pace.' },
          { day: 'Day 3', routine: 'Rest or cross-train.' },
          { day: 'Day 4', routine: 'Intervals: 10-min warm-up, 6x 400m at a fast pace with 400m jog recovery, 10-min cool-down.' },
          { day: 'Day 5', routine: 'Rest.' },
          { day: 'Day 6', routine: 'Long Run: 5-7 miles at an easy, conversational pace.' },
          { day: 'Day 7', routine: 'Rest.' },
        ]
      },
      advanced: {
        name: 'Advanced Runner (Half-Marathon Focus)',
        description: 'A 5-day/week plan for experienced runners targeting a half-marathon, with higher mileage and varied speed work.',
        schedule: [
          { day: 'Day 1', routine: 'Speed Work: 10-min warm-up, 5x 800m at 5K pace with 400m jog recovery, 10-min cool-down.' },
          { day: 'Day 2', routine: 'Easy Run: 5-6 miles.' },
          { day: 'Day 3', routine: 'Tempo Run: 10-min warm-up, 25-30 mins at half-marathon pace, 10-min cool-down.' },
          { day: 'Day 4', routine: 'Rest or cross-train.' },
          { day: 'Day 5', routine: 'Easy Run: 4-5 miles.' },
          { day: 'Day 6', routine: 'Long Run: 8-10 miles at an easy pace.' },
          { day: 'Day 7', routine: 'Rest.' },
        ]
      }
    }
  },
  weightlifting: {
    name: 'Weightlifting',
    levels: {
      beginner: {
        name: 'Beginner (3-Day Full Body)',
        description: 'Focuses on compound movements to build foundational strength. Alternate Workout A and B on 3 non-consecutive days.',
        workouts: {
          'Day 1: Workout A': [{ exercise: 'Squats', sets: '3', reps: '8-12' }, { exercise: 'Bench Press', sets: '3', reps: '8-12' }, { exercise: 'Barbell Row', sets: '3', reps: '8-12' }],
          'Day 2: Rest': null,
          'Day 3: Workout B': [{ exercise: 'Deadlifts', sets: '2', reps: '6-8' }, { exercise: 'Overhead Press', sets: '3', reps: '8-12' }, { exercise: 'Lat Pulldowns', sets: '3', reps: '10-15' }],
          'Day 4: Rest': null,
          'Day 5: Workout A': [{ exercise: 'Squats', sets: '3', reps: '8-12' }, { exercise: 'Bench Press', sets: '3', reps: '8-12' }, { exercise: 'Barbell Row', sets: '3', reps: '8-12' }],
          'Day 6: Rest': null,
          'Day 7: Workout B': [{ exercise: 'Deadlifts', sets: '2', reps: '6-8' }, { exercise: 'Overhead Press', sets: '3', reps: '8-12' }, { exercise: 'Lat Pulldowns', sets: '3', reps: '10-15' }]
        }
      },
      intermediate: {
        name: 'Intermediate (4-Day Push/Pull/Legs)',
        description: 'A PPL split hitting each muscle group roughly every 4-5 days.',
        workouts: {
          'Day 1: Push': [{ exercise: 'Bench Press', sets: '4', reps: '6-8' }, { exercise: 'Overhead Press', sets: '3', reps: '8-10' }, { exercise: 'Incline Dumbbell Press', sets: '3', reps: '10-12' }, { exercise: 'Triceps Pushdown', sets: '3', reps: '10-15' }],
          'Day 2: Rest': null,
          'Day 3: Pull': [{ exercise: 'Pull-Ups (or Lat Pulldowns)', sets: '4', reps: '6-10' }, { exercise: 'Barbell Row', sets: '4', reps: '8-10' }, { exercise: 'Face Pulls', sets: '3', reps: '15-20' }, { exercise: 'Bicep Curls', sets: '3', reps: '10-15' }],
          'Day 4: Rest': null,
          'Day 5: Legs': [{ exercise: 'Squats', sets: '4', reps: '6-8' }, { exercise: 'Romanian Deadlifts', sets: '3', reps: '10-12' }, { exercise: 'Leg Press', sets: '3', reps: '10-15' }, { exercise: 'Calf Raises', sets: '4', reps: '15-20' }],
          'Day 6: Rest': null,
          'Day 7: Push': [{ exercise: 'Bench Press', sets: '4', reps: '6-8' }, { exercise: 'Overhead Press', sets: '3', reps: '8-10' }, { exercise: 'Incline Dumbbell Press', sets: '3', reps: '10-12' }, { exercise: 'Triceps Pushdown', sets: '3', reps: '10-15' }]
        }
      },
      advanced: {
        name: 'Advanced (6-Day Push/Pull/Legs)',
        description: 'A high-frequency PPL split for advanced lifters, hitting each muscle group twice a week.',
        workouts: {
          'Day 1: Push': [{ exercise: 'Barbell Bench Press', sets: '4', reps: '5-8' }, { exercise: 'Incline Dumbbell Press', sets: '3', reps: '8-12' }, { exercise: 'Overhead Press', sets: '3', reps: '6-10' }, { exercise: 'Lateral Raises', sets: '4', reps: '10-15' }, { exercise: 'Triceps Pushdown', sets: '4', reps: '10-15' }],
          'Day 2: Pull': [{ exercise: 'Deadlifts', sets: '1', reps: '3-5' }, { exercise: 'Pull-Ups', sets: '4', reps: 'AMRAP' }, { exercise: 'Barbell Row', sets: '4', reps: '6-10' }, { exercise: 'Face Pulls', sets: '3', reps: '15-20' }, { exercise: 'Bicep Curls', sets: '4', reps: '10-15' }],
          'Day 3: Legs': [{ exercise: 'Barbell Squats', sets: '4', reps: '5-8' }, { exercise: 'Leg Press', sets: '3', reps: '10-15' }, { exercise: 'Leg Curls', sets: '3', reps: '10-15' }, { exercise: 'Glute Bridges', sets: '3', reps: '12-15' }, { exercise: 'Seated Calf Raises', sets: '3', reps: '15-20' }],
          'Day 4: Push (Light)': [{ exercise: 'Incline Dumbbell Press', sets: '3', reps: '10-15' }, { exercise: 'Machine Shoulder Press', sets: '3', reps: '10-15' }, { exercise: 'Cable Flyes', sets: '3', reps: '12-15' }, { exercise: 'Overhead Triceps Ext.', sets: '3', reps: '12-15' }],
          'Day 5: Pull (Light)': [{ exercise: 'Lat Pulldowns', sets: '3', reps: '10-15' }, { exercise: 'Seated Cable Rows', sets: '3', reps: '10-15' }, { exercise: 'Reverse Pec Deck', sets: '3', reps: '12-15' }, { exercise: 'Hammer Curls', sets: '3', reps: '12-15' }],
          'Day 6: Legs (Light)': [{ exercise: 'Front Squats', sets: '3', reps: '8-12' }, { exercise: 'Leg Extensions', sets: '3', reps: '12-15' }, { exercise: 'Glute Bridges', sets: '3', reps: '12-15' }, { exercise: 'Seated Calf Raises', sets: '3', reps: '15-20' }],
          'Day 7: Rest': null
        }
      }
    }
  }
};