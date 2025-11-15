
'use client';

import { useCollection, WithId } from '@/firebase/firestore/use-collection';
import { collection, CollectionReference, query, orderBy } from 'firebase/firestore';
import { useFirebase, useMemoFirebase } from '@/firebase';
import { useAlerts } from './use-alerts';
import { useMemo } from 'react';

// --- Type Definitions ---
interface BaseLocation {
    name: string;
}
export type State = BaseLocation;
export type District = BaseLocation;
export type Mandal = BaseLocation;
export type Panchayat = BaseLocation;
export type Habitation = BaseLocation;

export interface Pipeline {
    id: string;
    name: string;
    status: 'working' | 'attention' | 'faulty';
    type: 'main' | 'distribution' | 'lateral';
    lastUpdated: string;
    details: {
        lengthKm: number;
    };
    nodes: Array<{
        latitude: number;
        longitude: number;
    }>;
}

export interface Marker {
    id: string;
    name: string;
    type: 'Overhead Tank' | 'Pump House' | 'Valve' | 'Public Tap' | 'Leakage' | 'Alert';
    location: {
        latitude: number;
        longitude: number;
    };
    status: 'operational' | 'faulty' | 'maintenance' | 'reported' | 'High' | 'Medium' | 'Low';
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
            { id: 'kottayam', name: 'Kottayam' },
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
        'nizamabad': [ { id: 'bodhan', name: 'Bodhan' }, { id: 'armoor', name: 'Armoor' }, { id: 'kamareddy', name: 'Kamareddy' }, ],
        'anathapuram': [ { id: 'hindupur', name: 'Hindupur' }, { id: 'kadiri', name: 'Kadiri' }, { id: 'dharmavaram', name: 'Dharmavaram' }, ],
        'chittoor': [ { id: 'tirupati', name: 'Tirupati (Urban)' }, { id: 'srikalahasti', name: 'Srikalahasti' }, { id: 'madanapalle', name: 'Madanapalle' }, ],
        'pune': [ { id: 'haveli', name: 'Haveli' }, { id: 'pune_city', name: 'Pune City' }, { id: 'baramati', name: 'Baramati' }, ],
        'prakasam': [ { id: 'ongole', name: 'Ongole' }, { id: 'markapur', name: 'Markapur' }, { id: 'giddalur', name: 'Giddalur' }, ],
        'coimbatore': [ { id: 'coimbatore_north', name: 'Coimbatore North' }, { id: 'coimbatore_south', name: 'Coimbatore South' }, ],
        'madurai': [ { id: 'madurai_north', name: 'Madurai North' }, { id: 'madurai_south', name: 'Madurai South' }, ],
        'thiruvananthapuram': [ { id: 'trivandrum_corporation', name: 'Trivandrum Corporation' }, { id: 'neyyattinkara', name: 'Neyyattinkara' }, ],
        'ernakulam': [ { id: 'kochi_corporation', name: 'Kochi Corporation' }, { id: 'paravur', name: 'Paravur' }, ],
        'chennai': [ { id: 'teynampet', name: 'Teynampet' }, { id: 'mylapore', name: 'Mylapore' }, { id: 'ramapuram', name: 'Ramapuram' }, { id: 't_nagar', name: 'T. Nagar' } ],
        'kottayam': [ { id: 'kottayam', name: 'Kottayam' }, { id: 'changanassery', name: 'Changanassery' } ],
    };

    const fallbackData = districtId ? defaultMandals[districtId] || [] : [];
    const data = fromDB.data && fromDB.data.length > 0 ? fromDB.data : fallbackData;
    const isLoading = fromDB.isLoading && (!fromDB.data || fromDB.data.length === 0);

    return { data, isLoading, error: fromDB.error };
}

export const usePanchayats = (stateId: string | null, districtId: string | null, mandalId: string | null) => {
    const fromDB = useLocationSubCollection<Panchayat>(['states', stateId, 'districts', districtId, 'mandals', mandalId, 'panchayats']);

    const defaultPanchayats: { [key: string]: WithId<Panchayat>[] } = {
        'bodhan': [ { id: 'xyz_panchayat', name: 'XYZ Panchayat' }, { id: 'abc_panchayat', name: 'ABC Panchayat' }, ],
        'ongole': [ { id: 'kothapatnam', name: 'Kothapatnam' }, { id: 'throvagunta', name: 'Throvagunta' }, ],
        'kothapatnam': [ { id: 'gundamala', name: 'Gundamala' }, { id: 'ethamukkala', name: 'Ethamukkala' }, { id: 'alluru', name: 'Alluru' }, ],
        'hindupur': [ { id: 'lepaskhi', name: 'Lepakshi' }, { id: 'chilamathur', name: 'Chilamathur' }, ],
        'dharmavaram': [ { id: 'dharmavaram_town', name: 'Dharmavaram Town' }, { id: 'kunuthuru', name: 'Kunuthuru' }, ],
        'coimbatore_south': [ { id: 'madukkarai', name: 'Madukkarai' }, { id: 'chettipalayam', name: 'Chettipalayam' }, ],
        'neyyattinkara': [ { id: 'kulathoor', name: 'Kulathoor' }, { id: 'chenkal', name: 'Chenkal' }, ],
        'madurai_north': [ { id: 'melur', name: 'Melur' }, { id: 'alanganallur', name: 'Alanganallur' }, ],
        'teynampet': [ { id: 'thousand_lights', name: 'Thousand Lights' }, { id: 'alwarpet', name: 'Alwarpet' } ],
        'mylapore': [ { id: 'royapettah', name: 'Royapettah' } ],
        'ramapuram': [ { id: 'ramapuram', name: 'Ramapuram' } ],
        't_nagar': [ { id: 't_nagar', name: 'T. Nagar' } ],
        'kottayam': [ { id: 'kumarakom', name: 'Kumarakom' }, { id: 'vijayapuram', name: 'Vijayapuram' } ],
        'changanassery': [ { id: 'vazhappally', name: 'Vazhappally' }, { id: 'paippad', name: 'Paippad' } ],
    };
    
    const fallbackData = mandalId ? defaultPanchayats[mandalId] || [] : [];
    const data = fromDB.data && fromDB.data.length > 0 ? fromDB.data : fallbackData;
    const isLoading = fromDB.isLoading && (!fromDB.data || fromDB.data.length === 0);

    return { data, isLoading, error: fromDB.error };
}

export const useHabitations = (stateId: string | null, districtId: string | null, mandalId: string | null, panchayatId: string | null) => {
    const fromDB = useLocationSubCollection<Habitation>(['states', stateId, 'districts', districtId, 'mandals', mandalId, 'panchayats', panchayatId, 'habitations']);

    const defaultHabitations: { [key: string]: WithId<Habitation>[] } = {
        'lepaskhi': [
            { id: 'lepakshi_main', name: 'Lepakshi Village' },
            { id: 'nandi_colony', name: 'Nandi Colony' },
        ],
        'kothapatnam': [
            { id: 'kothapatnam_center', name: 'Kothapatnam Center' },
            { id: 'fisherman_colony', name: 'Fisherman Colony' },
        ],
        'melur': [
            { id: 'melur_center', name: 'Melur Center' },
        ],
    };

    const fallbackData = panchayatId ? defaultHabitations[panchayatId] || [] : [];
    const data = fromDB.data && fromDB.data.length > 0 ? fromDB.data : fallbackData;
    const isLoading = fromDB.isLoading && (!fromDB.data || fromDB.data.length === 0);

    return { data, isLoading, error: fromDB.error };
};


export const usePipelines = (stateId: string | null, districtId: string | null, mandalId: string | null, panchayatId: string | null) => {
    const { data: fromDB, isLoading, error } = useLocationSubCollection<Pipeline>(['states', stateId, 'districts', districtId, 'mandals', mandalId, 'panchayats', panchayatId, 'pipelines'], false);

    const defaultPipelines: { [key: string]: WithId<Pipeline>[] } = {
        'kothapatnam': [
            { id: "KTPM-MAIN-01", name: "Kothapatnam Main Feeder", type: "main", status: "working", lastUpdated: "2024-08-05T10:00:00Z", details: { lengthKm: 4.5 }, nodes: [ { latitude: 15.485, longitude: 80.125 }, { latitude: 15.490, longitude: 80.130 } ] },
            { id: "KTPM-DIST-01", name: "Beach Road Distribution", type: "distribution", status: "working", lastUpdated: "2024-08-05T10:00:00Z", details: { lengthKm: 2.1 }, nodes: [ { latitude: 15.490, longitude: 80.130 }, { latitude: 15.492, longitude: 80.135 } ] },
            { id: "KTPM-DIST-02", name: "Fisherman Colony Line", type: "distribution", status: "attention", lastUpdated: "2024-08-05T08:00:00Z", details: { lengthKm: 1.8 }, nodes: [ { latitude: 15.490, longitude: 80.130 }, { latitude: 15.488, longitude: 80.138 } ] },
            { id: "KTPM-LAT-BCH-01", name: "Beachside Resorts Laterals", type: "lateral", status: "working", lastUpdated: "2024-08-05T10:00:00Z", details: { lengthKm: 1.2 }, nodes: [ { latitude: 15.492, longitude: 80.135 }, { latitude: 15.494, longitude: 80.137 } ] },
            { id: "KTPM-LAT-FSH-01", name: "South Colony Laterals", type: "lateral", status: "faulty", lastUpdated: "2024-08-05T07:00:00Z", details: { lengthKm: 0.9 }, nodes: [ { latitude: 15.488, longitude: 80.138 }, { latitude: 15.486, longitude: 80.140 } ] }
        ],
        'lepaskhi': [
            { id: "LPK-MAIN-01", name: "Lepakshi Main Feeder (OHT to Junction 1)", type: "main", status: "working", lastUpdated: "2024-07-30T10:00:00Z", details: { lengthKm: 1.5 }, nodes: [ { latitude: 13.808, longitude: 77.605 }, { latitude: 13.805, longitude: 77.612 } ] },
            { id: "LPK-DIST-01", name: "Temple Distribution Line", type: "distribution", status: "working", lastUpdated: "2024-07-30T10:00:00Z", details: { lengthKm: 0.8 }, nodes: [ { latitude: 13.805, longitude: 77.612 }, { latitude: 13.802, longitude: 77.615 } ] },
            { id: "LPK-DIST-02", name: "South Village Distribution", type: "distribution", status: "attention", lastUpdated: "2024-07-30T08:00:00Z", details: { lengthKm: 1.1 }, nodes: [ { latitude: 13.805, longitude: 77.612 }, { latitude: 13.799, longitude: 77.61 } ] },
            { id: "LPK-LAT-TPL-01", name: "Temple Street Laterals", type: "lateral", status: "working", lastUpdated: "2024-07-30T10:00:00Z", details: { lengthKm: 0.4 }, nodes: [ { latitude: 13.802, longitude: 77.615 }, { latitude: 13.801, longitude: 77.617 }, { latitude: 13.800, longitude: 77.616 } ] },
            { id: "LPK-LAT-SV-01", name: "South Colony Laterals", type: "lateral", status: "working", lastUpdated: "2024-07-30T10:00:00Z", details: { lengthKm: 0.6 }, nodes: [ { latitude: 13.799, longitude: 77.61 }, { latitude: 13.797, longitude: 77.612 } ] }
        ],
        'chettipalayam': [
            { id: "CTPM-MAIN-01", name: "Chettipalayam Main Feeder", type: "main", status: "working", lastUpdated: "2024-07-31T11:00:00Z", details: { lengthKm: 2.2 }, nodes: [ { latitude: 10.933, longitude: 77.002 }, { latitude: 10.925, longitude: 77.008 } ] },
            { id: "CTPM-DIST-01", name: "Race Track Distribution", type: "distribution", status: "working", lastUpdated: "2024-07-31T11:00:00Z", details: { lengthKm: 1.5 }, nodes: [ { latitude: 10.925, longitude: 77.008 }, { latitude: 10.928, longitude: 77.015 } ] },
            { id: "CTPM-DIST-02", name: "Industrial Zone Distribution", type: "distribution", status: "working", lastUpdated: "2024-07-31T11:00:00Z", details: { lengthKm: 1.8 }, nodes: [ { latitude: 10.925, longitude: 77.008 }, { latitude: 10.920, longitude: 77.005 } ] },
            { id: "CTPM-LAT-RACE-01", name: "Paddock Area Laterals", type: "lateral", status: "working", lastUpdated: "2024-07-31T11:00:00Z", details: { lengthKm: 0.7 }, nodes: [ { latitude: 10.928, longitude: 77.015 }, { latitude: 10.930, longitude: 77.017 } ] },
            { id: "CTPM-LAT-IND-01", name: "Factory Line 1", type: "lateral", status: "faulty", lastUpdated: "2024-07-31T09:00:00Z", details: { lengthKm: 0.5 }, nodes: [ { latitude: 10.920, longitude: 77.005 }, { latitude: 10.918, longitude: 77.007 } ] }
        ],
        'melur': [
            { id: "MEL-MAIN-01", name: "Melur Main Feeder", type: "main", status: "working", lastUpdated: "2024-08-01T10:00:00Z", details: { lengthKm: 2.5 }, nodes: [ { latitude: 10.055, longitude: 78.330 }, { latitude: 10.050, longitude: 78.335 } ] },
            { id: "MEL-DIST-01", name: "Bus Stand Distribution", type: "distribution", status: "working", lastUpdated: "2024-08-01T10:00:00Z", details: { lengthKm: 1.2 }, nodes: [ { latitude: 10.050, longitude: 78.335 }, { latitude: 10.048, longitude: 78.338 } ] },
            { id: "MEL-DIST-02", name: "Market Road Distribution", type: "distribution", status: "working", lastUpdated: "2024-08-01T10:00:00Z", details: { lengthKm: 1.0 }, nodes: [ { latitude: 10.050, longitude: 78.335 }, { latitude: 10.052, longitude: 78.340 } ] },
            { id: "MEL-LAT-BS-01", name: "Shop Street Laterals", type: "lateral", status: "attention", lastUpdated: "2024-08-01T08:30:00Z", details: { lengthKm: 0.5 }, nodes: [ { latitude: 10.048, longitude: 78.338 }, { latitude: 10.047, longitude: 78.339 } ] },
            { id: "MEL-LAT-MKT-01", name: "Vegetable Mkt Laterals", type: "lateral", status: "working", lastUpdated: "2024-08-01T10:00:00Z", details: { lengthKm: 0.6 }, nodes: [ { latitude: 10.052, longitude: 78.340 }, { latitude: 10.053, longitude: 78.342 } ] }
        ],
        'chenkal': [
            { id: "CHK-MAIN-01", name: "Chenkal Main Feeder", type: "main", status: "working", lastUpdated: "2024-08-02T10:00:00Z", details: { lengthKm: 3.0 }, nodes: [ { latitude: 8.358, longitude: 77.125 }, { latitude: 8.353, longitude: 77.130 } ] },
            { id: "CHK-DIST-01", name: "Hospital Road Distribution", type: "distribution", status: "working", lastUpdated: "2024-08-02T10:00:00Z", details: { lengthKm: 1.5 }, nodes: [ { latitude: 8.353, longitude: 77.130 }, { latitude: 8.350, longitude: 77.133 } ] },
            { id: "CHK-DIST-02", name: "School Zone Distribution", type: "distribution", status: "working", lastUpdated: "2024-08-02T10:00:00Z", details: { lengthKm: 1.2 }, nodes: [ { latitude: 8.353, longitude: 77.130 }, { latitude: 8.355, longitude: 77.135 } ] },
            { id: "CHK-LAT-HOS-01", name: "Clinic Street Laterals", type: "lateral", status: "working", lastUpdated: "2024-08-02T10:00:00Z", details: { lengthKm: 0.4 }, nodes: [ { latitude: 8.350, longitude: 77.133 }, { latitude: 8.349, longitude: 77.134 } ] },
            { id: "CHK-LAT-SCH-01", name: "School Lane Laterals", type: "lateral", status: "attention", lastUpdated: "2024-08-02T09:00:00Z", details: { lengthKm: 0.6 }, nodes: [ { latitude: 8.355, longitude: 77.135 }, { latitude: 8.356, longitude: 77.137 } ] }
        ],
        'kunuthuru': [
            { id: "KNT-MAIN-01", name: "Kunuthuru Main Feeder", type: "main", status: "working", lastUpdated: "2024-08-03T10:00:00Z", details: { lengthKm: 2.8 }, nodes: [ { latitude: 14.410, longitude: 77.710 }, { latitude: 14.415, longitude: 77.715 } ] },
            { id: "KNT-DIST-01", name: "West Village Distribution", type: "distribution", status: "working", lastUpdated: "2024-08-03T10:00:00Z", details: { lengthKm: 1.4 }, nodes: [ { latitude: 14.415, longitude: 77.715 }, { latitude: 14.413, longitude: 77.718 } ] },
            { id: "KNT-DIST-02", name: "East Village Distribution", type: "distribution", status: "working", lastUpdated: "2024-08-03T10:00:00Z", details: { lengthKm: 1.6 }, nodes: [ { latitude: 14.415, longitude: 77.715 }, { latitude: 14.417, longitude: 77.712 } ] },
            { id: "KNT-LAT-W-01", name: "West Colony Laterals", type: "lateral", status: "working", lastUpdated: "2024-08-03T10:00:00Z", details: { lengthKm: 0.7 }, nodes: [ { latitude: 14.413, longitude: 77.718 }, { latitude: 14.412, longitude: 77.719 } ] },
            { id: "KNT-LAT-E-01", name: "East Colony Laterals", type: "lateral", status: "attention", lastUpdated: "2024-08-03T09:00:00Z", details: { lengthKm: 0.8 }, nodes: [ { latitude: 14.417, longitude: 77.712 }, { latitude: 14.418, longitude: 77.711 } ] }
        ],
        'madukkarai': [
            { id: "MDK-MAIN-01", name: "Madukkarai Main Line", type: "main", status: "working", lastUpdated: "2024-08-04T10:00:00Z", details: { lengthKm: 2.1 }, nodes: [ { latitude: 10.900, longitude: 76.950 }, { latitude: 10.905, longitude: 76.955 } ] },
            { id: "MDK-DIST-01", name: "Cement Factory Line", type: "distribution", status: "working", lastUpdated: "2024-08-04T10:00:00Z", details: { lengthKm: 1.8 }, nodes: [ { latitude: 10.905, longitude: 76.955 }, { latitude: 10.910, longitude: 76.958 } ] },
            { id: "MDK-DIST-02", name: "Market Area Line", type: "distribution", status: "attention", lastUpdated: "2024-08-04T08:00:00Z", details: { lengthKm: 1.3 }, nodes: [ { latitude: 10.905, longitude: 76.955 }, { latitude: 10.902, longitude: 76.960 } ] },
            { id: "MDK-LAT-CF-01", name: "Factory Colony Laterals", type: "lateral", status: "working", lastUpdated: "2024-08-04T10:00:00Z", details: { lengthKm: 0.9 }, nodes: [ { latitude: 10.910, longitude: 76.958 }, { latitude: 10.912, longitude: 76.960 } ] },
            { id: "MDK-LAT-MKT-01", name: "Market Street Laterals", type: "lateral", status: "faulty", lastUpdated: "2024-08-04T07:30:00Z", details: { lengthKm: 0.6 }, nodes: [ { latitude: 10.902, longitude: 76.960 }, { latitude: 10.901, longitude: 76.962 } ] }
        ],
        'thousand_lights': [
            { id: "TL-MAIN-01", name: "Anna Salai Main", type: "main", status: "working", lastUpdated: "2024-08-10T10:00:00Z", details: { lengthKm: 2.0 }, nodes: [ { latitude: 13.060, longitude: 80.255 }, { latitude: 13.055, longitude: 80.260 } ] },
            { id: "TL-DIST-01", name: "Greams Road Distribution", type: "distribution", status: "working", lastUpdated: "2024-08-10T10:00:00Z", details: { lengthKm: 1.1 }, nodes: [ { latitude: 13.055, longitude: 80.260 }, { latitude: 13.058, longitude: 80.263 } ] }
        ],
        'ramapuram': [
            { id: "RMP-MAIN-01", name: "Ramapuram Main Feeder", type: "main", status: "working", lastUpdated: "2024-08-11T10:00:00Z", details: { lengthKm: 2.5 }, nodes: [ { latitude: 13.030, longitude: 80.180 }, { latitude: 13.035, longitude: 80.185 } ] },
            { id: "RMP-DIST-01", name: "Mount Poonamallee Road Distribution", type: "distribution", status: "working", lastUpdated: "2024-08-11T10:00:00Z", details: { lengthKm: 1.5 }, nodes: [ { latitude: 13.035, longitude: 80.185 }, { latitude: 13.033, longitude: 80.190 } ] },
            { id: "RMP-LAT-01", name: "Valluvar Salai Laterals", type: "lateral", status: "working", lastUpdated: "2024-08-11T10:00:0Z", details: { lengthKm: 0.8 }, nodes: [ { latitude: 13.033, longitude: 80.190 }, { latitude: 13.031, longitude: 80.192 } ] }
        ],
        'alwarpet': [
            { id: "ALW-MAIN-01", name: "Alwarpet Main Feeder", type: "main", status: "working", lastUpdated: "2024-08-12T10:00:00Z", details: { lengthKm: 1.8 }, nodes: [ { latitude: 13.036, longitude: 80.255 }, { latitude: 13.032, longitude: 80.258 } ] },
            { id: "ALW-DIST-01", name: "TTK Road Distribution", type: "distribution", status: "working", lastUpdated: "2024-08-12T10:00:00Z", details: { lengthKm: 1.2 }, nodes: [ { latitude: 13.032, longitude: 80.258 }, { latitude: 13.030, longitude: 80.260 } ] },
            { id: "ALW-LAT-01", name: "Boat Club Road Laterals", type: "lateral", status: "attention", lastUpdated: "2024-08-12T09:00:00Z", details: { lengthKm: 0.9 }, nodes: [ { latitude: 13.030, longitude: 80.260 }, { latitude: 13.028, longitude: 80.262 } ] }
        ],
        'royapettah': [
            { id: "ROY-MAIN-01", name: "Royapettah Main Line", type: "main", status: "working", lastUpdated: "2024-08-13T10:00:00Z", details: { lengthKm: 2.2 }, nodes: [ { latitude: 13.050, longitude: 80.260 }, { latitude: 13.047, longitude: 80.263 } ] },
            { id: "ROY-DIST-01", name: "Peters Road Distribution", type: "distribution", status: "faulty", lastUpdated: "2024-08-13T08:00:00Z", details: { lengthKm: 1.4 }, nodes: [ { latitude: 13.047, longitude: 80.263 }, { latitude: 13.045, longitude: 80.265 } ] },
            { id: "ROY-LAT-01", name: "Lloyds Road Laterals", type: "lateral", status: "working", lastUpdated: "2024-08-13T10:00:00Z", details: { lengthKm: 1.1 }, nodes: [ { latitude: 13.047, longitude: 80.263 }, { latitude: 13.049, longitude: 80.266 } ] }
        ],
        't_nagar': [
            { id: "TNG-MAIN-01", name: "T. Nagar Main Feeder", type: "main", status: "working", lastUpdated: "2024-08-14T10:00:00Z", details: { lengthKm: 3.0 }, nodes: [ { latitude: 13.040, longitude: 80.230 }, { latitude: 13.037, longitude: 80.235 } ] },
            { id: "TNG-DIST-01", name: "Panagal Park Distribution", type: "distribution", status: "working", lastUpdated: "2024-08-14T10:00:00Z", details: { lengthKm: 1.5 }, nodes: [ { latitude: 13.037, longitude: 80.235 }, { latitude: 13.039, longitude: 80.238 } ] },
            { id: "TNG-DIST-02", name: "Usman Road Commercial Line", type: "distribution", status: "attention", lastUpdated: "2024-08-14T09:30:00Z", details: { lengthKm: 1.8 }, nodes: [ { latitude: 13.037, longitude: 80.235 }, { latitude: 13.035, longitude: 80.232 } ] }
        ],
        'kulathoor': [
            { id: "KUL-MAIN-01", name: "Kulathoor Main Feeder", type: "main", status: "working", lastUpdated: "2024-08-15T10:00:00Z", details: { lengthKm: 2.5 }, nodes: [ { latitude: 8.420, longitude: 77.060 }, { latitude: 8.415, longitude: 77.065 } ] },
            { id: "KUL-DIST-01", name: "Pozhiyoor Road Distribution", type: "distribution", status: "working", lastUpdated: "2024-08-15T10:00:00Z", details: { lengthKm: 1.5 }, nodes: [ { latitude: 8.415, longitude: 77.065 }, { latitude: 8.412, longitude: 77.070 } ] }
        ],
        'kumarakom': [
            { id: "KUM-MAIN-01", name: "Kumarakom Backwater Main", type: "main", status: "working", lastUpdated: "2024-08-16T10:00:00Z", details: { lengthKm: 4.0 }, nodes: [ { latitude: 9.616, longitude: 76.425 }, { latitude: 9.610, longitude: 76.430 } ] },
            { id: "KUM-DIST-01", name: "Resort Area Distribution", type: "distribution", status: "attention", lastUpdated: "2024-08-16T09:00:00Z", details: { lengthKm: 2.5 }, nodes: [ { latitude: 9.610, longitude: 76.430 }, { latitude: 9.608, longitude: 76.435 } ] }
        ],
        'vijayapuram': [
            { id: "VIJ-MAIN-01", name: "Vijayapuram Main Line", type: "main", status: "working", lastUpdated: "2024-08-17T10:00:00Z", details: { lengthKm: 3.2 }, nodes: [ { latitude: 9.570, longitude: 76.530 }, { latitude: 9.565, longitude: 76.535 } ] }
        ],
        'vazhappally': [
            { id: "VAZ-MAIN-01", name: "Vazhappally Main Feeder", type: "main", status: "working", lastUpdated: "2024-08-18T10:00:00Z", details: { lengthKm: 3.8 }, nodes: [ { latitude: 9.490, longitude: 76.550 }, { latitude: 9.485, longitude: 76.555 } ] }
        ],
        'paippad': [
            { id: "PAI-MAIN-01", name: "Paippad Main Line", type: "main", status: "faulty", lastUpdated: "2024-08-19T08:00:00Z", details: { lengthKm: 4.5 }, nodes: [ { latitude: 9.430, longitude: 76.580 }, { latitude: 9.425, longitude: 76.585 } ] }
        ]
    };
    
    const fallbackData = panchayatId ? defaultPipelines[panchayatId] || [] : [];
    const data = fromDB && fromDB.length > 0 ? fromDB : fallbackData;
    
    return { data, isLoading, error };
}

export const useMarkers = (stateId: string | null, districtId: string | null, mandalId: string | null, panchayatId: string | null) => {
    const { data: panchayatMarkers, isLoading: isLoadingPanchayatMarkers, error: panchayatError } = useLocationSubCollection<Omit<Marker, 'type'> & { type: Exclude<Marker['type'], 'Alert'> }>(['states', stateId, 'districts', districtId, 'mandals', mandalId, 'panchayats', panchayatId, 'markers'], false);
    const { data: liveAlerts, isLoading: isLoadingAlerts, error: alertsError } = useAlerts();

    const defaultMarkers: { [key: string]: WithId<Marker>[] } = {
        'kothapatnam': [
            { id: 'KTPM-OHT-01', name: 'Kothapatnam Main OHT', type: 'Overhead Tank', location: { latitude: 15.485, longitude: 80.125 }, status: 'operational' },
            { id: 'KTPM-PMP-01', name: 'Coastal Pump Station', type: 'Pump House', location: { latitude: 15.4855, longitude: 80.1245 }, status: 'operational' },
            { id: 'KTPM-VLV-01', name: 'Main Junction Valve', type: 'Valve', location: { latitude: 15.490, longitude: 80.130 }, status: 'operational' },
            { id: 'KTPM-VLV-02', name: 'Beach Road Valve', type: 'Valve', location: { latitude: 15.492, longitude: 80.135 }, status: 'maintenance' },
            { id: 'KTPM-TAP-01', name: 'Public Tap - Beach', type: 'Public Tap', location: { latitude: 15.4945, longitude: 80.1375 }, status: 'operational' },
            { id: 'KTPM-TAP-02', name: 'Public Tap - Fisherman Colony', type: 'Public Tap', location: { latitude: 15.487, longitude: 80.139 }, status: 'faulty' },
            { id: 'KTPM-LEAK-01', name: 'Leak on Fisherman Colony Line', type: 'Leakage', location: { latitude: 15.4885, longitude: 80.1385 }, status: 'reported' },
        ],
        'lepaskhi': [
            { id: 'M-OHT-01', name: 'Main Overhead Tank', type: 'Overhead Tank', location: { latitude: 13.808, longitude: 77.605 }, status: 'operational' },
            { id: 'M-PMP-01', name: 'Main Pump House', type: 'Pump House', location: { latitude: 13.8085, longitude: 77.6045 }, status: 'operational' },
            { id: 'M-VLV-01', name: 'Junction 1 Valve', type: 'Valve', location: { latitude: 13.805, longitude: 77.612 }, status: 'operational' },
            { id: 'M-VLV-02', name: 'Temple Jn Valve', type: 'Valve', location: { latitude: 13.802, longitude: 77.615 }, status: 'operational' },
            { id: 'M-TAP-01', name: 'Public Tap - Temple', type: 'Public Tap', location: { latitude: 13.8005, longitude: 77.6165 }, status: 'operational' },
            { id: 'M-TAP-02', name: 'Public Tap - South', type: 'Public Tap', location: { latitude: 13.7975, longitude: 77.6125 }, status: 'faulty' },
            { id: 'M-LEAK-01', name: 'Leak on Main Feeder', type: 'Leakage', location: { latitude: 13.8065, longitude: 77.6085 }, status: 'reported' },
            { id: 'M-LEAK-02', name: 'Leak on Temple Line', type: 'Leakage', location: { latitude: 13.8015, longitude: 77.616 }, status: 'reported' },
        ],
        'chettipalayam': [
            { id: 'CTPM-OHT-01', name: 'Chettipalayam Main OHT', type: 'Overhead Tank', location: { latitude: 10.933, longitude: 77.002 }, status: 'operational' },
            { id: 'CTPM-PMP-01', name: 'Borewell Pump Station', type: 'Pump House', location: { latitude: 10.9335, longitude: 77.0015 }, status: 'operational' },
            { id: 'CTPM-VLV-01', name: 'Main Junction Valve', type: 'Valve', location: { latitude: 10.925, longitude: 77.008 }, status: 'operational' },
            { id: 'CTPM-TAP-01', name: 'Public Tap - Race Track', type: 'Public Tap', location: { latitude: 10.929, longitude: 77.016 }, status: 'operational' },
            { id: 'CTPM-LEAK-01', name: 'Leak in Industrial Zone', type: 'Leakage', location: { latitude: 10.919, longitude: 77.006 }, status: 'reported' }
        ],
        'melur': [
            { id: 'MEL-OHT-01', name: 'Melur Main OHT', type: 'Overhead Tank', location: { latitude: 10.055, longitude: 78.330 }, status: 'operational' },
            { id: 'MEL-PMP-01', name: 'River Pump Station', type: 'Pump House', location: { latitude: 10.0555, longitude: 78.3295 }, status: 'operational' },
            { id: 'MEL-VLV-01', name: 'Main Junction Valve', type: 'Valve', location: { latitude: 10.050, longitude: 78.335 }, status: 'operational' },
            { id: 'MEL-VLV-02', name: 'Bus Stand Jn Valve', type: 'Valve', location: { latitude: 10.048, longitude: 78.338 }, status: 'operational' },
            { id: 'MEL-TAP-01', name: 'Public Tap - Bus Stand', type: 'Public Tap', location: { latitude: 10.0475, longitude: 78.3385 }, status: 'operational' },
            { id: 'MEL-TAP-02', name: 'Public Tap - Market', type: 'Public Tap', location: { latitude: 10.0525, longitude: 78.341 }, status: 'operational' },
            { id: 'MEL-LEAK-01', name: 'Leak near Shop St', type: 'Leakage', location: { latitude: 10.0475, longitude: 78.3395 }, status: 'reported' }
        ],
        'chenkal': [
            { id: 'CHK-OHT-01', name: 'Chenkal Main OHT', type: 'Overhead Tank', location: { latitude: 8.358, longitude: 77.125 }, status: 'operational' },
            { id: 'CHK-PMP-01', name: 'Main Pump House', type: 'Pump House', location: { latitude: 8.3585, longitude: 77.1245 }, status: 'operational' },
            { id: 'CHK-VLV-01', name: 'Main Junction Valve', type: 'Valve', location: { latitude: 8.353, longitude: 77.130 }, status: 'operational' },
            { id: 'CHK-VLV-02', name: 'Hospital Jn Valve', type: 'Valve', location: { latitude: 8.350, longitude: 77.133 }, status: 'operational' },
            { id: 'CHK-TAP-01', name: 'Public Tap - Hospital', type: 'Public Tap', location: { latitude: 8.3495, longitude: 77.1345 }, status: 'operational' },
            { id: 'CHK-TAP-02', name: 'Public Tap - School', type: 'Public Tap', location: { latitude: 8.3565, longitude: 77.1375 }, status: 'operational' },
            { id: 'CHK-LEAK-01', name: 'Leak on School Line', type: 'Leakage', location: { latitude: 8.3555, longitude: 77.136 }, status: 'reported' }
        ],
        'kunuthuru': [
            { id: 'KNT-OHT-01', name: 'Kunuthuru OHT', type: 'Overhead Tank', location: { latitude: 14.410, longitude: 77.710 }, status: 'operational' },
            { id: 'KNT-PMP-01', name: 'Borewell Pump 3', type: 'Pump House', location: { latitude: 14.4105, longitude: 77.7095 }, status: 'operational' },
            { id: 'KNT-VLV-01', name: 'Main Junction Valve', type: 'Valve', location: { latitude: 14.415, longitude: 77.715 }, status: 'operational' },
            { id: 'KNT-TAP-01', name: 'Public Tap - West', type: 'Public Tap', location: { latitude: 14.4125, longitude: 77.7195 }, status: 'operational' },
            { id: 'KNT-TAP-02', name: 'Public Tap - East', type: 'Public Tap', location: { latitude: 14.4185, longitude: 77.7115 }, status: 'operational' },
            { id: 'KNT-LEAK-01', name: 'Leak on East Colony Line', type: 'Leakage', location: { latitude: 14.4175, longitude: 77.7115 }, status: 'reported' }
        ],
        'madukkarai': [
            { id: 'MDK-OHT-01', name: 'Madukkarai OHT', type: 'Overhead Tank', location: { latitude: 10.900, longitude: 76.950 }, status: 'operational' },
            { id: 'MDK-PMP-01', name: 'ACC Colony Pump', type: 'Pump House', location: { latitude: 10.9005, longitude: 76.9495 }, status: 'operational' },
            { id: 'MDK-VLV-01', name: 'Main Junction Valve', type: 'Valve', location: { latitude: 10.905, longitude: 76.955 }, status: 'operational' },
            { id: 'MDK-TAP-01', name: 'Public Tap - Market', type: 'Public Tap', location: { latitude: 10.9015, longitude: 76.961 }, status: 'operational' },
            { id: 'MDK-TAP-02', name: 'Public Tap - Factory', type: 'Public Tap', location: { latitude: 10.911, longitude: 76.959 }, status: 'operational' },
            { id: 'MDK-LEAK-01', name: 'Leak on Market Street', type: 'Leakage', location: { latitude: 10.901, longitude: 76.962 }, status: 'reported' }
        ],
        'thousand_lights': [
            { id: 'TL-OHT-01', name: 'Thousand Lights OHT', type: 'Overhead Tank', location: { latitude: 13.060, longitude: 80.255 }, status: 'operational' },
            { id: 'TL-PMP-01', name: 'Greams Road Pump', type: 'Pump House', location: { latitude: 13.0605, longitude: 80.2545 }, status: 'operational' },
            { id: 'TL-VLV-01', name: 'Anna Salai Junction Valve', type: 'Valve', location: { latitude: 13.055, longitude: 80.260 }, status: 'operational' },
        ],
        'ramapuram': [
            { id: 'RMP-OHT-01', name: 'Ramapuram OHT', type: 'Overhead Tank', location: { latitude: 13.030, longitude: 80.180 }, status: 'operational' },
            { id: 'RMP-PMP-01', name: 'Main Pump House', type: 'Pump House', location: { latitude: 13.0295, longitude: 80.1795 }, status: 'operational' },
            { id: 'RMP-VLV-01', name: 'Main Junction Valve', type: 'Valve', location: { latitude: 13.035, longitude: 80.185 }, status: 'operational' },
            { id: 'RMP-TAP-01', name: 'Public Tap - Valluvar Salai', type: 'Public Tap', location: { latitude: 13.031, longitude: 80.192 }, status: 'operational' },
        ],
        'alwarpet': [
            { id: 'ALW-OHT-01', name: 'Alwarpet OHT', type: 'Overhead Tank', location: { latitude: 13.036, longitude: 80.255 }, status: 'operational' },
            { id: 'ALW-PMP-01', name: 'TTK Road Pump', type: 'Pump House', location: { latitude: 13.0365, longitude: 80.2545 }, status: 'maintenance' },
            { id: 'ALW-VLV-01', name: 'Boat Club Jn Valve', type: 'Valve', location: { latitude: 13.032, longitude: 80.258 }, status: 'operational' },
            { id: 'ALW-TAP-01', name: 'Public Tap - Boat Club', type: 'Public Tap', location: { latitude: 13.028, longitude: 80.262 }, status: 'operational' }
        ],
        'royapettah': [
            { id: 'ROY-OHT-01', name: 'Royapettah OHT', type: 'Overhead Tank', location: { latitude: 13.050, longitude: 80.260 }, status: 'operational' },
            { id: 'ROY-PMP-01', name: 'Express Ave Pump', type: 'Pump House', location: { latitude: 13.0505, longitude: 80.2595 }, status: 'operational' },
            { id: 'ROY-VLV-01', name: 'Peters Road Valve', type: 'Valve', location: { latitude: 13.047, longitude: 80.263 }, status: 'operational' },
            { id: 'ROY-LEAK-01', name: 'Leak on Peters Road', type: 'Leakage', location: { latitude: 13.046, longitude: 80.264 }, status: 'reported' }
        ],
        't_nagar': [
            { id: 'TNG-OHT-01', name: 'T. Nagar OHT', type: 'Overhead Tank', location: { latitude: 13.040, longitude: 80.230 }, status: 'operational' },
            { id: 'TNG-PMP-01', name: 'Panagal Park Pump', type: 'Pump House', location: { latitude: 13.0405, longitude: 80.2295 }, status: 'operational' },
            { id: 'TNG-VLV-01', name: 'Main Junction Valve', type: 'Valve', location: { latitude: 13.037, longitude: 80.235 }, status: 'operational' },
            { id: 'TNG-TAP-01', name: 'Public Tap - Panagal Park', type: 'Public Tap', location: { latitude: 13.039, longitude: 80.238 }, status: 'operational' },
            { id: 'TNG-LEAK-01', name: 'Leak on Usman Road', type: 'Leakage', location: { latitude: 13.036, longitude: 80.233 }, status: 'reported' }
        ],
        'kulathoor': [
            { id: 'KUL-OHT-01', name: 'Kulathoor Main OHT', type: 'Overhead Tank', location: { latitude: 8.420, longitude: 77.060 }, status: 'operational' },
            { id: 'KUL-PMP-01', name: 'Kulathoor Pump', type: 'Pump House', location: { latitude: 8.4205, longitude: 77.0595 }, status: 'operational' },
            { id: 'KUL-VLV-01', name: 'Pozhiyoor Jn Valve', type: 'Valve', location: { latitude: 8.415, longitude: 77.065 }, status: 'operational' },
            { id: 'KUL-TAP-01', name: 'Public Tap - Pozhiyoor', type: 'Public Tap', location: { latitude: 8.411, longitude: 77.071 }, status: 'operational' },
        ],
        'kumarakom': [
            { id: 'KUM-OHT-01', name: 'Kumarakom Main OHT', type: 'Overhead Tank', location: { latitude: 9.616, longitude: 76.425 }, status: 'operational' },
            { id: 'KUM-PMP-01', name: 'Backwater Pump Station', type: 'Pump House', location: { latitude: 9.6165, longitude: 76.4245 }, status: 'operational' },
            { id: 'KUM-VLV-01', name: 'Resort Jn Valve', type: 'Valve', location: { latitude: 9.610, longitude: 76.430 }, status: 'maintenance' },
            { id: 'KUM-TAP-01', name: 'Public Tap - Bird Sanctuary', type: 'Public Tap', location: { latitude: 9.607, longitude: 76.436 }, status: 'operational' },
            { id: 'KUM-LEAK-01', name: 'Leak near Resort Area', type: 'Leakage', location: { latitude: 9.609, longitude: 76.432 }, status: 'reported' }
        ],
        'vijayapuram': [
            { id: 'VIJ-OHT-01', name: 'Vijayapuram OHT', type: 'Overhead Tank', location: { latitude: 9.570, longitude: 76.530 }, status: 'operational' },
            { id: 'VIJ-PMP-01', name: 'Main Pump House', type: 'Pump House', location: { latitude: 9.5705, longitude: 76.5295 }, status: 'operational' },
            { id: 'VIJ-VLV-01', name: 'Junction Valve', type: 'Valve', location: { latitude: 9.565, longitude: 76.535 }, status: 'operational' },
        ],
        'vazhappally': [
            { id: 'VAZ-OHT-01', name: 'Vazhappally OHT', type: 'Overhead Tank', location: { latitude: 9.490, longitude: 76.550 }, status: 'operational' },
            { id: 'VAZ-PMP-01', name: 'Pump House 1', type: 'Pump House', location: { latitude: 9.4905, longitude: 76.5495 }, status: 'operational' },
            { id: 'VAZ-VLV-01', name: 'Main Valve', type: 'Valve', location: { latitude: 9.485, longitude: 76.555 }, status: 'operational' },
            { id: 'VAZ-TAP-01', name: 'Public Tap', type: 'Public Tap', location: { latitude: 9.483, longitude: 76.558 }, status: 'faulty' }
        ],
        'paippad': [
            { id: 'PAI-OHT-01', name: 'Paippad Main OHT', type: 'Overhead Tank', location: { latitude: 9.430, longitude: 76.580 }, status: 'operational' },
            { id: 'PAI-PMP-01', name: 'Paippad Pump', type: 'Pump House', location: { latitude: 9.4305, longitude: 76.5795 }, status: 'faulty' },
            { id: 'PAI-LEAK-01', name: 'Leak on Main Line', type: 'Leakage', location: { latitude: 9.427, longitude: 76.582 }, status: 'reported' }
        ]
    };

    // This useMemo hook is the core of the change.
    // It merges the static/fallback panchayat markers with the live alerts.
    const mergedMarkers = useMemo(() => {
        // 1. Get the correct fallback data for the selected panchayat
        const fallbackData = panchayatId ? defaultMarkers[panchayatId] || [] : [];
        // 2. Use panchayat markers from DB if available, otherwise use fallback
        const baseMarkers = panchayatMarkers && panchayatMarkers.length > 0 ? panchayatMarkers : fallbackData;

        // 3. Transform live alerts into marker format
        const alertMarkers: Marker[] = (liveAlerts || []).map(alert => ({
            id: alert.id,
            name: alert.title,
            type: 'Alert',
            location: alert.location,
            status: alert.priority,
        }));

        // 4. Combine the panchayat markers and the live alert markers
        return [...baseMarkers, ...alertMarkers];
    }, [panchayatId, panchayatMarkers, liveAlerts]);

    const isLoading = isLoadingPanchayatMarkers || isLoadingAlerts;
    const error = panchayatError || alertsError;
    
    return { data: mergedMarkers, isLoading, error };
}



    

    







