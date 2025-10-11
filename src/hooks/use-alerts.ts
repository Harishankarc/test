
'use client';

import { useCollection } from '@/firebase/firestore/use-collection';
import { collection, query, orderBy } from 'firebase/firestore';
import { useFirebase, useMemoFirebase } from '@/firebase';

export interface Alert {
    id: string;
    title: string;
    type: 'Leakage' | 'Water Quality' | 'Pump Fault';
    priority: 'High' | 'Medium' | 'Low';
    location: {
        latitude: number;
        longitude: number;
    };
    timestamp: string;
}

export const useAlerts = () => {
    const { firestore } = useFirebase();

    const memoizedQuery = useMemoFirebase(() => {
        if (!firestore) return null;
        const collRef = collection(firestore, 'alerts');
        return query(collRef, orderBy('timestamp', 'desc'));
    }, [firestore]);

    const { data, isLoading, error } = useCollection<Alert>(memoizedQuery);

    return { data, isLoading, error };
}
