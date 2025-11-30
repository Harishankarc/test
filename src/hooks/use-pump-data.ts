
'use client';

import { useFirebase, useMemoFirebase } from "@/firebase";
import { useDoc } from "@/firebase/firestore/use-doc";
import { useCollection, WithId } from "@/firebase/firestore/use-collection";
import { doc, collection, query, orderBy, limit } from "firebase/firestore";
import { useState, useEffect } from "react";
import { FAKE_PUMP_LOGS_KEY } from "./use-pump-session";

// --- Constants ---
export const FAKE_OPERATOR_PROFILE_KEY = 'jalsaathi_fake_operator_profile';

// --- Type Definitions ---

export interface OperatorProfile {
    uid: string;
    name: string;
    dischargeRate: number; // Liters per Minute
    motorHP: number; // Horsepower
    pumpType: string;
    tankHeight: number; // in meters
    tankBaseArea: number; // in square meters
    distributionNetworkDetails?: string;
}

export interface PumpLog {
    id: string;
    onTime: string; // ISO string
    offTime?: string; // ISO string
    durationHours?: number;
    waterProducedLiters?: number;
    energyUsedKWh?: number;
    operatorId: string;
}

// --- Hooks ---

/**
 * Fetches the operator-specific pump profile.
 * Falls back to FAKE DATA from local storage if no real data is found.
 * @param operatorId The UID of the operator.
 */
export const useOperatorProfile = (operatorId: string | undefined | null) => {
    const { firestore } = useFirebase();
    const [fakeProfile, setFakeProfile] = useState<WithId<OperatorProfile> | null>(null);

    const memoizedDocRef = useMemoFirebase(() => {
        if (!firestore || !operatorId) return null;
        return doc(firestore, 'operatorProfiles', operatorId);
    }, [firestore, operatorId]);
    
    const { data: realProfile, isLoading: isLoadingReal, error: realError } = useDoc<OperatorProfile>(memoizedDocRef);

    // Effect to load fake profile from local storage
    useEffect(() => {
        const loadFakeProfile = () => {
             const profileRaw = localStorage.getItem(FAKE_OPERATOR_PROFILE_KEY);
             if (profileRaw) {
                 try {
                     const parsed = JSON.parse(profileRaw);
                     // Add an 'id' to match the WithId type, using the UID.
                     setFakeProfile({ ...parsed, id: parsed.uid });
                 } catch(e) {
                     console.error("Failed to parse fake profile from storage", e);
                 }
             }
        };
        
        loadFakeProfile();

        // Listen for storage changes to update profile in real-time across components
        window.addEventListener('storage', (event) => {
            if (event.key === FAKE_OPERATOR_PROFILE_KEY) {
                loadFakeProfile();
            }
        });
        return () => window.removeEventListener('storage', (event) => {
            if (event.key === FAKE_OPERATOR_PROFILE_KEY) {
                loadFakeProfile();
            }
        });
    }, []);

    // Determine which data to return
    const dataToReturn = realProfile || fakeProfile;
    const isLoading = isLoadingReal && !dataToReturn;

    return { data: dataToReturn, isLoading, error: realError };
}


/**
 * Fetches the pump logs for a specific operator, ordered by most recent.
 * FALLS BACK TO FAKE DATA from local storage if no real data is found.
 * @param operatorId The UID of the operator.
 */
export const usePumpLogs = (operatorId: string | undefined | null) => {
    const { firestore } = useFirebase();
    const [fakeLogs, setFakeLogs] = useState<WithId<PumpLog>[]>([]);

    const memoizedQuery = useMemoFirebase(() => {
        if (!firestore || !operatorId) return null;
        const logsRef = collection(firestore, `pumpLogs/${operatorId}/logs`);
        return query(logsRef, orderBy('onTime', 'desc'));
    }, [firestore, operatorId]);

    const { data: realLogs, isLoading: isLoadingReal, error: realError } = useCollection<PumpLog>(memoizedQuery);

    // Effect to load fake logs from local storage
    useEffect(() => {
        const loadFakeLogs = () => {
            const logsRaw = localStorage.getItem(FAKE_PUMP_LOGS_KEY);
            if (logsRaw) {
                try {
                    setFakeLogs(JSON.parse(logsRaw));
                } catch (e) {
                    console.error("Failed to parse fake logs from storage", e);
                }
            }
        };

        loadFakeLogs();

        // Listen for storage changes to update logs in real-time across components
        const handleStorageChange = (event: StorageEvent) => {
            if (event.key === FAKE_PUMP_LOGS_KEY) {
                loadFakeLogs();
            }
        };
        window.addEventListener('storage', handleStorageChange);
        return () => window.removeEventListener('storage', handleStorageChange);
    }, []);

    // Determine which data to return
    const dataToReturn = realLogs && realLogs.length > 0 ? realLogs : fakeLogs;
    const isLoading = isLoadingReal && (!dataToReturn || dataToReturn.length === 0);

    return { data: dataToReturn, isLoading, error: realError };
}


/**
 * Fetches the most recent incomplete pump log for a specific operator.
 * This is used to find an active "ON" session when the app loads.
 * @param operatorId The UID of the operator.
 */
export const useLastActivePumpLog = (operatorId: string | undefined | null) => {
    const { firestore } = useFirebase();

     const memoizedQuery = useMemoFirebase(() => {
        if (!firestore || !operatorId) return null;
        const logsRef = collection(firestore, `pumpLogs/${operatorId}/logs`);
        // This is tricky in Firestore. A query for "where field does not exist" is not possible.
        // The logic is handled in the usePumpSession hook by fetching latest logs
        // and finding one without an `offTime`.
        return query(logsRef, orderBy('onTime', 'desc'), limit(5));
    }, [firestore, operatorId]);

    const { data, isLoading, error } = useCollection<PumpLog>(memoizedQuery);

    const activeLog = data?.find(log => !log.offTime);

    return { data: activeLog, isLoading, error };
}
