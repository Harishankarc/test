'use client';

import { useCollection, useFirestore } from '@/firebase';
import { useMemo } from 'react';
import { collection, query, DocumentData, Query } from 'firebase/firestore';

export interface Asset {
  id: string;
  assetId: string;
  type: 'pump' | 'pipeline' | 'valve' | 'tank' | 'household' | 'testPoint';
  name: string;
  status: 'working' | 'attention' | 'faulty';
  location: {
    latitude: number;
    longitude: number;
  };
  path?: [number, number][];
  lastUpdated: string;
  details?: {
    pumpRunningHours?: number;
    flowRate?: number;
    leakDetected?: boolean;
    waterQuality?: string;
    ph?: number;
    turbidity?: number;
    chlorine?: number;
    description?: string;
  };
}

export function useAssets(villageId: string) {
    const firestore = useFirestore();
    
    const assetsCollectionRef = useMemo(() => {
        if (!firestore || !villageId) return null;
        return collection(firestore, 'villages', villageId, 'assets');
    }, [firestore, villageId]);
    
    const memoizedQuery = useMemo(() => {
        if (!assetsCollectionRef) return null;
        const q = query(assetsCollectionRef);
        // This is a workaround to mark the memoized value for the useCollection hook
        (q as any).__memo = true;
        return q as Query<DocumentData> & { __memo?: boolean };
    }, [assetsCollectionRef]);

    return useCollection<Asset>(memoizedQuery);
}
