// ukazka
export const seedVehicles = [
  {
    id: 'v1',
    brand: 'Škoda',
    model: 'Octavia III Combi',
    year: 2017,
    plate: 'BA123XY',
    vin: 'TMBJG7NE5H0123456',
    fuel: 'Nafta',
    mileage: 184500,
    stkDate: '2027-03-15'
  },
  {
    id: 'v2',
    brand: 'Volkswagen',
    model: 'Golf VII',
    year: 2014,
    plate: 'TT456AB',
    vin: 'WVWZZZAUZEW654321',
    fuel: 'Benzín',
    mileage: 142300,
    stkDate: '2027-01-08'
  }
]

export const seedRecords = [
  {
    id: 'r1',
    vehicleId: 'v1',
    date: '2026-04-12',
    mileage: 172000,
    type: 'servis',
    description: 'Výmena oleja, olejového, vzduchového a peľového filtra',
    cost: 189.5,
    garage: 'AutoServis Novák'
  },
  {
    id: 'r2',
    vehicleId: 'v1',
    date: '2026-10-20',
    mileage: 182100,
    type: 'pneu',
    description: 'Prezutie na zimné pneumatiky',
    cost: 40,
    garage: 'Pneu Centrum'
  },
  {
    id: 'r3',
    vehicleId: 'v2',
    date: '2026-01-08',
    mileage: 131000,
    type: 'stk',
    description: 'Technická a emisná kontrola – bez závad',
    cost: 85,
    garage: 'STK Trnava'
  },
  {
    id: 'r4',
    vehicleId: 'v2',
    date: '2026-07-03',
    mileage: 138900,
    type: 'oprava',
    description: 'Výmena predných brzdových kotúčov a doštičiek',
    cost: 260,
    garage: 'AutoServis Novák'
  }
]
