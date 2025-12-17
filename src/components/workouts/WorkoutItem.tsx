import React from 'react';
import type { Workout } from '../../models/Workout';

interface Props {
  workout: Workout;
}

const WorkoutItem: React.FC<Props> = ({ workout }) => {
  return (
    <div>
      <strong>{workout.name}</strong> - {workout.duration} mins ({workout.caloriesBurned} kcal)
    </div>
  );
};

export default React.memo(WorkoutItem);