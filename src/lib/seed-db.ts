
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
            'east_godavari': { name: 'East Godavari' },
        },
        'telangana': {
            'nizamabad': { name: 'Nizamabad' },
            'karimnagar': { name: 'Karimnagar' },
            'warangal': { name: 'Warangal' },
        }
    },
    mandals: {
        'nizamabad': { 'bodhan': { name: 'Bodhan' } }
    },
    panchayats: {
        'bodhan': { 'xyz_panchayat': { name: 'XYZ Panchayat' } }
    },
    pipelines: {
        'xyz_panchayat': [
            {
                id: "pl-main-1",
                name: "Main Feeder Line",
                status: "working",
                lastUpdated: new Date().toISOString(),
                details: { lengthKm: 2.5 },
                nodes: [
                    { latitude: 18.665, longitude: 77.895 },
                    { latitude: 18.670, longitude: 77.900 },
                    { latitude: 18.672, longitude: 77.905 },
                ]
            },
            {
                id: "pl-dist-a",
                name: "Hamlet A Distribution",
                status: "working",
                lastUpdated: new Date().toISOString(),
                details: { lengthKm: 1.2 },
                nodes: [
                    { latitude: 18.672, longitude: 77.905 },
                    { latitude: 18.675, longitude: 77.908 },
                    { latitude: 18.678, longitude: 77.906 },
                ]
            }
        ]
    }
};

async function seedDatabase() {
  try {
    console.log('Starting to seed database with location data...');
    const batch = writeBatch(db);

    // Seed states
    for (const [stateId, stateData] of Object.entries(locationData.states)) {
      batch.set(doc(db, 'states', stateId), stateData);
      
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
                    }
                }
             }
           }
        }
      }
    }
    
    await batch.commit();
    console.log('Database seeded successfully with location and pipeline data!');
    // The script will auto-terminate, no need for process.exit() in this environment
  } catch (error) {
    console.error('Error seeding database:', error);
    // The script will auto-terminate, no need for process.exit() in this environment
  }
}

seedDatabase();
