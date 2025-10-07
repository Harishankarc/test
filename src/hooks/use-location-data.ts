
'use client';

import { useCollection, WithId } from '@/firebase/firestore/use-collection';
import { collection, CollectionReference, query, orderBy } from 'firebase/firestore';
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
const useLocationSubCollection = <T extends BaseLocation>(pathSegments: (string | null)[], sort = true) => {
    const { firestore, user } = useFirebase();

    const fullPath = pathSegments.every(p => p) ? pathSegments.join('/') : null;

    const memoizedQuery = useMemoFirebase(() => {
        if (!firestore || !fullPath) return null;
        const collRef = collection(firestore, fullPath);
        if (sort) {
            return query(collRef, orderBy('name'));
        }
        return collRef;
    }, [firestore, fullPath, sort]);

    const { data, isLoading, error } = useCollection<T>(memoizedQuery as CollectionReference | null);

    return { data, isLoading, error };
}

// --- Specific Hooks for each level ---

export const useStates = () => {
    const fromDB = useLocationSubCollection<State>(['states']);

    // Fallback data in case the database is empty or there's an error.
    const defaultStates: WithId<State>[] = [
        { id: 'andhra_pradesh', name: 'Andhra Pradesh' },
        { id: 'telangana', name: 'Telangana' },
        { id: 'tamil_nadu', name: 'Tamil Nadu' },
        { id: 'karnataka', name: 'Karnataka' },
        { id: 'kerala', name: 'Kerala' },
        { id: 'maharashtra', name: 'Maharashtra' },
        { id: 'uttar_pradesh', name: 'Uttar Pradesh' },
        { id: 'rajasthan', name: 'Rajasthan' },
        { id: 'gujarat', name: 'Gujarat' },
    ];
    
    // If the database has data, use it. Otherwise, use the fallback.
    const data = fromDB.data && fromDB.data.length > 0 ? fromDB.data : defaultStates;

    // The component is loading only if we are still waiting for a db response and have no fallback data yet
    const isLoading = fromDB.isLoading && (!fromDB.data || fromDB.data.length === 0);

    return { data, isLoading, error: fromDB.error };
}

export const useDistricts = (stateId: string | null) => {
    const fromDB = useLocationSubCollection<District>(['states', stateId, 'districts']);

    // Default district data, keyed by stateId
    const defaultDistricts: { [key: string]: WithId<District>[] } = {
        'andhra_pradesh': [
            { id: 'anathapuram', name: 'Anathapuram' },
            { id: 'chittoor', name: 'Chittoor' },
            { id: 'east_godavari', name: 'East Godavari' },
            { id: 'prakasam', name: 'Prakasam' },
            { id: 'guntur', name: 'Guntur' },
            { id: 'krishna', name: 'Krishna' },
        ],
        'telangana': [
            { id: 'nizamabad', name: 'Nizamabad' },
            { id: 'karimnagar', name: 'Karimnagar' },
            { id: 'warangal', name: 'Warangal' },
            { id: 'hyderabad', name: 'Hyderabad' },
            { id: 'rangareddy', name: 'Rangareddy' },
        ],
        'tamil_nadu': [
            { id: 'chennai', name: 'Chennai' },
            { id: 'coimbatore', name: 'Coimbatore' },
            { id: 'madurai', name: 'Madurai' },
            { id: 'tiruchirappalli', name: 'Tiruchirappalli' },
        ],
        'maharashtra': [
            { id: 'mumbai', name: 'Mumbai' },
            { id: 'pune', name: 'Pune' },
            { id: 'nagpur', name: 'Nagpur' },
            { id: 'nashik', name: 'Nashik' },
        ],
        'kerala': [
            { id: 'thiruvananthapuram', name: 'Thiruvananthapuram' },
            { id: 'ernakulam', name: 'Ernakulam (Kochi)' },
            { id: 'kozhikode', name: 'Kozhikode' },
        ],
    };

    // If we have a stateId and the database has no data, use the default fallback list for that state
    const fallbackData = stateId ? defaultDistricts[stateId] || [] : [];
    const data = fromDB.data && fromDB.data.length > 0 ? fromDB.data : fallbackData;

    const isLoading = fromDB.isLoading && (!fromDB.data || fromDB.data.length === 0);

    return { data, isLoading, error: fromDB.error };
}

export const useMandals = (stateId: string | null, districtId: string | null) => {
    const fromDB = useLocationSubCollection<Mandal>(['states', stateId, 'districts', districtId, 'mandals']);

    // Default mandal data, keyed by districtId
    const defaultMandals: { [key: string]: WithId<Mandal>[] } = {
        'nizamabad': [
            { id: 'bodhan', name: 'Bodhan' },
            { id: 'armoor', name: 'Armoor' },
            { id: 'kamareddy', name: 'Kamareddy' },
        ],
        'anathapuram': [
            { id: 'hindupur', name: 'Hindupur' },
            { id: 'kadiri', name: 'Kadiri' },
            { id: 'dharmavaram', name: 'Dharmavaram' },
        ],
        'chittoor': [
            { id: 'tirupati', name: 'Tirupati (Urban)' },
            { id: 'srikalahasti', name: 'Srikalahasti' },
            { id: 'madanapalle', name: 'Madanapalle' },
        ],
        'pune': [
            { id: 'haveli', name: 'Haveli' },
            { id: 'pune_city', name: 'Pune City' },
            { id: 'baramati', name: 'Baramati' },
        ],
        'prakasam': [
            { id: 'ongole', name: 'Ongole' },
            { id: 'markapur', name: 'Markapur' },
            { id: 'giddalur', name: 'Giddalur' },
        ],
        'coimbatore': [
            { id: 'coimbatore_north', name: 'Coimbatore North' },
            { id: 'coimbatore_south', name: 'Coimbatore South' },
            { id: 'sulur', name: 'Sulur' },
        ],
        'madurai': [
            { id: 'madurai_north', name: 'Madurai North' },
            { id: 'madurai_south', name: 'Madurai South' },
        ],
        'thiruvananthapuram': [
            { id: 'trivandrum_corporation', name: 'Trivandrum Corporation' },
            { id: 'neyyattinkara', name: 'Neyyattinkara' },
        ],
        'ernakulam': [
            { id: 'kochi_corporation', name: 'Kochi Corporation' },
            { id: 'paravur', name: 'Paravur' },
        ],
    };

    const fallbackData = districtId ? defaultMandals[districtId] || [] : [];
    const data = fromDB.data && fromDB.data.length > 0 ? fromDB.data : fallbackData;
    const isLoading = fromDB.isLoading && (!fromDB.data || fromDB.data.length === 0);

    return { data, isLoading, error: fromDB.error };
}

export const usePanchayats = (stateId: string | null, districtId: string | null, mandalId: string | null) => {
    const fromDB = useLocationSubCollection<Panchayat>(['states', stateId, 'districts', districtId, 'mandals', mandalId, 'panchayats']);

    const defaultPanchayats: { [key: string]: WithId<Panchayat>[] } = {
        'bodhan': [
            { id: 'xyz_panchayat', name: 'XYZ Panchayat' },
            { id: 'abc_panchayat', name: 'ABC Panchayat' },
        ],
        'ongole': [
            { id: 'kothapatnam', name: 'Kothapatnam' },
            { id: 'throvagunta', name: 'Throvagunta' },
        ],
        'kothapatnam': [
            { id: 'gundamala', name: 'Gundamala' },
            { id: 'ethamukkala', name: 'Ethamukkala' },
            { id: 'alluru', name: 'Alluru' },
        ],
        'hindupur': [
            { id: 'lepaskhi', name: 'Lepakshi' },
            { id: 'chilamathur', name: 'Chilamathur' },
        ],
        'coimbatore_south': [
            { id: 'madukkarai', name: 'Madukkarai' },
            { id: 'chettipalayam', name: 'Chettipalayam' },
        ],
        'neyyattinkara': [
            { id: 'kulathoor', name: 'Kulathoor' },
            { id: 'chenkal', name: 'Chenkal' },
        ],
    };
    
    const fallbackData = mandalId ? defaultPanchayats[mandalId] || [] : [];
    const data = fromDB.data && fromDB.data.length > 0 ? fromDB.data : fallbackData;
    const isLoading = fromDB.isLoading && (!fromDB.data || fromDB.data.length === 0);

    return { data, isLoading, error: fromDB.error };
}

export const usePipelines = (stateId: string | null, districtId: string | null, mandalId: string | null, panchayatId: string | null) => {
    const { data: fromDB, isLoading, error } = useLocationSubCollection<Pipeline>(['states', stateId, 'districts', districtId, 'mandals', mandalId, 'panchayats', panchayatId, 'pipelines'], false);

    const defaultPipelines: { [key: string]: WithId<Pipeline>[] } = {
        'lepaskhi': [
            {
                id: "LPK-MAIN-01",
                name: "Lepakshi Main Feeder",
                status: "working",
                lastUpdated: new Date().toISOString(),
                details: { lengthKm: 3.1 },
                nodes: [
                    { latitude: 13.804, longitude: 77.609 },
                    { latitude: 13.805, longitude: 77.612 },
                    { latitude: 13.802, longitude: 77.615 },
                ]
            },
            {
                id: "LPK-DIST-TPL",
                name: "Temple Road Distribution",
                status: "attention",
                lastUpdated: new Date().toISOString(),
                details: { lengthKm: 0.8 },
                nodes: [
                    { latitude: 13.802, longitude: 77.615 },
                    { latitude: 13.801, longitude: 77.617 },
                    { latitude: 13.800, longitude: 77.616 },
                ]
            }
        ]
    };
    
    const fallbackData = panchayatId ? defaultPipelines[panchayatId] || [] : [];
    const data = fromDB && fromDB.length > 0 ? fromDB : fallbackData;
    
    return { data, isLoading, error };
}
