export interface PropertyPageData {
    dbId: number;
    slug: string;
    area: string;
    title: string;
    description: string;
    blurb: string;
    streetAddress: string;
    postalCode: string;
    latitude: number;
    longitude: number;
    defaultAmenities: string[];
}

// dbId keyed like the existing staticData in Properties.tsx (1=Kolapakkam, 2=Elite, 3=Prime)
export const PROPERTY_PAGES: Record<number, PropertyPageData> = {
    1: {
        dbId: 1,
        slug: 'kolapakkam-homestay',
        area: 'Kolapakkam',
        title: 'Friendlystay Homestay Chennai | AC Rooms & 2BHK from ₹1,500',
        description:
            'Book Friendlystay Homestay - furnished AC rooms & 2BHK flats near Thamizh Nagar, Gerugambakkam, Chennai 600128. WiFi, kitchen, parking from ₹1,500/night. WhatsApp +91 98409 20824.',
        blurb:
            'Friendlystay Homestay is a furnished homestay in Thamizh Nagar, Kolapakkam, near Rajendran Nagar and Gerugambakkam in west Chennai. With furnished rooms and flats with kitchens, it suits working professionals and families at ₹1,500–₹3,000 per night. Free Wi-Fi, AC, parking and CCTV make it a popular choice for weekly and monthly rentals.',
        streetAddress: '29, Thamizh Nagar 3rd St, Rajendran Nagar, Thiruvengadam Nagar, Kolapakkam, Gerugambakkam',
        postalCode: '600128',
        latitude: 13.015609213914878,
        longitude: 80.14448647358988,
        defaultAmenities: [
            'Free Wi-Fi', 'Air Conditioning', 'Kitchen', 'Parking', 'CCTV Security', 'Power Backup', 'TV', 'Washing Machine'
        ],
    },
    2: {
        dbId: 2,
        slug: 'mugalivakkam-homestay',
        area: 'Mugalivakkam',
        title: 'Mugalivakkam Homestay Chennai | Elite Rooms from ₹2,000',
        description:
            'Book Friendlystay Elite Mugalivakkam - deluxe AC rooms with balcony views & dining hall near Karpaga Vinayagar Temple, Chennai 600125. WiFi, kitchen, parking from ₹2,000/night.',
        blurb:
            'Friendlystay Elite is a deluxe homestay in Madha Nagar Extension, Mugalivakkam, near Karpaga Vinayagar Temple. Rooms enjoy balcony views and a shared dining hall with outdoor kitchen, priced ₹2,000–₹4,000 per night. It is a favourite among professionals looking for a quiet, comfortable homestay in Mugalivakkam, with quick access to the Porur–Mugalivakkam road and west Chennai tech corridors.',
        streetAddress: 'Plot No 20, 10th Cross, 1st St, near Karpaga Vinayagar Temple, Madha Nagar Extension 1, Mugalivakkam',
        postalCode: '600125',
        latitude: 13.01822311385737,
        longitude: 80.14583177358986,
        defaultAmenities: [
            'Free Wi-Fi', 'Air Conditioning', 'Dining Hall', 'Balcony View', 'Outdoor Kitchen', 'Parking', 'CCTV Security', 'Washing Machine'
        ],
    },
    3: {
        dbId: 3,
        slug: 'porur-homestay',
        area: 'Porur',
        title: 'Porur Homestay Chennai | Furnished Rooms from ₹2,000',
        description:
            'Book Friendlystay Prime Porur - furnished AC rooms with modular kitchen & lift near Pon Vidyashram School, Sai Nagar, Chennai 600116. WiFi, parking from ₹2,000/night.',
        blurb:
            'Friendlystay Prime sits in Sai Nagar, Porur, near Pon Vidyashram School, and features a modular kitchen with lift access on every floor. Priced ₹2,000–₹4,000 per night, it is a comfortable base for families and professionals staying near the Porur belt, offering AC rooms, free Wi-Fi, parking and CCTV for a secure and peaceful stay.',
        streetAddress: '48, near Pon Vidyashram School, Sai Nagar, Porur',
        postalCode: '600116',
        latitude: 13.036383813457643,
        longitude: 80.16534297359027,
        defaultAmenities: [
            'Free Wi-Fi', 'Air Conditioning', 'Modular Kitchen', 'Lift / Elevator', 'Parking', 'CCTV Security', 'Power Backup', 'Washing Machine'
        ],
    },
};

export const slugFromDbId = (dbId: number): string | undefined => PROPERTY_PAGES[dbId]?.slug;

export const pageFromSlug = (slug: string): PropertyPageData | undefined =>
    Object.values(PROPERTY_PAGES).find(p => p.slug === slug);