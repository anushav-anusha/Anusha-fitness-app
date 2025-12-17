import React, { createContext, useContext, useState } from 'react';
import type { Workout } from '../models/Workout';

interface FitnessContextType {
  workouts: Workout[];
  addWorkout: (workout: Workout) => void;
}

const FitnessContext = createContext<FitnessContextType | undefined>(undefined);

export const FitnessProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [workouts, setWorkouts] = useState<Workout[]>([
    { id: '1', name: 'Running', duration: 30, caloriesBurned: 300, date: '2025-01-01' }
  ]);

  const addWorkout = (workout: Workout) => {
    setWorkouts(prev => [...prev, workout]);
  };

  return (
    <FitnessContext.Provider value={{ workouts, addWorkout }}>
      {children}
    </FitnessContext.Provider>
  );
};

export const useFitnessContext = () => {
  const ctx = useContext(FitnessContext);
  if (!ctx) throw new Error('Must be used inside provider');
  return ctx;
};