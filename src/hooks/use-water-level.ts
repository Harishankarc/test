'use client';

import { useState, useEffect, useCallback } from 'react';
import { useToast } from './use-toast';
import { formatDistanceToNow } from 'date-fns';

const WATER_LEVEL_KEY_PREFIX = 'jalsaathi_water_level_';

interface WaterLevelState {
  level: number;
  timestamp: string;
}

export function useWaterLevel(tankId: string, defaultLevel = 50) {
  const { toast } = useToast();
  const storageKey = `${WATER_LEVEL_KEY_PREFIX}${tankId}`;
  
  const [level, setLevel] = useState<number>(defaultLevel);
  const [lastUpdated, setLastUpdated] = useState<string>('Never');
  const [isUpdating, setIsUpdating] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  // Initialize state from localStorage
  useEffect(() => {
    try {
      const item = window.localStorage.getItem(storageKey);
      if (item) {
        const storedState: WaterLevelState = JSON.parse(item);
        setLevel(storedState.level);
        setLastUpdated(formatDistanceToNow(new Date(storedState.timestamp), { addSuffix: true }));
      }
    } catch (error) {
      console.warn(`Error reading water level from localStorage for ${tankId}:`, error);
      // Use default level if there's an error
      setLevel(defaultLevel);
    }
    setIsInitialized(true);
  }, [storageKey, defaultLevel]);

  // Function to update the level
  const updateLevel = useCallback((newLevel: number, showToast = true) => {
    setIsUpdating(true);
    try {
      const newState: WaterLevelState = {
        level: newLevel,
        timestamp: new Date().toISOString(),
      };
      window.localStorage.setItem(storageKey, JSON.stringify(newState));
      setLevel(newLevel);
      setLastUpdated(formatDistanceToNow(new Date(newState.timestamp), { addSuffix: true }));
      
      if (showToast) {
        toast({
          title: 'Water Level Updated',
          description: `Main OHT level manually set to ${newLevel}%.`,
        });
      }

    } catch (error) {
      console.error(`Failed to save water level for ${tankId}:`, error);
      toast({
        variant: 'destructive',
        title: 'Update Failed',
        description: 'Could not save the new water level.',
      });
    } finally {
        // Simulate a short delay to give user feedback
        setTimeout(() => setIsUpdating(false), 300);
    }
  }, [storageKey, tankId, toast]);

  // Listen for storage changes to sync across tabs/components
  useEffect(() => {
    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === storageKey && event.newValue) {
        try {
          const newState: WaterLevelState = JSON.parse(event.newValue);
          setLevel(newState.level);
          setLastUpdated(formatDistanceToNow(new Date(newState.timestamp), { addSuffix: true }));
        } catch (error) {
          console.warn(`Error parsing storage update for ${tankId}:`, error);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [storageKey, tankId]);
  
  return { level, lastUpdated, updateLevel, isUpdating, isLoading: !isInitialized };
}
