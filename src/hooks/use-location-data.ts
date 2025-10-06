'use client';

import { useCollection, WithId } from '@/firebase/firestore/use-collection';
import { collection, CollectionReference } from 'firebase/firestore';
import { useFirebase, useMemoFirebase } from '@/firebase';

// --- Type Definitions ---
interface BaseLocation {
    name: string;
}
export type State = BaseLocation;
export type District = BaseLocation;
export type Mandal = BaseLocation;
export type Panchayat = BaseLocation;

export interface Pipeline {
    id: string;
    name: string;
    status: 'working' | 'attention' | 'faulty';
    lastUpdated: string;
    details: {
        lengthKm: number;
    };
    nodes: Array<{
        latitude: number;
        longitude: number;
    }>;
}

// --- Generic Hook for fetching location sub-collections ---
const useLocationSubCollection = <T extends BaseLocation>(pathSegments: (string | null)[]) => {
    const { firestore, user } = useFirebase();

    const fullPath = pathSegments.every(p => p) ? pathSegments.join('/') : null;

    const query = useMemoFirebase(() => {
        if (!firestore || !user || !fullPath) return null;
        return collection(firestore, fullPath);
    }, [firestore, user, fullPath]);

    const { data, isLoading, error } = useCollection<T>(query as CollectionReference | null);

    return { data, isLoading, error };
}

// --- Specific Hooks for each level ---

export const useStates = () => {
    return useLocationSubCollection<State>(['states']);
}

export const useDistricts = (stateId: string | null) => {
    return useLocationSubCollection<District>(['states', stateId, 'districts']);
}

export const useMandals = (stateId: string | null, districtId: string | null) => {
    return useLocationSubCollection<Mandal>(['states', stateId, 'districts', districtId, 'mandals']);
}

export const usePanchayats = (stateId: string | null, districtId: string | null, mandalId: string | null) => {
    return useLocationSubCollection<Panchayat>(['states', stateId, 'districts', districtId, 'mandals', mandalId, 'panchayats']);
}

export const usePipelines = (stateId: string | null, districtId: string | null, mandalId: string | null, panchayatId: string | null) => {
    const { data, isLoading, error } = useLocationSubCollection<Pipeline>(['states', stateId, 'districts', districtId, 'mandals', mandalId, 'panchayats', panchayatId, 'pipelines']);
    return { data, isLoading, error };
}
