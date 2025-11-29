
'use client';

import { useState, useEffect, useCallback } from 'react';
import { useFirebase } from '@/firebase';
import { collection, addDoc, doc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { useToast } from './use-toast';
import { useLastActivePumpLog, OperatorProfile } from './use-pump-data';

interface ActiveSession {
  status: 'ON' | 'OFF';
  logId: string | null;
  lastOnTime: string | null;
}

const PUMP_SESSION_KEY = 'jalsaathi_pump_session';

export function usePumpSession(operatorId: string | null | undefined, operatorProfile: OperatorProfile | null) {
  const { firestore } = useFirebase();
  const { toast } = useToast();

  const [activeSession, setActiveSession] = useState<ActiveSession>({ status: 'OFF', logId: null, lastOnTime: null });
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  // Hook to find the last *unfinished* log from Firestore on initial load
  const { data: lastActiveLog, isLoading: isLoadingLastLog } = useLastActivePumpLog(operatorId);

  // 1. Initialize session from localStorage or Firestore
  useEffect(() => {
    if (isLoadingLastLog) return;

    // Check localStorage first
    const savedSessionRaw = localStorage.getItem(PUMP_SESSION_KEY);
    if (savedSessionRaw) {
        try {
            const savedSession = JSON.parse(savedSessionRaw);
            if (savedSession.logId && savedSession.lastOnTime) {
                setActiveSession({ status: 'ON', ...savedSession });
                setIsLoading(false);
                return;
            }
        } catch (e) {
            localStorage.removeItem(PUMP_SESSION_KEY);
        }
    }
    
    // If nothing in localStorage, check Firestore for an unfinished log
    if (lastActiveLog) {
      setActiveSession({ status: 'ON', logId: lastActiveLog.id, lastOnTime: lastActiveLog.onTime });
      localStorage.setItem(PUMP_SESSION_KEY, JSON.stringify({ logId: lastActiveLog.id, lastOnTime: lastActiveLog.onTime }));
    }

    setIsLoading(false);
  }, [lastActiveLog, isLoadingLastLog]);

  // 2. Timer for elapsed time
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (activeSession.status === 'ON' && activeSession.lastOnTime) {
      interval = setInterval(() => {
        const now = new Date();
        const onTime = new Date(activeSession.lastOnTime!);
        setElapsedSeconds(Math.floor((now.getTime() - onTime.getTime()) / 1000));
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [activeSession]);

  // 3. PUMP ON action
  const startPump = useCallback(async () => {
    if (!firestore || !operatorId || !operatorProfile) {
      toast({ variant: 'destructive', title: 'Cannot start pump', description: 'User or configuration is not available.' });
      return;
    }
    
    setIsLoading(true);
    try {
      const onTime = new Date();
      const logsRef = collection(firestore, `pumpLogs/${operatorId}/logs`);
      const newLogRef = await addDoc(logsRef, {
        onTime: onTime.toISOString(),
        operatorId: operatorId,
      });

      const newSession = {
        status: 'ON' as const,
        logId: newLogRef.id,
        lastOnTime: onTime.toISOString(),
      };
      
      localStorage.setItem(PUMP_SESSION_KEY, JSON.stringify({ logId: newLogRef.id, lastOnTime: newSession.lastOnTime }));
      setActiveSession(newSession);
      setElapsedSeconds(0);

      toast({ title: 'Pump ON', description: 'A new pump session has started.' });
    } catch (error) {
      console.error(error);
      toast({ variant: 'destructive', title: 'Error', description: 'Could not start the pump session.' });
    } finally {
        setIsLoading(false);
    }
  }, [firestore, operatorId, operatorProfile, toast]);

  // 4. PUMP OFF action
  const stopPump = useCallback(async () => {
    if (!firestore || !operatorId || !operatorProfile || !activeSession.logId || !activeSession.lastOnTime) {
      toast({ variant: 'destructive', title: 'Cannot stop pump', description: 'No active session found.' });
      return;
    }

    setIsLoading(true);
    try {
        const offTime = new Date();
        const onTime = new Date(activeSession.lastOnTime);
        
        const durationMinutes = (offTime.getTime() - onTime.getTime()) / (1000 * 60);
        const durationHours = durationMinutes / 60;
        
        const waterProducedLiters = operatorProfile.dischargeRate * durationMinutes;
        const energyUsedKWh = operatorProfile.motorHP * 0.746 * durationHours;

        const logRef = doc(firestore, `pumpLogs/${operatorId}/logs/${activeSession.logId}`);
        await updateDoc(logRef, {
            offTime: offTime.toISOString(),
            durationHours: Number(durationHours.toFixed(4)),
            waterProducedLiters: Number(waterProducedLiters.toFixed(2)),
            energyUsedKWh: Number(energyUsedKWh.toFixed(4)),
        });
        
        localStorage.removeItem(PUMP_SESSION_KEY);
        setActiveSession({ status: 'OFF', logId: null, lastOnTime: null });
        setElapsedSeconds(0);

        toast({ title: 'Pump OFF', description: 'Session ended and log saved.' });
    } catch (error) {
        console.error(error);
        toast({ variant: 'destructive', title: 'Error', description: 'Could not stop the pump session.' });
    } finally {
        setIsLoading(false);
    }
  }, [firestore, operatorId, operatorProfile, activeSession, toast]);

  return { 
    activeSession, 
    startPump, 
    stopPump, 
    elapsedSeconds, 
    isReady: !isLoading,
    isLoading
  };
}
