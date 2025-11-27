// Mock data for restaurants and customers in Mumbai

export interface Location {
  id: string;
  name: string;
  address: string;
  coordinates: [number, number]; // [longitude, latitude]
  phone?: string;
  type: 'restaurant' | 'customer';
}

// Popular restaurants in Mumbai
export const mockRestaurants: Location[] = [
  {
    id: 'rest_1',
    name: 'Britannia & Co.',
    address: 'Ballard Estate, Fort, Mumbai',
    coordinates: [72.8347, 18.9332],
    phone: '+91 22 2261 5264',
    type: 'restaurant'
  },
  {
    id: 'rest_2',
    name: 'Bademiya',
    address: 'Tulloch Road, Behind Taj Mahal Palace, Colaba',
    coordinates: [72.8311, 18.9217],
    phone: '+91 22 2284 8038',
    type: 'restaurant'
  },
  {
    id: 'rest_3',
    name: 'Café Mondegar',
    address: 'Metro House, Colaba Causeway',
    coordinates: [72.8298, 18.9193],
    phone: '+91 22 2202 0591',
    type: 'restaurant'
  },
  {
    id: 'rest_4',
    name: 'Swathi Snacks',
    address: 'Tardeo Road, Mumbai Central',
    coordinates: [72.8185, 18.9697],
    phone: '+91 22 2381 8924',
    type: 'restaurant'
  },
  {
    id: 'rest_5',
    name: 'The Bombay Canteen',
    address: 'Kamala Mills, Lower Parel',
    coordinates: [72.8289, 19.0012],
    phone: '+91 22 4966 6666',
    type: 'restaurant'
  },
  {
    id: 'rest_6',
    name: 'Trishna',
    address: 'Kala Ghoda, Fort, Mumbai',
    coordinates: [72.8314, 18.9275],
    phone: '+91 22 2270 3213',
    type: 'restaurant'
  },
  {
    id: 'rest_7',
    name: 'Mahesh Lunch Home',
    address: 'Juhu Tara Road, Juhu',
    coordinates: [72.8263, 19.1076],
    phone: '+91 22 2660 3938',
    type: 'restaurant'
  },
  {
    id: 'rest_8',
    name: 'Highway Gomantak',
    address: 'Bandra West, Mumbai',
    coordinates: [72.8261, 19.0596],
    phone: '+91 22 2640 6590',
    type: 'restaurant'
  },
  {
    id: 'rest_9',
    name: 'Sarvi',
    address: 'Nagpada Junction, Mumbai Central',
    coordinates: [72.8336, 18.9676],
    phone: '+91 22 2308 5924',
    type: 'restaurant'
  },
  {
    id: 'rest_10',
    name: 'Gajalee',
    address: 'Vile Parle West, Mumbai',
    coordinates: [72.8397, 19.1005],
    phone: '+91 22 2626 6880',
    type: 'restaurant'
  }
];

// Customer delivery locations across Mumbai
export const mockCustomers: Location[] = [
  {
    id: 'cust_1',
    name: 'Nariman Point Office',
    address: 'Nariman Point, Mumbai',
    coordinates: [72.8231, 18.9256],
    phone: '+91 98200 12345',
    type: 'customer'
  },
  {
    id: 'cust_2',
    name: 'Bandra Residence',
    address: 'Hill Road, Bandra West',
    coordinates: [72.8281, 19.0544],
    phone: '+91 98200 23456',
    type: 'customer'
  },
  {
    id: 'cust_3',
    name: 'Powai Lake View',
    address: 'Powai, Mumbai',
    coordinates: [72.9051, 19.1197],
    phone: '+91 98200 34567',
    type: 'customer'
  },
  {
    id: 'cust_4',
    name: 'Andheri East Corporate',
    address: 'MIDC, Andheri East',
    coordinates: [72.8697, 19.1136],
    phone: '+91 98200 45678',
    type: 'customer'
  },
  {
    id: 'cust_5',
    name: 'Worli Sea Face',
    address: 'Worli Sea Face, Mumbai',
    coordinates: [72.8145, 18.9988],
    phone: '+91 98200 56789',
    type: 'customer'
  },
  {
    id: 'cust_6',
    name: 'Dadar West Home',
    address: 'Shivaji Park, Dadar West',
    coordinates: [72.8384, 19.0215],
    phone: '+91 98200 67890',
    type: 'customer'
  },
  {
    id: 'cust_7',
    name: 'Malad West Flat',
    address: 'Malad West, Mumbai',
    coordinates: [72.8397, 19.1866],
    phone: '+91 98200 78901',
    type: 'customer'
  },
  {
    id: 'cust_8',
    name: 'Churchgate Office',
    address: 'Veer Nariman Road, Churchgate',
    coordinates: [72.8269, 18.9322],
    phone: '+91 98200 89012',
    type: 'customer'
  },
  {
    id: 'cust_9',
    name: 'Goregaon Residence',
    address: 'Film City Road, Goregaon East',
    coordinates: [72.8659, 19.1653],
    phone: '+91 98200 90123',
    type: 'customer'
  },
  {
    id: 'cust_10',
    name: 'Lower Parel Apartment',
    address: 'Lower Parel, Mumbai',
    coordinates: [72.8311, 18.9969],
    phone: '+91 98200 01234',
    type: 'customer'
  },
  {
    id: 'cust_11',
    name: 'Marine Drive Flat',
    address: 'Marine Drive, Mumbai',
    coordinates: [72.8235, 18.9432],
    phone: '+91 98200 11111',
    type: 'customer'
  },
  {
    id: 'cust_12',
    name: 'Santacruz Home',
    address: 'Santacruz West, Mumbai',
    coordinates: [72.8389, 19.0825],
    phone: '+91 98200 22222',
    type: 'customer'
  },
  {
    id: 'cust_13',
    name: 'Mulund Residence',
    address: 'Mulund West, Mumbai',
    coordinates: [72.9561, 19.1725],
    phone: '+91 98200 33333',
    type: 'customer'
  },
  {
    id: 'cust_14',
    name: 'Colaba Apartment',
    address: 'Colaba Causeway, Mumbai',
    coordinates: [72.8265, 18.9067],
    phone: '+91 98200 44444',
    type: 'customer'
  },
  {
    id: 'cust_15',
    name: 'Versova Beach House',
    address: 'Versova, Andheri West',
    coordinates: [72.8117, 19.1318],
    phone: '+91 98200 55555',
    type: 'customer'
  }
];

// SQL for creating and populating database tables
export const createTablesSQL = `
-- Create restaurants table
CREATE TABLE IF NOT EXISTS restaurants (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  address TEXT NOT NULL,
  longitude DECIMAL(10, 7) NOT NULL,
  latitude DECIMAL(10, 7) NOT NULL,
  phone TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create customers table
CREATE TABLE IF NOT EXISTS customers (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  address TEXT NOT NULL,
  longitude DECIMAL(10, 7) NOT NULL,
  latitude DECIMAL(10, 7) NOT NULL,
  phone TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
`;

export const insertDataSQL = `
-- Insert restaurants
INSERT INTO restaurants (id, name, address, longitude, latitude, phone) VALUES
${mockRestaurants.map(r => 
  `('${r.id}', '${r.name.replace(/'/g, "''")}', '${r.address.replace(/'/g, "''")}', ${r.coordinates[0]}, ${r.coordinates[1]}, '${r.phone || ''}')`
).join(',\n')};

-- Insert customers
INSERT INTO customers (id, name, address, longitude, latitude, phone) VALUES
${mockCustomers.map(c => 
  `('${c.id}', '${c.name.replace(/'/g, "''")}', '${c.address.replace(/'/g, "''")}', ${c.coordinates[0]}, ${c.coordinates[1]}, '${c.phone || ''}')`
).join(',\n')};
`;
