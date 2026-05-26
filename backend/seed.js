const mongoose = require('mongoose');
const Property = require('./models/Property');

mongoose.connect('mongodb://localhost:27017/propvista')
  .then(async () => {
    console.log('✅ Connected to MongoDB');
    await Property.deleteMany({});
    console.log('🗑️  Cleared old data');

    await Property.insertMany([

      // ── HOUSES ──────────────────────────────────────────────
      {
        title: 'Charming Victorian Family Home',
        description: 'Beautifully restored Victorian home with gourmet kitchen and private garden.',
        price: 1290000,
        type: 'House',
        status: 'For Sale',
        city: 'San Francisco',
        bedrooms: 5,
        bathrooms: 4,
        area: 4100,
        image: 'https://cdn.pixabay.com/photo/2016/11/18/17/20/living-room-1835923_1280.jpg',
        agentName: 'James Thornton',
        agentPhone: '+1 415-555-0202',
        isFeatured: true
      },
      {
        title: 'Modern Suburban Family Home',
        description: 'Newly built 4-bedroom home with open kitchen and large backyard.',
        price: 680000,
        type: 'House',
        status: 'For Sale',
        city: 'Austin',
        bedrooms: 4,
        bathrooms: 3,
        area: 2800,
        image: 'https://cdn.pixabay.com/photo/2017/08/27/10/16/interior-2685521_1280.jpg',
        agentName: 'Laura Kim',
        agentPhone: '+1 512-555-0707',
        isFeatured: true
      },
      {
        title: 'Rustic Country Farmhouse',
        description: '5-acre farmhouse with barn, pond and mountain views.',
        price: 875000,
        type: 'House',
        status: 'For Sale',
        city: 'Asheville',
        bedrooms: 4,
        bathrooms: 3,
        area: 3500,
        image: 'https://cdn.pixabay.com/photo/2016/06/24/10/47/house-1477041_1280.jpg',
        agentName: 'Robert Davis',
        agentPhone: '+1 828-555-0606',
        isFeatured: true
      },

      // ── APARTMENTS ──────────────────────────────────────────
      {
        title: 'Luxury Downtown Penthouse',
        description: 'Stunning penthouse with panoramic city views and floor-to-ceiling windows.',
        price: 2850000,
        type: 'Apartment',
        status: 'For Sale',
        city: 'New York',
        bedrooms: 4,
        bathrooms: 3,
        area: 3200,
        image: 'https://cdn.pixabay.com/photo/2017/03/28/12/11/chairs-2181960_1280.jpg',
        agentName: 'Sarah Mitchell',
        agentPhone: '+1 212-555-0101',
        isFeatured: true
      },
      {
        title: 'Spacious 3-Bed High-Rise',
        description: 'Bright apartment with modern kitchen, gym access and skyline views.',
        price: 3800,
        type: 'Apartment',
        status: 'For Rent',
        city: 'Chicago',
        bedrooms: 3,
        bathrooms: 2,
        area: 1800,
        image: 'https://cdn.pixabay.com/photo/2014/07/10/17/18/large-home-389271_1280.jpg',
        agentName: 'Priya Sharma',
        agentPhone: '+1 312-555-0505',
        isFeatured: true
      },
      {
        title: 'Cozy 1-Bed Apartment in Midtown',
        description: 'Bright one-bedroom steps from transit. Private balcony included.',
        price: 2200,
        type: 'Apartment',
        status: 'For Rent',
        city: 'New York',
        bedrooms: 1,
        bathrooms: 1,
        area: 720,
        image: 'https://cdn.pixabay.com/photo/2015/11/06/11/48/interior-1026452_1280.jpg',
        agentName: 'Daniel Park',
        agentPhone: '+1 212-555-0808',
        isFeatured: true
      },

      // ── VILLAS ──────────────────────────────────────────────
      {
        title: 'Modern Waterfront Villa',
        description: 'Waterfront villa with private dock, infinity pool and ocean views.',
        price: 5500000,
        type: 'Villa',
        status: 'For Sale',
        city: 'Miami',
        bedrooms: 6,
        bathrooms: 5,
        area: 6800,
        image: 'https://cdn.pixabay.com/photo/2016/11/29/03/53/house-1867187_1280.jpg',
        agentName: 'Elena Vasquez',
        agentPhone: '+1 305-555-0303',
        isFeatured: true
      },
      {
        title: 'Tuscan-Style Hillside Villa',
        description: 'Tuscan estate with vineyard views, wine cellar and heated pool.',
        price: 3200000,
        type: 'Villa',
        status: 'For Sale',
        city: 'Napa',
        bedrooms: 5,
        bathrooms: 4,
        area: 5200,
        image: 'https://cdn.pixabay.com/photo/2016/11/18/17/46/architecture-1836070_1280.jpg',
        agentName: 'Marco Bellini',
        agentPhone: '+1 707-555-0909',
        isFeatured: true
      },
      {
        title: 'Mediterranean Beach Villa',
        description: 'Beachfront villa with private beach access and ocean views.',
        price: 18000,
        type: 'Villa',
        status: 'For Rent',
        city: 'Malibu',
        bedrooms: 4,
        bathrooms: 4,
        area: 4400,
        image: 'https://cdn.pixabay.com/photo/2017/09/09/18/25/living-room-2732939_1280.jpg',
        agentName: 'Sophie Lane',
        agentPhone: '+1 310-555-1010',
        isFeatured: true
      },

      // ── STUDIOS ─────────────────────────────────────────────
      {
        title: 'Cozy Studio in Arts District',
        description: 'Stylish studio with exposed brick near galleries and cafes.',
        price: 2400,
        type: 'Studio',
        status: 'For Rent',
        city: 'Los Angeles',
        bedrooms: 0,
        bathrooms: 1,
        area: 520,
        image: 'https://cdn.pixabay.com/photo/2016/11/30/08/48/bedroom-1872196_1280.jpg',
        agentName: 'Mike Chen',
        agentPhone: '+1 323-555-0404',
        isFeatured: true
      },
      {
        title: 'Modern Studio Near University',
        description: 'Compact studio near top universities. All utilities included.',
        price: 1600,
        type: 'Studio',
        status: 'For Rent',
        city: 'Boston',
        bedrooms: 0,
        bathrooms: 1,
        area: 420,
        image: 'https://cdn.pixabay.com/photo/2017/03/22/17/39/kitchen-2165756_1280.jpg',
        agentName: 'Olivia Grant',
        agentPhone: '+1 617-555-1111',
        isFeatured: true
      },
      {
        title: 'Loft Studio with City Views',
        description: 'Double-height loft with floor-to-ceiling windows and skyline views.',
        price: 185000,
        type: 'Studio',
        status: 'For Sale',
        city: 'Seattle',
        bedrooms: 0,
        bathrooms: 1,
        area: 650,
        image: 'https://cdn.pixabay.com/photo/2016/11/18/17/20/living-room-1835923_640.jpg',
        agentName: 'Nathan Cross',
        agentPhone: '+1 206-555-1212',
        isFeatured: true
      },

      // ── COMMERCIAL ──────────────────────────────────────────
      {
        title: 'Prime Retail Space Downtown',
        description: 'High foot-traffic retail unit with glass frontage and loading bay.',
        price: 8500,
        type: 'Commercial',
        status: 'For Rent',
        city: 'Houston',
        bedrooms: 0,
        bathrooms: 2,
        area: 2200,
        image: 'https://cdn.pixabay.com/photo/2015/01/07/15/51/office-590491_1280.jpg',
        agentName: 'Tony Walsh',
        agentPhone: '+1 713-555-1313',
        isFeatured: true
      },
      {
        title: 'Modern Office Space Tech Hub',
        description: 'Open-plan office in premium tech park with 24/7 security.',
        price: 1200000,
        type: 'Commercial',
        status: 'For Sale',
        city: 'San Jose',
        bedrooms: 0,
        bathrooms: 4,
        area: 5000,
        image: 'https://cdn.pixabay.com/photo/2017/08/02/01/01/living-room-2569325_1280.jpg',
        agentName: 'Jessica Huang',
        agentPhone: '+1 408-555-1414',
        isFeatured: true
      },
      {
        title: 'Warehouse & Distribution Unit',
        description: 'Large warehouse with 30ft ceilings, loading docks and highway access.',
        price: 6200,
        type: 'Commercial',
        status: 'For Rent',
        city: 'Dallas',
        bedrooms: 0,
        bathrooms: 3,
        area: 12000,
        image: 'https://cdn.pixabay.com/photo/2016/11/19/13/06/bed-1839184_1280.jpg',
        agentName: 'Brad Cooper',
        agentPhone: '+1 214-555-1515',
        isFeatured: true
      }

    ]);

    await mongoose.disconnect();
  })
  .catch(err => console.error('❌ Error:', err));