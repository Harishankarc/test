import { initializeApp } from 'firebase/app';
import { getFirestore, collection, writeBatch } from 'firebase/firestore';
import { firebaseConfig } from '@/firebase/config';

// Initialize a temporary Firebase app for the script
const firebaseApp = initializeApp(firebaseConfig);
const db = getFirestore(firebaseApp);

const villageId = 'village01';

const assets = [
  {
    assetId: "pump001",
    type: "pump",
    name: "Main Borewell Pump",
    status: "working",
    location: { latitude: 26.852, longitude: 80.950 },
    lastUpdated: new Date().toISOString(),
    details: { pumpRunningHours: 5, flowRate: 25, leakDetected: false, waterQuality": "safe" }
  },
  {
    assetId: "pump002",
    type: "pump",
    name: "River Intake Pump",
    status: "attention",
    location: { latitude: 26.860, longitude: 80.942 },
    lastUpdated: new Date().toISOString(),
    details: { pumpRunningHours: 8, flowRate: 20, leakDetected": false, waterQuality": "safe" }
  },
  {
    assetId: "tank01",
    type: "tank",
    name: "Main OHT",
    status: "working",
    location: { latitude: 26.848, longitude: 80.945 },
    lastUpdated: new Date().toISOString(),
    details: { pressure: 1.5 }
  },
  {
    assetId: "pipe01",
    type: "pipeline",
    name: "Main Feeder Line",
    status: "working",
    location: { latitude: 26.850, longitude: 80.946 }, // Midpoint for general location
    lastUpdated: new Date().toISOString(),
    nodes: [
      { latitude: 26.852, longitude: 80.950 }, // pump001
      { latitude: 26.848, longitude: 80.945 }  // tank01
    ]
  },
  {
    assetId: "valve01",
    type: "valve",
    name: "Hamlet 1 Isolation Valve",
    status: "faulty",
    location: { latitude: 26.845, longitude: 80.940 },
    lastUpdated: new Date().toISOString(),
    details: {}
  },
];

async function seedDatabase() {
  try {
    console.log(`Starting to seed database for village: ${villageId}...`);

    const batch = writeBatch(db);
    const assetsCollectionRef = collection(db, 'villages', villageId, 'assets');

    assets.forEach((asset) => {
      const docRef = collection(assetsCollectionRef, asset.assetId).parent;
      if (docRef) {
         batch.set(docRef.doc(asset.assetId), asset);
      }
    });

    await batch.commit();

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
