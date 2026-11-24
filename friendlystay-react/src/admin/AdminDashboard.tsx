import { useState, useEffect, useRef } from 'react';

import { API_BASE_URL as API } from '../config/api';
import { useLogo, notifyLogoChanged } from '../hooks/useLogo';

interface Stats {
    totalEnquiries: number;
    weekEnquiries: number;
    pendingReviews: number;
    approvedReviews: number;
    totalReviews: number;
}

const LogoManager = ({ token }: { token: string }) => {
    const logoUrl = useLogo();
    const fileRef = useRef<HTMLInputElement>(null);
    const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);
    const [busy, setBusy] = useState(false);

    const handleUpload = async () => {
        const file = fileRef.current?.files?.[0];
        if (!file) {
            setStatus({ ok: false, text: 'Choose an image first (PNG/JPG/WEBP/SVG, max 2MB).' });
            return;
        }

        setBusy(true);
        setStatus(null);
        try {
            const form = new FormData();
            form.append('logo', file);

            const res = await fetch(`${API}/admin/settings/logo`, {
                method: 'POST',
                headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' },
                body: form,
            });
            const data = await res.json();

            if (res.ok && data.success) {
                notifyLogoChanged();
                setStatus({ ok: true, text: 'Logo updated live.' });
                if (fileRef.current) fileRef.current.value = '';
            } else {
                const first = data.errors ? Object.values(data.errors)[0] : null;
                setStatus({ ok: false, text: first || data.message || 'Upload failed.' });
            }
        } catch {
            setStatus({ ok: false, text: 'Server error. Please try again.' });
        } finally {
            setBusy(false);
        }
    };

    return (
        <div style={{
            background: 'white', borderRadius: '12px',
            padding: '1.5rem', boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
            marginTop: '1.5rem'
        }}>
            <h3 style={{ color: '#1e3a5f', marginBottom: '0.25rem' }}>Site Logo</h3>
            <p style={{ color: '#64748b', fontSize: '0.85rem', marginBottom: '1rem' }}>
                Shown in the website navbar and on the admin login page.
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                <img
                    src={logoUrl || '/Icon.png'}
                    alt="Current site logo"
                    style={{
                        width: '64px', height: '64px',
                        objectFit: 'contain',
                        borderRadius: '50%',
                        border: '2px solid #EF9F27',
                        background: '#FDF6E6',
                        padding: '4px'
                    }}
                />
                <input
                    ref={fileRef}
                    type="file"
                    accept="image/png,image/jpeg,image/webp,image/svg+xml"
                    style={{ fontSize: '0.9rem' }}
                />
                <button
                    onClick={handleUpload}
                    disabled={busy}
                    style={{
                        padding: '0.6rem 1.25rem',
                        background: busy ? '#94a3b8' : 'linear-gradient(135deg, #1e3a5f, #2563eb)',
                        color: 'white', border: 'none', borderRadius: '8px',
                        fontWeight: 600, cursor: busy ? 'not-allowed' : 'pointer'
                    }}
                >
                    {busy ? 'Uploading...' : 'Update Logo'}
                </button>
            </div>

            {status && (
                <p style={{ marginTop: '0.75rem', fontSize: '0.85rem', color: status.ok ? '#059669' : '#dc2626' }}>
                    {status.text}
                </p>
            )}
        </div>
    );
};

const AdminDashboard = ({ token }: { token: string }) => {
    const [stats, setStats] = useState<Stats | null>(null);

    useEffect(() => {
        fetch(`${API}/admin/dashboard`, {
            headers: { Authorization: `Bearer ${token}` }
        })
            .then(r => r.json())
            .then(data => { if (data.success) setStats(data.stats); });
    }, [token]);

    const cards = stats ? [
        { label: 'Enquiries This Week', value: stats.weekEnquiries, icon: '📩', color: '#2563eb' },
        { label: 'Total Enquiries', value: stats.totalEnquiries, icon: '📋', color: '#7c3aed' },
        { label: 'Pending Reviews', value: stats.pendingReviews, icon: '⏳', color: '#d97706' },
        { label: 'Approved Reviews', value: stats.approvedReviews, icon: '✅', color: '#059669' },
    ] : [];

    return (
        <div>
            <h2 style={{ marginBottom: '1.5rem', color: '#1e3a5f' }}>Dashboard Overview</h2>
            {!stats ? (
                <p>Loading stats...</p>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' }}>
                    {cards.map((card, i) => (
                        <div key={i} style={{
                            background: 'white', borderRadius: '12px',
                            padding: '1.5rem', boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                            borderLeft: `4px solid ${card.color}`
                        }}>
                            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{card.icon}</div>
                            <div style={{ fontSize: '2.5rem', fontWeight: '700', color: card.color }}>
                                {card.value}
                            </div>
                            <div style={{ color: '#64748b', fontSize: '0.9rem', marginTop: '0.25rem' }}>
                                {card.label}
                            </div>
                        </div>
                    ))}
                </div>
            )}
            <LogoManager token={token} />
        </div>
    );
};

export default AdminDashboard;
