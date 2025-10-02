'use client';

import { useCollection } from '@/firebase/firestore/use-collection';
import { collection } from 'firebase/firestore';
import { useFirebase, useMemoFirebase, useUser } from '@/firebase';

export interface Asset {
    assetId: string;
    type: 'pump' | 'pipeline' | 'valve' | 'tank' | 'household' | 'test-point' | 'reservoir';
    name: string;
    status: 'working' | 'attention' | 'faulty' | 'on' | 'off';
    location: {
        latitude: number;
        longitude: number;
    };
    lastUpdated: string; // ISO 8601 date string
    details?: {
        lengthKm?: number;
        flowCapacityMLD?: number;
        pressure?: number;
        capacityLiters?: number;
        currentWaterLevelPercent?: number;
        tds?: number;
        ph?: number;
        turbidity?: number;
        flowRate?: number;
        householdCount?: number;
        dailyUsageLiters?: number;
        areaSqKm?: number;
        storageCapacityML?: number;
        currentLevelM?: number;
        pumpingCapacityMLD?: number;
        powerConsumptionKW?: number;
    };
    nodes?: Array<{
        latitude: number;
        longitude: number;
    }>;
}

export const useAssets = (villageId: string) => {
    const { firestore } = useFirebase();
    const { user, isUserLoading } = useUser();

    const assetsQuery = useMemoFirebase(() => {
        // Wait until Firebase is ready and the user is authenticated.
        if (!firestore || !villageId || isUserLoading || !user) return null;
        return collection(firestore, 'villages', villageId, 'assets');
    }, [firestore, villageId, user, isUserLoading]);

    const { data: assets, isLoading, error } = useCollection<Asset>(assetsQuery);

    // Combine auth loading and data loading states
    const combinedIsLoading = isUserLoading || isLoading;

    return { assets, isLoading: combinedIsLoading, error };
};
