export interface ScheduleItem {
  day: string;
  routine: string;
}

export interface RunningWorkoutLevel {
  name: string;
  description: string;
  schedule: ScheduleItem[];
}

export interface WeightliftingExercise {
  exercise: string;
  sets?: string;
  reps?: string;
}

export interface WeightliftingWorkoutLevel {
  name: string;
  description: string;
  workouts: { [key: string]: WeightliftingExercise[] | null };
}

type WorkoutLevel = RunningWorkoutLevel | WeightliftingWorkoutLevel;

export interface WorkoutLevels {
  beginner: WorkoutLevel;
  intermediate: WorkoutLevel;
  advanced: WorkoutLevel;
}

export interface WorkoutType {
  name: string;
  levels: WorkoutLevels;
}

export interface WorkoutData {
  running: WorkoutType;
  weightlifting: WorkoutType;
}