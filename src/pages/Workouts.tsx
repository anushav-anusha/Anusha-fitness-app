import { useFitness } from '../hooks/useFitness';
import WorkoutItem from '../components/workouts/WorkoutItem';

export const Workouts = () => {
  const { workouts } = useFitness();

  return (
    <div>
      <h2>Workouts</h2>
      {workouts.map(w => (
        <WorkoutItem key={w.id} workout={w} />
      ))}
    </div>
  );
};