import { initializeApp } from 'firebase/app';
import { getFirestore, collection, writeBatch, doc } from 'firebase/firestore';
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
    status: "on",
    location: { latitude: 26.852, longitude: 80.950 },
    lastUpdated: new Date().toISOString(),
    details: { pumpingCapacityMLD: 1.2, powerConsumptionKW: 15 }
  },
  {
    assetId: "tank01",
    type: "tank",
    name: "Main OHT",
    status: "working",
    location: { latitude: 26.848, longitude: 80.945 },
    lastUpdated: new Date().toISOString(),
    details: { capacityLiters: 50000, currentWaterLevelPercent: 75, pressure: 1.5 }
  },
  {
    assetId: "pipe01",
    type: "pipeline",
    name: "Main Feeder Line",
    status: "working",
    location: { latitude: 26.850, longitude: 80.9475 }, // Midpoint for general location
    lastUpdated: new Date().toISOString(),
    details: { lengthKm: 1.5, flowCapacityMLD: 1.5, pressure: 1.6 },
    nodes: [
      { latitude: 26.852, longitude: 80.950 }, // pump001
      { latitude: 26.848, longitude: 80.945 }  // tank01
    ]
  },
   {
    assetId: "pipe02",
    type: "pipeline",
    name: "Distribution Line - Hamlet A",
    status: "working",
    location: { latitude: 26.8465, longitude: 80.9425 }, // Midpoint
    lastUpdated: new Date().toISOString(),
    details: { lengthKm: 0.8, flowCapacityMLD: 0.5, pressure: 1.4 },
    nodes: [
        { latitude: 26.848, longitude: 80.945 }, // tank01
        { latitude: 26.845, longitude: 80.940 }, // household cluster
    ]
  },
  {
    assetId: "sensor01",
    type: "test-point",
    name: "OHT Outlet Sensor",
    status: "working",
    location: { latitude: 26.8478, longitude: 80.9448 },
    lastUpdated: new Date().toISOString(),
    details: { tds: 280, ph: 7.6, turbidity: 0.9, flowRate: 1500 }
  },
  {
    assetId: "sensor02",
    type: "test-point",
    name: "Hamlet A End-Point",
    status: "attention",
    location: { latitude: 26.845, longitude: 80.940 },
    lastUpdated: new Date().toISOString(),
    details: { tds: 310, ph: 7.2, turbidity: 1.2, flowRate: 1450 }
  },
  {
    assetId: "household01",
    type: "household",
    name: "Hamlet A Connections",
    status: "working",
    location: { latitude: 26.845, longitude: 80.940 },
    lastUpdated: new Date().toISOString(),
    details: { householdCount: 50, dailyUsageLiters: 25000 }
  },
  {
    assetId: "reservoir01",
    type: "reservoir",
    name: "Village Lake",
    status: "working",
    location: { latitude: 26.86, longitude: 80.93 },
    lastUpdated: new Date().toISOString(),
    details: { areaSqKm: 0.5, storageCapacityML: 150, currentLevelM: 8.2 },
    nodes: [
        { latitude: 26.862, longitude: 80.928 },
        { latitude: 26.861, longitude: 80.932 },
        { latitude: 26.858, longitude: 80.933 },
        { latitude: 26.859, longitude: 80.927 },
    ]
  }
];

async function seedDatabase() {
  try {
    console.log(`Starting to seed database for village: ${villageId}...`);

    const batch = writeBatch(db);
    const assetsCollectionRef = collection(db, 'villages', villageId, 'assets');

    assets.forEach((asset) => {
      const docRef = doc(assetsCollectionRef, asset.assetId);
      batch.set(docRef, asset);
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
