import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, getDocs, writeBatch } from 'firebase/firestore';
import { firebaseConfig } from '../firebase/config'; // Adjust the path as necessary

// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);
const db = getFirestore(firebaseApp);

const sampleData = {
    pipelines: [
      {
        path: [
            [16.505, 80.645],
            [16.508, 80.650],
            [16.502, 80.655],
            [16.509, 80.660],
        ]
      },
    ],
    pumpsAndTanks: [
      {
          coordinates: [16.5, 80.65],
          status: 'working',
          description: '<strong>Village Water Tank</strong><p>Capacity: 50,000L<br/>Status: Working Fine</p>',
      },
      {
          coordinates: [16.505, 80.658],
          status: 'faulty',
          description: '<strong>Pump Station 1</strong><p>Status: Faulty (Low Pressure)<br/>Last Maintained: 2024-07-15</p>',
      }
    ],
    testPoints: [
        {
            coordinates: [16.503, 80.648],
            description: '<strong>Test Point 1</strong><p>Last Test: 2024-07-29<br/>pH: 7.2<br/>Turbidity: 0.8 NTU<br/>Chlorine: 0.6 ppm</p>'
        },
        {
            coordinates: [16.506, 80.656],
            description: '<strong>Test Point 2</strong><p>Last Test: 2024-07-29<br/>pH: 7.4<br/>Turbidity: 0.5 NTU<br/>Chlorine: 0.8 ppm</p>'
        }
    ]
  };

async function seedCollection(collectionName: keyof typeof sampleData, data: any[]) {
    const collectionRef = collection(db, collectionName);

    // Check if collection is empty
    const snapshot = await getDocs(collectionRef);
    if (!snapshot.empty) {
        console.log(`Collection '${collectionName}' is not empty. Skipping seed.`);
        return;
    }

    const batch = writeBatch(db);
    data.forEach(item => {
        const docRef = collection(db, collectionName).doc();
        batch.set(docRef, item);
    });

    await batch.commit();
    console.log(`Seeded '${collectionName}' collection with ${data.length} documents.`);
}

async function seedDatabase() {
    console.log('Starting to seed database...');
    try {
        await seedCollection('pipelines', sampleData.pipelines);
        await seedCollection('pumpsAndTanks', sampleData.pumpsAndTanks);
        await seedCollection('testPoints', sampleData.testPoints);
        console.log('Database seeding completed successfully!');
    } catch (error) {
        console.error('Error seeding database:', error);
    }
    // The script will exit automatically.
    process.exit(0);
}

seedDatabase();
