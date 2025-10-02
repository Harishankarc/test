import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs, writeBatch, doc } from 'firebase/firestore';
import { firebaseConfig } from '../firebase/config'; // Adjust the path as necessary

// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);
const db = getFirestore(firebaseApp);

const villageId = 'village_1';

const sampleAssets = [
  // Pipelines
  {
    assetId: 'pipe_main_1',
    type: 'pipeline',
    name: 'Main Pipeline Section 1',
    status: 'working',
    location: { latitude: 16.505, longitude: 80.645 }, // Start point
    path: [
      [16.505, 80.645],
      [16.508, 80.650],
      [16.502, 80.655],
    ],
    lastUpdated: new Date().toISOString(),
    details: { description: 'Main pipeline from reservoir.' },
  },
  {
    assetId: 'pipe_main_2',
    type: 'pipeline',
    name: 'Main Pipeline Section 2',
    status: 'working',
    location: { latitude: 16.502, longitude: 80.655 }, // Start point
    path: [
        [16.502, 80.655],
        [16.509, 80.660],
    ],
    lastUpdated: new Date().toISOString(),
    details: { description: 'Pipeline branch towards Hamlet A.' },
  },
  // Pumps and Tanks
  {
    assetId: 'tank_main',
    type: 'tank',
    name: 'Village Main Water Tank',
    status: 'working',
    location: { latitude: 16.5, longitude: 80.65 },
    lastUpdated: new Date().toISOString(),
    details: { description: 'Capacity: 50,000L. Status: Working Fine.' },
  },
  {
    assetId: 'pump_main',
    type: 'pump',
    name: 'Pump Station 1',
    status: 'faulty',
    location: { latitude: 16.505, longitude: 80.658 },
    lastUpdated: new Date().toISOString(),
    details: { description: 'Status: Faulty (Low Pressure). Last Maintained: 2024-07-15' },
  },
  {
    assetId: 'pump_borewell_1',
    type: 'pump',
    name: 'Borewell Pump 1',
    status: 'working',
    location: { latitude: 16.510, longitude: 80.652 },
    lastUpdated: new Date().toISOString(),
    details: { description: 'Running for 4 hours.', flowRate: 30 },
  },
  // Test Points
  {
    assetId: 'tp_001',
    type: 'testPoint',
    name: 'Test Point 1 (Near Tank)',
    status: 'attention',
    location: { latitude: 16.503, longitude: 80.648 },
    lastUpdated: new Date().toISOString(),
    details: {
      description: 'Last Test: 2024-07-29. Results are nominal.',
      ph: 7.2,
      turbidity: 0.8,
      chlorine: 0.6,
    },
  },
  {
    assetId: 'tp_002',
    type: 'testPoint',
    name: 'Test Point 2 (Hamlet A)',
    status: 'attention',
    location: { latitude: 16.506, longitude: 80.656 },
    lastUpdated: new Date().toISOString(),
    details: {
        description: 'Last Test: 2024-07-29. Results are nominal.',
        ph: 7.4,
        turbidity: 0.5,
        chlorine: 0.8,
    },
  },
];


async function seedDatabase() {
    console.log(`Starting to seed database for village: ${villageId}...`);
    
    const assetsCollectionRef = collection(db, 'villages', villageId, 'assets');

    // Check if collection is empty
    const snapshot = await getDocs(assetsCollectionRef);
    if (!snapshot.empty) {
        console.log(`Collection 'villages/${villageId}/assets' is not empty. Skipping seed.`);
        process.exit(0);
        return;
    }

    try {
        const batch = writeBatch(db);
        sampleAssets.forEach(asset => {
            const docRef = doc(assetsCollectionRef, asset.assetId); // Use assetId for a clean document ID
            batch.set(docRef, asset);
        });

        await batch.commit();
        console.log(`Seeded 'villages/${villageId}/assets' collection with ${sampleAssets.length} documents.`);
        console.log('Database seeding completed successfully!');
    } catch (error) {
        console.error('Error seeding database:', error);
    }
    
    process.exit(0);
}

seedDatabase();
