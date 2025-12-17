import { useFitness } from '../hooks/useFitness';

export const Dashboard = () => {
  const { totalCaloriesBurned } = useFitness();

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Total Calories Burned: {totalCaloriesBurned}</p>
    </div>
  );
};