'use client';

import { useCollection } from '@/firebase';
import { useMemo } from 'react';
import { collection, query, CollectionReference, Query, DocumentData } from 'firebase/firestore';
import { useFirestore } from '@/firebase';

// A type guard to check if a value is a CollectionReference
function isCollectionReference(value: any): value is CollectionReference {
    return value && typeof value.path === 'string' && typeof value.id === 'string';
}

function useMemoizedCollection(path: string) {
    const firestore = useFirestore();
    
    const collectionRef = useMemo(() => {
        if (!firestore) return null;
        return collection(firestore, path);
    }, [firestore, path]);
    
    // This is a workaround to mark the memoized value
    const memoizedQuery = useMemo(() => {
        if (!collectionRef) return null;
        const q = query(collectionRef);
        (q as any).__memo = true;
        return q as Query<DocumentData> & { __memo?: boolean };
    }, [collectionRef]);

    return useCollection(memoizedQuery);
}

export function usePipelines() {
    return useMemoizedCollection('pipelines');
}

export function usePumpsAndTanks() {
    return useMemoizedCollection('pumpsAndTanks');
}

export function useTestPoints() {
    return useMemoizedCollection('testPoints');
}
