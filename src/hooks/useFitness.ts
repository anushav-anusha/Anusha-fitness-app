import { useFitnessContext } from '../context/FitnessContext';

export const useFitness = () => {
  const { workouts, addWorkout } = useFitnessContext();

  const totalCaloriesBurned = workouts.reduce(
    (sum, w) => sum + w.caloriesBurned,
    0
  );

  return { workouts, totalCaloriesBurned, addWorkout };
};