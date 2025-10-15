import {
  ActivityLevel,
  Goal,
  Sex
} from "./fitness-calculator.enums";

export const activityLevelMultipliers: { [key in ActivityLevel]: number } = {
  [ActivityLevel.Sedentary]: 1.2,
  [ActivityLevel.LightlyActive]: 1.375,
  [ActivityLevel.ModeratelyActive]: 1.55,
  [ActivityLevel.VeryActive]: 1.725,
  [ActivityLevel.ExtraActive]: 1.9
};

export const bmrOffset: { [key in Sex]: number } = {
  [Sex.Male]: 5,
  [Sex.Female]: -161,
};

export const goalModifiers: { [key in Goal]: number } = {
  [Goal.LoseWeight]: -500,
  [Goal.MaintainWeight]: 0,
  [Goal.GainWeight]: 500
};
