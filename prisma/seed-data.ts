// prisma/seed-data.ts

export const SEED_USER = {
  name: "Ahmed Samir",
  email: "ahmed@swiftlogix.app",
  password: "Password123!",
};

export const SEED_AREAS = [
  { name: "Maadi", city: "Cairo", deliveryFee: "40.00" },
  { name: "Nasr City", city: "Cairo", deliveryFee: "35.00" },
  { name: "Heliopolis", city: "Cairo", deliveryFee: "35.00" },
  { name: "6th of October", city: "Giza", deliveryFee: "50.00" },
  { name: "New Cairo", city: "Cairo", deliveryFee: "45.00" },
  { name: "Sheikh Zayed", city: "Giza", deliveryFee: "55.00", isActive: false },
];

export const SEED_CUSTOMERS = [
  { name: "Mariam Adel", phone: "01022148890", email: "mariam.adel@gmail.com" },
  { name: "Karim Fawzy", phone: "01144701235", email: null },
  {
    name: "Nour El-Sayed",
    phone: "01290315572",
    email: "nour.elsayed@outlook.com",
  },
  { name: "Omar Hassan", phone: "01066182043", email: "omar.h@gmail.com" },
  { name: "Salma Ibrahim", phone: "01555207781", email: "salma.ib@yahoo.com" },
  { name: "Youssef Magdy", phone: "01120963340", email: null },
  { name: "Hana Tarek", phone: "01277450019", email: "hana.tarek@gmail.com" },
  { name: "Mostafa Ali", phone: "01033896604", email: "mostafa.ali@gmail.com" },
  { name: "Laila Mahmoud", phone: "01011223344", email: null },
  { name: "Ahmed Kamal", phone: "01299887766", email: "a.kamal@gmail.com" },
  { name: "Dina Samy", phone: "01155667788", email: "dina.samy@gmail.com" },
  { name: "Tamer Nabil", phone: "01066554433", email: null },
  { name: "Rana Fathy", phone: "01544332211", email: "rana.fathy@gmail.com" },
  { name: "Hossam Zaki", phone: "01233445566", email: null },
  { name: "Yara Mostafa", phone: "01077889900", email: "yara.m@gmail.com" },
];

export const SHIPMENT_DESCRIPTIONS = [
  "Kitchen appliances, 2 boxes",
  "Laptop bag",
  "Winter clothes, 1 box",
  "Books",
  "Phone accessories",
  "Home decor",
];

export const SHIPMENTS_COUNT = 30;
