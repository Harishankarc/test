
import { initializeApp } from 'firebase/app';
import { getFirestore, writeBatch, doc } from 'firebase/firestore';
import { firebaseConfig } from '@/firebase/config';

// Initialize a temporary Firebase app for the script
const firebaseApp = initializeApp(firebaseConfig);
const db = getFirestore(firebaseApp);

const locationData = {
    states: {
        'andhra_pradesh': { name: 'Andhra Pradesh' },
        'telangana': { name: 'Telangana' },
    },
    districts: {
        'andhra_pradesh': {
            'anathapuram': { name: 'Anathapuram' },
            'chittoor': { name: 'Chittoor' },
            'prakasam': { name: 'Prakasam' },
        },
        'telangana': {
            'nizamabad': { name: 'Nizamabad' },
            'karimnagar': { name: 'Karimnagar' },
            'warangal': { name: 'Warangal' },
        }
    },
    mandals: {
        'nizamabad': { 'bodhan': { name: 'Bodhan' } },
        'anathapuram': { 'hindupur': { name: 'Hindupur' } },
        'prakasam': { 'ongole': { name: 'Ongole' } },
    },
    panchayats: {
        'bodhan': { 'xyz_panchayat': { name: 'XYZ Panchayat' } },
        'hindupur': { 'lepaskhi': { name: 'Lepakshi' } },
        'ongole': { 'kothapatnam': { name: 'Kothapatnam' } },
    },
    pipelines: {
        'xyz_panchayat': [
            {
                id: "pl-main-1",
                name: "Main Feeder Line",
                type: "main",
                status: "working",
                lastUpdated: new Date().toISOString(),
                details: { lengthKm: 2.5, flowCapacityMLD: 1.5, pressure: 5 },
                nodes: [
                    { latitude: 18.665, longitude: 77.895 },
                    { latitude: 18.670, longitude: 77.900 },
                    { latitude: 18.672, longitude: 77.905 },
                ]
            },
            {
                id: "pl-dist-a",
                name: "Hamlet A Distribution",
                type: "distribution",
                status: "working",
                lastUpdated: new Date().toISOString(),
                details: { lengthKm: 1.2, flowCapacityMLD: 0.5, pressure: 4.5 },
                nodes: [
                    { latitude: 18.672, longitude: 77.905 },
                    { latitude: 18.675, longitude: 77.908 },
                    { latitude: 18.678, longitude: 77.906 },
                ]
            }
        ],
        'lepaskhi': [
            {
                id: "LPK-MAIN-01",
                name: "Lepakshi Main Feeder",
                type: "main",
                status: "working",
                lastUpdated: new Date().toISOString(),
                details: { lengthKm: 3.1, flowCapacityMLD: 2.0, pressure: 5.2 },
                nodes: [
                    { latitude: 13.804, longitude: 77.609 }, // Start point
                    { latitude: 13.805, longitude: 77.612 },
                    { latitude: 13.802, longitude: 77.615 }, // End point
                ]
            },
            {
                id: "LPK-DIST-TPL",
                name: "Temple Road Distribution",
                type: "distribution",
                status: "attention",
                lastUpdated: new Date().toISOString(),
                details: { lengthKm: 0.8, flowCapacityMLD: 0.4, pressure: 4.1 },
                nodes: [
                    { latitude: 13.802, longitude: 77.615 }, // Start from main feeder
                    { latitude: 13.801, longitude: 77.617 },
                    { latitude: 13.800, longitude: 77.616 }, // End near temple area
                ]
            }
        ]
    },
    markers: {
        'lepaskhi': [
            { id: 'M-OHT-01', name: 'Main Overhead Tank', type: 'Overhead Tank', location: { latitude: 13.808, longitude: 77.605 }, status: 'operational' },
            { id: 'M-PMP-01', name: 'Main Pump House', type: 'Pump House', location: { latitude: 13.8085, longitude: 77.6045 }, status: 'operational' },
            { id: 'M-VLV-01', name: 'Junction 1 Valve', type: 'Valve', location: { latitude: 13.805, longitude: 77.612 }, status: 'operational' },
        ]
    },
    alerts: [
        {
            id: 'alert-001',
            title: 'Live Leak Alert',
            type: 'Leakage',
            priority: 'High',
            location: { latitude: 13.806, longitude: 77.613 },
            timestamp: new Date()
        },
        {
            id: 'alert-002',
            title: 'Live Pump Fault',
            type: 'Pump Fault',
            priority: 'Medium',
            location: { latitude: 10.9335, longitude: 77.0015 },
            timestamp: new Date()
        }
    ]
};

async function seedDatabase() {
  try {
    console.log('Starting to seed database with location data...');
    const batch = writeBatch(db);

    // Seed alerts
    for (const alertData of locationData.alerts) {
        const alertRef = doc(db, 'alerts', alertData.id);
        batch.set(alertRef, {
            title: alertData.title,
            type: alertData.type,
            priority: alertData.priority,
            location: alertData.location,
            timestamp: alertData.timestamp
        });
    }

    // Seed states
    for (const [stateId, stateData] of Object.entries(locationData.states)) {
      const stateRef = doc(db, 'states', stateId);
      batch.set(stateRef, stateData);
      
      // Seed districts for this state
      if (locationData.districts[stateId as keyof typeof locationData.districts]) {
        for (const [districtId, districtData] of Object.entries(locationData.districts[stateId as keyof typeof locationData.districts])) {
          const districtRef = doc(db, `states/${stateId}/districts`, districtId);
          batch.set(districtRef, districtData);

           // Seed mandals if they exist for this district
           if (locationData.mandals[districtId as keyof typeof locationData.mandals]) {
             for (const [mandalId, mandalData] of Object.entries(locationData.mandals[districtId as keyof typeof locationData.mandals])) {
                const mandalRef = doc(db, `states/${stateId}/districts/${districtId}/mandals`, mandalId);
                batch.set(mandalRef, mandalData);

                // Seed panchayats if they exist for this mandal
                if (locationData.panchayats[mandalId as keyof typeof locationData.panchayats]) {
                    for (const [panchayatId, panchayatData] of Object.entries(locationData.panchayats[mandalId as keyof typeof locationData.panchayats])) {
                        const panchayatRef = doc(db, `states/${stateId}/districts/${districtId}/mandals/${mandalId}/panchayats`, panchayatId);
                        batch.set(panchayatRef, panchayatData);

                        // Seed pipelines for this panchayat
                        if (locationData.pipelines[panchayatId as keyof typeof locationData.pipelines]) {
                            for (const pipeline of locationData.pipelines[panchayatId as keyof typeof locationData.pipelines]) {
                                const pipelineRef = doc(db, `states/${stateId}/districts/${districtId}/mandals/${mandalId}/panchayats/${panchayatId}/pipelines`, pipeline.id);
                                batch.set(pipelineRef, pipeline);
                            }
                        }
                        
                        // Seed markers for this panchayat
                        if (locationData.markers[panchayatId as keyof typeof locationData.markers]) {
                            for (const marker of locationData.markers[panchayatId as keyof typeof locationData.markers]) {
                                const markerRef = doc(db, `states/${stateId}/districts/${districtId}/mandals/${mandalId}/panchayats/${panchayatId}/markers`, marker.id);
                                batch.set(markerRef, marker);
                            }
                        }
                    }
                }
             }
           }
        }
      }
    }
    
    await batch.commit();
    console.log('Database seeded successfully with location, pipeline, and marker data!');
    // The script will auto-terminate, no need for process.exit() in this environment
  } catch (error) {
    console.error('Error seeding database:', error);
    // The script will auto-terminate, no need for process.exit() in this environment
  }
}

seedDatabase();

    