
import { initializeApp } from 'firebase/app';
import { getFirestore, writeBatch, doc, collection } from 'firebase/firestore';
import { firebaseConfig } from '@/firebase/config';

// Initialize a temporary Firebase app for the script
const firebaseApp = initializeApp(firebaseConfig);
const db = getFirestore(firebaseApp);

const states = {
    'andhra_pradesh': { name: 'Andhra Pradesh' },
    'telangana': { name: 'Telangana' },
    'tamil_nadu': { name: 'Tamil Nadu' },
    'karnataka': { name: 'Karnataka' },
    'maharashtra': { name: 'Maharashtra' },
};

// Example nested data (can be expanded)
const stateId = 'telangana';
const districtId = 'nizamabad';
const mandalId = 'bodhan';
const panchayatId = 'xyz_panchayat';

const locationData = {
    districts: { [districtId]: { name: 'Nizamabad' } },
    mandals: { [mandalId]: { name: 'Bodhan' } },
    panchayats: { [panchayatId]: { name: 'XYZ Panchayat' } },
};

const pipelines = [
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
  },
  {
    id: "pl-dist-b",
    name: "Hamlet B Distribution",
    status: "attention",
    lastUpdated: new Date().toISOString(),
    details: { lengthKm: 0.8 },
    nodes: [
      { latitude: 18.672, longitude: 77.905 },
      { latitude: 18.670, longitude: 77.910 },
      { latitude: 18.668, longitude: 77.912 },
    ]
  }
];

async function seedDatabase() {
  try {
    console.log('Starting to seed database with location data...');
    const batch = writeBatch(db);

    // Seed states
    for (const [id, data] of Object.entries(states)) {
      batch.set(doc(db, 'states', id), data);
    }
    // Seed districts for telangana example (if it doesn't exist, this won't hurt)
    for (const [id, data] of Object.entries(locationData.districts)) {
      batch.set(doc(db, 'states', stateId, 'districts', id), data);
    }
    // Seed mandals for telangana example
    for (const [id, data] of Object.entries(locationData.mandals)) {
      batch.set(doc(db, 'states', stateId, 'districts', districtId, 'mandals', id), data);
    }
    // Seed panchayats for telangana example
    for (const [id, data] of Object.entries(locationData.panchayats)) {
      batch.set(doc(db, 'states', stateId, 'districts', districtId, 'mandals', mandalId, 'panchayats', id), data);
    }

    // Seed pipelines for the specific panchayat in telangana example
    const pipelinesCollectionRef = collection(db, 'states', stateId, 'districts', districtId, 'mandals', mandalId, 'panchayats', panchayatId, 'pipelines');
    pipelines.forEach(pipeline => {
        const { id, ...pipelineData } = pipeline;
        batch.set(doc(pipelinesCollectionRef, id), pipelineData);
    });
    
    await batch.commit();
    console.log('Database seeded successfully with location and pipeline data!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
