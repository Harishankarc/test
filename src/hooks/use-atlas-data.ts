'use client';

import { useCollection, type WithId } from '@/firebase/firestore/use-collection';
import { collection, query, where, DocumentData, CollectionReference, Query, Firestore } from 'firebase/firestore';
import { useFirebase, useMemoFirebase } from '@/firebase';

export interface Asset {
    assetId: string;
    type: 'pump' | 'pipeline' | 'valve' | 'tank' | 'household' | 'test-point';
    name: string;
    status: 'working' | 'attention' | 'faulty';
    location: {
        latitude: number;
        longitude: number;
    };
    lastUpdated: string; // ISO 8601 date string
    details?: {
        pumpRunningHours?: number;
        flowRate?: number;
        leakDetected?: boolean;
        waterQuality?: string;
        pressure?: number;
    };
    nodes?: Array<{
        latitude: number;
        longitude: number;
    }>;
}

export const useAssets = (villageId: string) => {
    const { firestore } = useFirebase();

    const assetsQuery = useMemoFirebase(() => {
        if (!firestore || !villageId) return null;
        return collection(firestore, 'villages', villageId, 'assets');
    }, [firestore, villageId]);

    const { data: assets, isLoading, error } = useCollection<Asset>(assetsQuery);

    return { assets, isLoading, error };
};
