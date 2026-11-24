import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';

import { API_BASE_URL as API } from '../config/api';
import usePageMeta from '../hooks/usePageMeta';
import PropertyCarousel from '../components/PropertyCarousel';
import { PROPERTY_PAGES, pageFromSlug } from '../lib/properties';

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

interface StaticProperty {
    dbId: number;
    images: string[];
    types: string[];
    document?: string;
}

const staticData: StaticProperty[] = [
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

const PropertyDetail = () => {
    const { slug } = useParams<{ slug: string }>();
    const page = pageFromSlug(slug || '');
    const routePath = `/properties/${slug || ''}`;
    const canonicalPath = page ? routePath : '/properties';

    const [dbProperties, setDbProperties] = useState<DBProperty[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`${API}/properties`)
            .then(r => r.json())
            .then(data => { if (data.success) setDbProperties(data.properties); })
            .catch(err => console.error('Failed to fetch properties:', err))
            .finally(() => setLoading(false));
    }, []);

    usePageMeta(
        page?.title || 'Our Properties | Friendlystay Homestay Chennai',
        page?.description || 'Explore 3 furnished homestay properties in Chennai: Kolapakkam, Elite Mugalivakkam and Prime Porur.',
        canonicalPath
    );

    if (loading) {
        return (
            <main>
                <section className="page-hero">
                    <div className="container">
                        <p style={{ color: 'var(--clr-text-muted)', textAlign: 'center', padding: '2rem' }}>Loading property...</p>
                    </div>
                </section>
            </main>
        );
    }

    if (!page) {
        return (
            <main>
                <section className="page-hero">
                    <div className="container">
                        <div className="page-hero-breadcrumb">
                            <a href="/">Home</a>
                            <span className="separator">›</span>
                            <a href="/properties">Properties</a>
                        </div>
                        <h1>Property <span className="gradient-text">Not Found</span></h1>
                        <p>We could not find that property. Browse all our locations below.</p>
                        <div style={{ marginTop: '1.5rem' }}>
                            <a href="/properties" className="btn btn-primary">View All Properties</a>
                        </div>
                        <div style={{ marginTop: '1rem' }}>
                            <a href="/contact" className="btn btn-outline">Contact Us</a>
                        </div>
                    </div>
                </section>
            </main>
        );
    }

    const stat = staticData.find(s => s.dbId === page.dbId);
    const db = dbProperties.find(d => d.id === page.dbId);
    const name = page.dbId === 1 ? 'Friendlystay Homestay' : (db?.name || `Friendlystay ${page.area}`);
    const images = (db?.images && db.images.length > 0) ? db.images : (stat?.images || []);
    const amenities = (db?.amenities && db.amenities.length > 0) ? db.amenities : page.defaultAmenities;
    const priceMin = db?.price_min ?? 0;
    const priceMax = db?.price_max ?? 0;
    const whatsapp = db?.whatsapp_link || 'https://wa.me/919840920824';
    const priceLabel = priceMin ? `₹${priceMin.toLocaleString()} - ₹${priceMax.toLocaleString()}` : 'On request';
    const imageUrl = `https://friendlystayhomestay.in/${images[0] || 'og-image.jpg'}`;

    const others = Object.values(PROPERTY_PAGES).filter(p => p.dbId !== page.dbId);

    const lodgingSchema = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'BreadcrumbList',
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://friendlystayhomestay.in/' },
                    { '@type': 'ListItem', position: 2, name: 'Properties', item: 'https://friendlystayhomestay.in/properties' },
                    { '@type': 'ListItem', position: 3, name, item: `https://friendlystayhomestay.in${routePath}` },
                ],
            },
            {
                '@type': 'LodgingBusiness',
                name,
                url: `https://friendlystayhomestay.in${routePath}`,
                telephone: '+919840920824',
                priceRange: `${priceLabel} per night`,
                currenciesAccepted: 'INR',
                paymentAccepted: 'Cash, UPI, Online Payment',
                checkinTime: '12:00',
                checkoutTime: '10:00',
                petsAllowed: true,
                image: imageUrl,
                address: {
                    '@type': 'PostalAddress',
                    streetAddress: page.streetAddress,
                    addressLocality: 'Chennai',
                    addressRegion: 'Tamil Nadu',
                    postalCode: page.postalCode,
                    addressCountry: 'IN'
                },
                geo: { '@type': 'GeoCoordinates', latitude: page.latitude, longitude: page.longitude },
                amenityFeature: amenities.map(a => ({ '@type': 'LocationFeatureSpecification', name: a, value: true })),
            },
        ],
    };

    return (
        <main>
            <script type="application/ld+json">{JSON.stringify(lodgingSchema)}</script>
            <section className="page-hero">
                <div className="container">
                    <div className="page-hero-breadcrumb">
                        <a href="/">Home</a>
                        <span className="separator">›</span>
                        <a href="/properties">Properties</a>
                        <span className="separator">›</span>
                        <span className="text-gold">{name}</span>
                    </div>
                    <h1>{name} <span className="gradient-text">| {page.area}</span></h1>
                    <p>Furnished homestay stay in {page.area}, west Chennai — clean rooms, modern amenities and a home-like atmosphere.</p>
                </div>
            </section>

            <section className="section">
                <div className="container" style={{ maxWidth: '940px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem', marginBottom: '2.5rem' }}>
                        <PropertyCarousel images={images} name={name} />
                        <div>
                            <h2 style={{ margin: '0 0 0.75rem', fontSize: '1.35rem', color: 'var(--clr-text-heading)' }}>{name}</h2>
                            {stat?.types && stat.types.length > 0 && (
                                <div className="enquiry-card-types" style={{ marginBottom: '1rem' }}>
                                    {stat.types.map(t => <span key={t} className="enquiry-card-type">{t}</span>)}
                                </div>
                            )}
                            <div className="property-price" style={{ fontSize: '1.4rem', marginBottom: '1rem' }}>
                                {priceLabel} <span style={{ fontSize: '1rem', color: 'var(--clr-text-muted)' }}>/ night</span>
                            </div>
                            <p style={{ color: 'var(--clr-text-muted)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '1rem' }}>
                                📍 {db?.address || page.streetAddress}
                            </p>

                            <div className="enquiry-amenities-list" style={{ marginBottom: '1.25rem' }}>
                                {amenities.map(a => (
                                    <div key={a} className="enquiry-amenity">
                                        <CheckCircle2 size={15} className="check" style={{ color: 'var(--clr-primary)', marginRight: '5px' }} /> {a}
                                    </div>
                                ))}
                            </div>

                            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                                    WhatsApp Enquiry
                                </a>
                                <a href="/contact" className="btn btn-outline">Send Email</a>
                                {stat?.document && (
                                    <a href={stat.document} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                                        📄 Property Document
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>

                    <div style={{ maxWidth: '720px', margin: '0 auto 3rem' }}>
                        <h2 className="section-title" style={{ fontSize: '1.25rem' }}>About this <span className="gradient-text">homestay</span></h2>
                        <p style={{ color: 'var(--clr-text-muted)', lineHeight: 1.7, margin: '0 0 1rem' }}>{page.blurb}</p>
                        <p style={{ color: 'var(--clr-text-muted)', lineHeight: 1.7, margin: 0 }}>
                            Check-in is from 12:00 PM and check-out by 10:00 AM, with early/late options on request. Bookings
                            are confirmed with a ₹1,000 advance per room and free cancellation up to 48 hours before check-in.
                            For exact availability for your dates, message us on WhatsApp +91 98409 20824.
                        </p>
                    </div>

                    <div>
                        <h2 className="section-title text-center" style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Compare our other <span className="gradient-text">locations</span></h2>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
                            {others.map(o => (
                                <Link
                                    key={o.dbId}
                                    to={`/properties/${o.slug}`}
                                    className="btn btn-outline"
                                    style={{ margin: 0, whiteSpace: 'normal', textAlign: 'center' }}
                                >
                                    {`Friendlystay ${o.area}`}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default PropertyDetail;