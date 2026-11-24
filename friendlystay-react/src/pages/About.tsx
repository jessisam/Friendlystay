import usePageMeta from '../hooks/usePageMeta';
import aboutImage from '../assets/home1.jpg';

const values = [
    {
        title: 'Transparent Pricing',
        text: 'Rooms start at ₹1,500 per night with no hidden charges. A ₹1,000 advance locks the booking and is adjusted against your final bill.',
    },
    {
        title: 'Clean & Comfortable',
        text: 'Every room has AC, fast Wi-Fi, a TV and geyser hot water. Housekeeping cleans every alternate day and fresh linens are provided.',
    },
    {
        title: 'Pet Friendly',
        text: 'Pets are welcome at all three properties for a one-time ₹500 charge per stay — just let us know when you book.',
    },
    {
        title: 'Couple Friendly',
        text: 'Unmarried couples are welcome with valid ID. Rooms are private and CCTV runs only in common areas for everyone\u2019s safety.',
    },
    {
        title: 'Safety & Power Backup',
        text: 'CCTV security, registered guest check-in and full power backup keep you comfortable through Chennai\u2019s occasional outages.',
    },
    {
        title: 'Long-Stay Friendly',
        text: 'Weekly and monthly stays at negotiated rates, with kitchens available so longer stays feel like home.',
    },
];

const properties = [
    {
        name: 'Friendlystay Kolapakkam',
        address: 'Thamizh Nagar 3rd St, Gerugambakkam, Chennai 600128',
        price: '₹1,500 – ₹3,000 / night',
        highlight: 'Kitchens, washing machine, power backup, parking',
    },
    {
        name: 'Friendlystay Elite',
        address: 'Madha Nagar Extension 1, Mugalivakkam, Chennai 600125',
        price: '₹2,000 – ₹4,000 / night',
        highlight: 'Balcony views, dining hall, outdoor kitchen',
    },
    {
        name: 'Friendlystay Prime',
        address: 'Sai Nagar, Porur, Chennai 600116',
        price: '₹2,000 – ₹4,000 / night',
        highlight: 'Modular kitchen, lift access, near Pon Vidyashram School',
    },
];

const About = () => {
    usePageMeta(
        'About Us | Friendlystay Homestay Chennai - Family-Run Stays in West Chennai',
        'Learn about Friendlystay Homestay - a family-run homestay with furnished rooms and 2BHK flats in Kolapakkam, Mugalivakkam & Porur, Chennai. Clean, pet friendly, couple friendly stays from ₹1,500/night.',
        '/about'
    );

    const pageSchema = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'AboutPage',
                name: 'About Friendlystay Homestay Chennai',
                url: 'https://friendlystayhomestay.in/about',
                description:
                    'Family-run homestay offering furnished rooms and 2BHK flats in Kolapakkam, Mugalivakkam and Porur, west Chennai.',
                isPartOf: { '@id': 'https://friendlystayhomestay.in/#website' },
                about: { '@id': 'https://friendlystayhomestay.in/#organization' },
            },
            {
                '@type': 'BreadcrumbList',
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://friendlystayhomestay.in/' },
                    { '@type': 'ListItem', position: 2, name: 'About Us', item: 'https://friendlystayhomestay.in/about' },
                ],
            },
            {
                '@type': 'ItemList',
                itemListElement: [
                    {
                        '@type': 'ListItem',
                        position: 1,
                        name: 'Friendlystay Kolapakkam',
                        url: 'https://friendlystayhomestay.in/properties',
                    },
                    {
                        '@type': 'ListItem',
                        position: 2,
                        name: 'Friendlystay Elite',
                        url: 'https://friendlystayhomestay.in/properties',
                    },
                    {
                        '@type': 'ListItem',
                        position: 3,
                        name: 'Friendlystay Prime',
                        url: 'https://friendlystayhomestay.in/properties',
                    },
                ],
            },
        ],
    };

    return (
        <main>
            <script type="application/ld+json">{JSON.stringify(pageSchema)}</script>
            <section className="page-hero">
                <div className="container">
                    <div className="page-hero-breadcrumb">
                        <a href="/">Home</a>
                        <span className="separator">›</span>
                        <span className="text-gold">About Us</span>
                    </div>
                    <h1>About <span className="gradient-text">Friendlystay</span></h1>
                    <p>A family-run homestay in west Chennai — the comfort of home, with everything you need for a clean and easy stay.</p>
                </div>
            </section>

            <section className="section">
                <div className="container" style={{ maxWidth: '1000px' }}>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                        gap: '2rem',
                        alignItems: 'center',
                        marginBottom: '3rem',
                    }}>
                        <img
                            src={aboutImage}
                            alt="Friendlystay Homestay furnished room in west Chennai"
                            loading="lazy"
                            style={{
                                width: '100%',
                                borderRadius: '16px',
                                boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
                                border: '1px solid var(--clr-border-light)',
                            }}
                        />
                        <div>
                            <span className="section-label">Who we are</span>
                            <h2 className="section-title" style={{ textAlign: 'left' }}>Homestay comfort, hotel-grade <span className="gradient-text">convenience</span></h2>
                            <p style={{ color: 'var(--clr-text-muted)', lineHeight: 1.7, marginBottom: '1rem' }}>
                                Friendlystay Homestay operates three furnished properties across Kolapakkam, Mugalivakkam and Porur
                                in west Chennai — all within 1–2 km of each other. We started with a simple idea: guests should get
                                the privacy and warmth of a home without giving up the essentials of a hotel.
                            </p>
                            <p style={{ color: 'var(--clr-text-muted)', lineHeight: 1.7 }}>
                                Every stay includes air conditioning, free Wi-Fi, TV, geyser hot water, parking, CCTV and power
                                backup. Rooms range from Standard and Deluxe to Executive and full 2BHK flats with kitchens, from
                                ₹1,500 per night — ideal for families, couples, professionals and long-stay guests.
                            </p>
                        </div>
                    </div>

                    <div className="text-center" style={{ marginBottom: '2rem' }}>
                        <span className="section-label">What we stand for</span>
                        <h2 className="section-title">Why guests choose <span className="gradient-text">Friendlystay</span></h2>
                    </div>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: '1.25rem',
                        marginBottom: '3rem',
                    }}>
                        {values.map((v) => (
                            <div
                                key={v.title}
                                style={{
                                    background: 'var(--gradient-card)',
                                    border: '1px solid var(--clr-border)',
                                    borderRadius: '14px',
                                    padding: '1.5rem',
                                }}
                            >
                                <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.05rem', color: 'var(--clr-text-heading)' }}>{v.title}</h3>
                                <p style={{ margin: 0, color: 'var(--clr-text-muted)', fontSize: '0.95rem', lineHeight: 1.65 }}>{v.text}</p>
                            </div>
                        ))}
                    </div>

                    <div className="text-center" style={{ marginBottom: '2rem' }}>
                        <span className="section-label">Our properties</span>
                        <h2 className="section-title">Three stays in <span className="gradient-text">west Chennai</span></h2>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '3rem' }}>
                        {properties.map((p) => (
                            <div
                                key={p.name}
                                style={{
                                    background: 'var(--clr-bg-card)',
                                    border: '1px solid var(--clr-border-light)',
                                    borderRadius: '14px',
                                    padding: '1.5rem 1.75rem',
                                    boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
                                }}
                            >
                                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.75rem' }}>
                                    <div>
                                        <h3 style={{ margin: '0 0 0.25rem', fontSize: '1.1rem', color: 'var(--clr-text-heading)' }}>{p.name}</h3>
                                        <p style={{ margin: 0, color: 'var(--clr-text-muted)', fontSize: '0.92rem', lineHeight: 1.55 }}>
                                            {p.address}
                                        </p>
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        <span style={{ color: '#BA7517', fontWeight: 700, whiteSpace: 'nowrap' }}>{p.price}</span>
                                        <p style={{ margin: '0.25rem 0 0', color: 'var(--clr-text-muted)', fontSize: '0.85rem' }}>{p.highlight}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="text-center">
                        <span className="section-label">Plan your stay</span>
                        <h2 className="section-title">Experience it <span className="gradient-text">yourself</span></h2>
                        <p style={{ color: 'var(--clr-text-muted)', maxWidth: '620px', margin: '0 auto 1.5rem', lineHeight: 1.7 }}>
                            Browse the rooms, read what our guests say, or message us directly on WhatsApp. We reply within
                            minutes and will help you pick the right property for your trip.
                        </p>
                        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                            <a href="/properties" className="btn btn-primary">View Properties</a>
                            <a href="/contact" className="btn btn-outline">Contact & Book</a>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default About;