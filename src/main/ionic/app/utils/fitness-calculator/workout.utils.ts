
import { WORKOUT_DATA } from "./workout.data";
import {
  RunningWorkoutLevel,
  WeightliftingWorkoutLevel,
  WorkoutData,
  WorkoutLevels
} from "./fitness-calculator.models";

export function objectKeys<T extends object>(obj: T): Array<keyof T> {
  return Object.keys(obj) as Array<keyof T>;
}

export function getWorkoutTypeName(workoutTypeKey: keyof WorkoutData): string {
  return WORKOUT_DATA[workoutTypeKey].name;
}

export function getWorkoutLevels(workoutTypeKey: keyof WorkoutData): Array<keyof WorkoutLevels> {
  return objectKeys(WORKOUT_DATA[workoutTypeKey].levels);
}

export function getWorkoutLevelName(workoutTypeKey: keyof WorkoutData, levelKey: keyof WorkoutLevels): string {
  return WORKOUT_DATA[workoutTypeKey].levels[levelKey].name;
}

export function isRunningWorkoutLevel(workout: RunningWorkoutLevel | WeightliftingWorkoutLevel): workout is RunningWorkoutLevel {
  return (workout as RunningWorkoutLevel).schedule !== undefined;
}

export function isWeightliftingWorkoutLevel(workout: RunningWorkoutLevel | WeightliftingWorkoutLevel): workout is WeightliftingWorkoutLevel {
  return (workout as WeightliftingWorkoutLevel).workouts !== undefined;
}
