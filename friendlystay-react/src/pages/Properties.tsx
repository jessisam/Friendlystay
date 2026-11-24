import { useState, useEffect } from 'react';
import { CheckCircle2 } from 'lucide-react';

import { API_BASE_URL as API } from '../config/api';
import usePageMeta from '../hooks/usePageMeta';
import PropertyCarousel from '../components/PropertyCarousel';
import { slugFromDbId } from '../lib/properties';

interface DBProperty {
    id: number;
    name: string;
    address: string;
    price_min: number;
    price_max: number;
    amenities: string[];
    whatsapp_link: string;
    document_url?: string;
    images?: string[];
}

interface PropertyStatic {
    dbId: number;
    images: string[];
    types: string[];
    document: string;
}

// Static data that won't change (images + room types)
const staticData: PropertyStatic[] = [
    {
        dbId: 1,
        images: [
            'assets/kolapakkam/K_room1.JPG',
            'assets/kolapakkam/K_room2.JPG',
            'assets/kolapakkam/K_room3.JPG',
            'assets/kolapakkam/K_room4.JPG',
            'assets/kolapakkam/K_kitchen.JPG'
        ],
        types: ['Studio Room', 'Budget Room'],
        document: '/documents/Brochure - Friendlystay Kolapakkam.pdf'
    },
    {
        dbId: 2,
        images: [
            'assets/Elite/E_hall1.JPG',
            'assets/Elite/E_hall2.JPG',
            'assets/Elite/E_dinning.JPG',
            'assets/Elite/E_room1.JPG',
            'assets/Elite/E_room2.JPG',
            'assets/Elite/E_room3.JPG',
            'assets/Elite/E_room4.JPG',
            'assets/Elite/E_outkitch.JPG',
            'assets/Elite/E_balcony.JPG'
        ],
        types: ['Studio', 'Deluxe'],
        document: '/documents/Brochure - Friendlystay-Elite.pdf'
    },
    {
        dbId: 3,
        images: [
            'assets/prime/P_ext.JPG',
            'assets/prime/P_hall.JPG',
            'assets/prime/P_kitchen.JPG',
            'assets/prime/P_bedroom.JPG',
            'assets/prime/P_bedroom1.JPG',
            'assets/prime/P_lift.JPG'
        ],
        types: ['2 Bedroom Flat'],
        document: '/documents/Brochure - Friendlystay Prime.pdf'
    }
];

const Properties = () => {
    usePageMeta(
        'Our Properties | Friendlystay Homestay Chennai - Kolapakkam, Mugalivakkam & Porur',
        'Explore 3 furnished homestay properties in Chennai: Kolapakkam (₹1,500-₹3,000), Elite Mugalivakkam (₹2,000-₹4,000) and Prime Porur (₹2,000-₹4,000). AC, WiFi, kitchen, parking.',
        '/properties'
    );
    const [dbProperties, setDbProperties] = useState<DBProperty[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedLocation, setSelectedLocation] = useState('All');

    useEffect(() => {
        fetch(`${API}/properties`)
            .then(r => r.json())
            .then(data => { if (data.success) setDbProperties(data.properties); })
            .catch(err => console.error('Failed to fetch properties:', err))
            .finally(() => setLoading(false));
    }, []);

    // Merge DB data with static data
    const mergedProperties = staticData.map(s => {
        const db = dbProperties.find(d => d.id === s.dbId);
        return { ...s, db };
    });

    const filteredProperties = mergedProperties.filter(p => {
        if (selectedLocation === 'All') return true;
        const name = (p.dbId === 1 ? 'Friendlystay Homestay' : (p.db?.name || '')).toLowerCase();
        const addr = (p.db?.address || '').toLowerCase();
        const loc = selectedLocation.toLowerCase();
        if (loc === 'kolapakkam') {
            return p.dbId === 1 || addr.includes('kolapakkam') || name.includes('kolapakkam');
        }
        return addr.includes(loc) || name.includes(loc);
    });

    return (
        <main>
            <section className="page-hero">
                <div className="container">
                    <div className="page-hero-breadcrumb">
                        <a href="/">Home</a>
                        <span className="separator">›</span>
                        <span className="text-gold">Properties</span>
                    </div>
                    <h1>Our <span className="gradient-text">Properties</span></h1>
                    <p>Explore our rooms and flats across Chennai. Each property is carefully maintained with modern amenities for your comfort.</p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="location-filter-tabs" style={{ display: 'flex', justifyContent: 'center', gap: '0.8rem', marginBottom: '2.5rem', flexWrap: 'wrap' }}>
                        {['All', 'Mugalivakkam', 'Kolapakkam', 'Porur'].map(loc => (
                            <button
                                key={loc}
                                className={`btn btn-sm ${selectedLocation === loc ? 'btn-primary' : 'btn-outline'}`}
                                onClick={() => setSelectedLocation(loc)}
                                style={{ borderRadius: 'var(--radius-xl)', padding: '0.5rem 1.2rem', fontWeight: 600 }}
                            >
                                {loc === 'All' ? '🏢 All Locations' : `📍 ${loc}`}
                            </button>
                        ))}
                    </div>

                    {loading ? (
                        <p style={{ textAlign: 'center', color: 'var(--clr-text-muted)', padding: '2rem' }}>Loading properties...</p>
                    ) : (
                        <div className="enquiry-grid">
                            {filteredProperties.map(property => {
                                const propertyName = property.dbId === 1
                                    ? 'Friendlystay Homestay'
                                    : (property.db?.name?.replace(/ – /g, ' - ') || '');

                                return (
                                <div key={property.dbId} className="enquiry-card">
                                    <PropertyCarousel images={(property.db?.images && property.db.images.length > 0) ? property.db.images : property.images} name={propertyName} />
                                    <div className="enquiry-card-body">
                                        <h3>{propertyName}</h3>
                                        {property.types && property.types.length > 0 && (
                                            <div className="enquiry-card-types">
                                                {property.types.map(t => <span key={t} className="enquiry-card-type">{t}</span>)}
                                            </div>
                                        )}
                                        <div className="enquiry-amenities-list">
                                            {(property.db?.amenities || []).map(a => (
                                                <div key={a} className="enquiry-amenity">
                                                    <CheckCircle2 size={14} className="check" style={{ color: 'var(--clr-primary)', marginRight: '5px' }} /> {a}
                                                </div>
                                            ))}
                                        </div>
                                        <div className="enquiry-address">📍 {property.db?.address || ''}</div>
                                        <div className="property-card-footer" style={{ borderTop: 'none', paddingTop: 0, marginTop: 'auto' }}>
                                            <div className="property-price">
                                                ₹{property.db?.price_min?.toLocaleString()} - ₹{property.db?.price_max?.toLocaleString()} <span>/ night</span>
                                            </div>
                                        </div>
                                        <div className="enquiry-card-actions" style={{ marginTop: '1rem' }}>
                                            <a href={property.db?.whatsapp_link || '#'} target="_blank" className="btn btn-whatsapp btn-sm">
                                                WhatsApp Enquiry
                                            </a>
                                            <a href={slugFromDbId(property.dbId) ? `/properties/${slugFromDbId(property.dbId)}` : '/contact'} className="btn btn-outline btn-sm">
                                                View Details
                                            </a>
                                            <a href="/contact" className="btn btn-outline btn-sm">
                                                Send Email
                                            </a>
                                         </div>
                                    </div>
                                </div>
                            );
                            })}
                        </div>
                    )}
                </div>
            </section>
        </main>
    );
};

export default Properties;