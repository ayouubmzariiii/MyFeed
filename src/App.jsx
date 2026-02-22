import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, useParams, useNavigate } from 'react-router-dom';
import { CreditCard, Activity, Users, Settings, LogOut, Search, Bell, Smartphone, Zap, CheckCircle2, Navigation, ArrowRight, Instagram, Linkedin, Twitter, Globe, Camera, Layers, ShieldCheck, ExternalLink } from 'lucide-react';
import './index.css';

// --- MOCK GLOBAL STATE ---
const THEMES = {
    classic: { id: 'classic', name: 'Classic Light', bg: 'linear-gradient(135deg, #e0e7ff, #f3e8ff)', cardBg: 'rgba(255,255,255,0.85)', textPrimary: '#0f172a', textSecondary: '#475569', accent: '#000000', accentText: '#ffffff', iconBg: '#ffffff', glow: 'linear-gradient(135deg, #4f46e5, #8b5cf6)' },
    monochrome: { id: 'monochrome', name: 'Monochrome', bg: '#1e293b', cardBg: '#0f172a', textPrimary: '#f8fafc', textSecondary: '#cbd5e1', accent: '#f8fafc', accentText: '#0f172a', iconBg: '#334155', glow: 'linear-gradient(135deg, #64748b, #cbd5e1)' },
    midnight: { id: 'midnight', name: 'Cyber Midnight', bg: 'linear-gradient(135deg, #020617, #172554)', cardBg: 'rgba(15, 23, 42, 0.7)', textPrimary: '#f8fafc', textSecondary: '#94a3b8', accent: '#3b82f6', accentText: '#ffffff', iconBg: 'rgba(255,255,255,0.1)', glow: 'linear-gradient(135deg, #3b82f6, #0ea5e9)' },
    sunset: { id: 'sunset', name: 'Sunset Glow', bg: 'linear-gradient(135deg, #fecdd3, #fde047)', cardBg: 'rgba(255,255,255,0.7)', textPrimary: '#431407', textSecondary: '#7f1d1d', accent: '#e11d48', accentText: '#ffffff', iconBg: 'rgba(255,255,255,0.5)', glow: 'linear-gradient(135deg, #f43f5e, #fbbf24)' },
    botanical: { id: 'botanical', name: 'Botanical Green', bg: 'linear-gradient(135deg, #dcfce7, #ccfbf1)', cardBg: 'rgba(255,255,255,0.85)', textPrimary: '#064e3b', textSecondary: '#047857', accent: '#059669', accentText: '#ffffff', iconBg: 'rgba(16, 185, 129, 0.1)', glow: 'linear-gradient(135deg, #10b981, #14b8a6)' }
};

const INITIAL_PROFILES = {
    'alice': { name: 'Alice Johnson', title: 'VP of Marketing @ ACME', phone: '+1234567890', email: 'alice@acme.com', bio: 'Helping brands grow.', linkedin: 'https://linkedin.com', twitter: 'https://twitter.com', instagram: '', website: '', theme: 'sunset' },
    'demo': { name: 'Arthur Pendleton', title: 'Creative Director', phone: '+44 7911 123456', email: 'arthur@myfeed.local', bio: 'Designing the future of digital interactions. Based in London, working globally.', linkedin: 'https://linkedin.com/in/arthur', twitter: '', instagram: 'https://instagram.com/art', website: 'https://arthur.design', theme: 'midnight' }
};

const PRODUCTS = [
    { id: 'matte-black', name: 'Matte Black Edition', price: 49, description: 'Our signature heavy-weight PVC card with a stunning matte black finish and subtle spot-UV logo. Perfect for making a bold, minimalist statement.', features: ['Premium PVC Construction', 'Spot-UV Detailing', 'NTAG216 Chip'], color1: '#1e293b', color2: '#000000', icon: 'Zap', images: ['/images/matte-black-1.png', '/images/matte-black-2.png'] },
    { id: 'bamboo-wood', name: 'Sustainable Bamboo', price: 59, description: 'Crafted from 100% sustainable bamboo. Each card features a unique natural wood grain. For the eco-conscious professional who values raw aesthetics.', features: ['100% Genuine Bamboo', 'Laser Engraved', 'Eco-Friendly Profile'], color1: '#d4a373', color2: '#faedcd', icon: 'Layers', images: ['/images/bamboo-1.png', '/images/bamboo-1.png'] },
    { id: 'brushed-titanium', name: 'Titanium Executive', price: 129, description: 'The ultimate status symbol. A heavy, cold, laser-etched brushed solid titanium metal card. Designed to drop on the table with a satisfying thud.', features: ['Solid Brushed Titanium', '22g Heavyweiht Feel', 'Laser Etched Precision'], color1: '#94a3b8', color2: '#e2e8f0', icon: 'ShieldCheck', images: ['/images/titanium-1.png', '/images/titanium-1.png'] },
    { id: 'custom-print', name: 'Custom Printed PVC', price: 69, description: 'Your brand, front and center. Upload your company logo and custom artwork. We print edge-to-edge in vibrant full color with a premium gloss finish.', features: ['Full Custom CMYK Box', 'Glossy Premium Finish', 'Volume Discounts Available'], color1: '#8b5cf6', color2: '#d8b4fe', icon: 'Camera', images: ['/images/custom-1.png', '/images/custom-1.png'] }
];

// --- MOCK COMPONENTS ---

const LoginPage = ({ setUserRole }) => {
    const navigate = useNavigate();

    const handleClientLogin = (e) => {
        e.preventDefault();
        setUserRole('client');
        navigate('/dashboard');
    };

    const handleAdminLogin = (e) => {
        e.preventDefault();
        setUserRole('admin');
        navigate('/admin');
    };

    return (
        <>
            <div className="mesh-bg"></div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', position: 'relative', zIndex: 1, padding: '2rem' }}>
                <div className="glass-panel" style={{ padding: '3rem', width: '100%', maxWidth: '440px', display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
                    <div style={{ textAlign: 'center' }}>
                        <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: 'var(--accent-primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', boxShadow: 'var(--shadow-md)' }}><Smartphone size={28} /></div>
                        <h1 className="font-display" style={{ fontSize: '2.25rem', marginBottom: '0.5rem' }}>Welcome Back</h1>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Select your account type to sign in.</p>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <button onClick={handleClientLogin} className="btn btn-outline" style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', fontSize: '1.1rem', background: 'rgba(255,255,255,0.7)', borderColor: 'rgba(0,0,0,0.1)' }}>
                            <Users size={20} /> Login as Client
                        </button>
                        <button onClick={handleAdminLogin} className="btn btn-outline" style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', fontSize: '1.1rem', background: 'rgba(255,255,255,0.7)', borderColor: 'rgba(0,0,0,0.1)' }}>
                            <ShieldCheck size={20} /> Login as Admin
                        </button>
                    </div>

                    <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                        <Link to="/" style={{ color: 'var(--text-tertiary)', textDecoration: 'none', fontSize: '0.875rem', fontWeight: 500, display: 'inline-flex', alignItems: 'center', gap: '0.5rem', transition: 'color 0.2s' }} onMouseOver={(e) => e.target.style.color = 'var(--accent-primary)'} onMouseOut={(e) => e.target.style.color = 'var(--text-tertiary)'}>
                            <ArrowRight size={14} style={{ transform: 'rotate(180deg)' }} /> Back to Home
                        </Link>
                    </div>
                </div>
            </div>
        </>
    );
};
const MarketingLanding = ({ userRole, cartCount }) => {
    return (
        <>
            <div className="mesh-bg"></div>
            <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative', zIndex: 1, scrollBehavior: 'smooth' }}>

                {/* Navigation */}
                <header style={{ padding: '1.5rem 4rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 800, fontSize: '1.5rem', fontFamily: 'var(--font-display)', letterSpacing: '-0.5px' }}>
                        <Link to="/" style={{ color: 'inherit', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'var(--accent-primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Smartphone size={20} /></div>
                            MyFeed-Pro.
                        </Link>
                    </div>
                    <nav className="glass-panel" style={{ display: 'flex', gap: '2rem', alignItems: 'center', padding: '0.75rem 2rem', borderRadius: '99px', border: '1px solid rgba(255,255,255,0.5)', background: 'rgba(255,255,255,0.2)' }}>
                        <a href="#features" style={{ color: 'var(--text-primary)', textDecoration: 'none', fontWeight: 500 }}>Features</a>
                        <a href="#how" style={{ color: 'var(--text-primary)', textDecoration: 'none', fontWeight: 500 }}>How it works</a>
                        <a href="#products" style={{ color: 'var(--text-primary)', textDecoration: 'none', fontWeight: 500 }}>Shop Cards</a>
                    </nav>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <Link to="/cart" className="btn btn-outline" style={{ padding: '0.75rem', borderRadius: '50%', background: 'rgba(255,255,255,0.8)', position: 'relative' }}>
                            <CreditCard size={20} />
                            {cartCount > 0 && <span style={{ position: 'absolute', top: '-5px', right: '-5px', background: 'var(--danger)', color: 'white', width: '20px', height: '20px', borderRadius: '50%', fontSize: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>{cartCount}</span>}
                        </Link>
                        {userRole === 'admin' ? (
                            <Link to="/admin" className="btn btn-outline" style={{ padding: '0.75rem 2rem', background: 'rgba(255,255,255,0.8)' }}>Admin Panel</Link>
                        ) : userRole === 'client' ? (
                            <Link to="/dashboard" className="btn btn-outline" style={{ padding: '0.75rem 2rem', background: 'rgba(255,255,255,0.8)' }}>Dashboard</Link>
                        ) : (
                            <Link to="/login" className="btn btn-primary" style={{ padding: '0.75rem 2rem' }}>Login</Link>
                        )}
                    </div>
                </header>

                <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>

                    {/* SECTION 1: 100vh Split Hero */}
                    <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '6rem 4rem 2rem' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', alignItems: 'center', gap: '4rem', maxWidth: '1200px', width: '100%' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                <div className="animate-in" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,255,255,0.6)', padding: '0.5rem 1rem', borderRadius: '99px', border: '1px solid rgba(0,0,0,0.05)', marginBottom: '2rem', backdropFilter: 'blur(10px)', width: 'fit-content' }}>
                                    <span style={{ display: 'inline-block', width: '8px', height: '8px', background: 'var(--success)', borderRadius: '50%' }}></span>
                                    <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>The Ultimate Networking Tool</span>
                                </div>
                                <h1 className="font-display animate-in delay-1" style={{ fontSize: 'clamp(3.5rem, 5vw, 5.5rem)', fontWeight: 800, lineHeight: 1.05, marginBottom: '1.5rem', color: 'var(--text-primary)', letterSpacing: '-0.03em' }}>
                                    One tap to share <br /> <span className="text-gradient">everything.</span>
                                </h1>
                                <p className="animate-in delay-2" style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '3rem', lineHeight: 1.6, maxWidth: '500px' }}>
                                    MyFeed-Pro is the stunning digital business card that instantly transfers your contact details, socials, and portfolio directly to any smartphone.
                                </p>
                                <div className="animate-in delay-3" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                    <a href="#products" className="btn btn-primary" style={{ padding: '1.25rem 2.5rem', fontSize: '1.1rem' }}>Shop Collection</a>
                                    <Link to="/p/demo" className="btn btn-outline" style={{ padding: '1.25rem 2.5rem', fontSize: '1.1rem', background: 'rgba(255,255,255,0.4)', borderColor: 'rgba(0,0,0,0.1)' }}>View Demo Profile</Link>
                                </div>
                            </div>

                            <div className="perspective-container animate-in delay-3" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
                                <div className="card-3d" style={{ background: 'linear-gradient(135deg, #1e293b, #000000)' }}>
                                    <div style={{ position: 'absolute', top: '2rem', right: '2rem' }}><Zap size={24} color="rgba(255,255,255,0.5)" /></div>
                                    <h2 style={{ fontSize: '1.75rem', textAlign: 'center', width: '100%', padding: '0 1rem', letterSpacing: '2px', opacity: 0.9 }}>MyFeed-Pro</h2>
                                    <div style={{ position: 'absolute', bottom: '2rem', left: '2rem', color: 'rgba(255,255,255,0.5)', fontSize: '0.875rem', fontFamily: 'monospace' }}>Matte Black Edition</div>
                                </div>
                            </div>
                        </div>
                    </section>
                    {/* SECTION 2: Features Grid */}
                    <section id="features" style={{ padding: '8rem 4rem', background: 'rgba(255,255,255,0.4)', backdropFilter: 'blur(20px)', borderTop: '1px solid rgba(255,255,255,0.5)', borderBottom: '1px solid rgba(255,255,255,0.5)' }}>
                        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
                            <h2 className="font-display" style={{ fontSize: '3rem', marginBottom: '1rem' }}>Designed for professionals</h2>
                            <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>Everything you need to leave a lasting impression.</p>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
                            <div className="glass-panel" style={{ padding: '3rem 2rem', textAlign: 'center' }}>
                                <div style={{ width: '64px', height: '64px', borderRadius: '16px', background: 'var(--bg-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', boxShadow: 'var(--shadow-sm)' }}>
                                    <Zap size={28} color="var(--accent-primary)" />
                                </div>
                                <h3 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>Instant Transfer</h3>
                                <p style={{ color: 'var(--text-secondary)' }}>No app required. The built-in NFC chip talks seamlessly to iPhones and modern Androids.</p>
                            </div>
                            <div className="glass-panel" style={{ padding: '3rem 2rem', textAlign: 'center' }}>
                                <div style={{ width: '64px', height: '64px', borderRadius: '16px', background: 'var(--bg-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', boxShadow: 'var(--shadow-sm)' }}>
                                    <Layers size={28} color="var(--accent-secondary)" />
                                </div>
                                <h3 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>Dynamic Profiling</h3>
                                <p style={{ color: 'var(--text-secondary)' }}>Update your job title, socials, or headshot instantly via the MyFeed dashboard.</p>
                            </div>
                            <div className="glass-panel" style={{ padding: '3rem 2rem', textAlign: 'center' }}>
                                <div style={{ width: '64px', height: '64px', borderRadius: '16px', background: 'var(--bg-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', boxShadow: 'var(--shadow-sm)' }}>
                                    <ShieldCheck size={28} color="var(--success)" />
                                </div>
                                <h3 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>Enterprise Ready</h3>
                                <p style={{ color: 'var(--text-secondary)' }}>Manage hundreds of employees from a central admin dashboard with rich analytics.</p>
                            </div>
                        </div>
                    </section>

                    {/* SECTION 3: How it Works */}
                    <section id="how" style={{ padding: '8rem 4rem', maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <h2 className="font-display" style={{ fontSize: '3rem', marginBottom: '4rem', textAlign: 'center' }}>It's breathtakingly simple.</h2>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '4rem', width: '100%', position: 'relative' }}>
                            <div style={{ position: 'absolute', top: '24px', left: '10%', right: '10%', height: '2px', background: 'linear-gradient(90deg, transparent, rgba(0,0,0,0.1), transparent)', zIndex: 0 }}></div>
                            <div style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
                                <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--accent-primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 700, margin: '0 auto 1.5rem', boxShadow: 'var(--shadow-md)' }}>1</div>
                                <h3 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>Order your card</h3>
                                <p style={{ color: 'var(--text-secondary)' }}>Choose a premium finish and place your order. We ship globally.</p>
                            </div>
                            <div style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
                                <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--accent-secondary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 700, margin: '0 auto 1.5rem', boxShadow: 'var(--shadow-md)' }}>2</div>
                                <h3 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>Create your profile</h3>
                                <p style={{ color: 'var(--text-secondary)' }}>Build your digital identity in our easy-to-use SaaS dashboard.</p>
                            </div>
                            <div style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
                                <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--success)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 700, margin: '0 auto 1.5rem', boxShadow: 'var(--shadow-md)' }}>3</div>
                                <h3 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>Tap and Share</h3>
                                <p style={{ color: 'var(--text-secondary)' }}>Tap your physical card on any smartphone to transfer your details.</p>
                            </div>
                        </div>
                    </section>

                    {/* SECTION 4: Reviews / Testimonials */}
                    <section style={{ padding: '8rem 4rem', background: 'var(--bg-secondary)' }}>
                        <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
                            <h2 className="font-display" style={{ fontSize: '3rem', marginBottom: '1rem' }}>Loved by professionals.</h2>
                            <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '4rem' }}>See what our users are saying about MyFeed-Pro.</p>

                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', textAlign: 'left' }}>
                                <div className="glass-panel" style={{ padding: '2rem' }}>
                                    <div style={{ display: 'flex', gap: '0.25rem', color: 'var(--warning)', marginBottom: '1rem' }}>
                                        {[...Array(5)].map((_, i) => <svg key={i} width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>)}
                                    </div>
                                    <p style={{ color: 'var(--text-primary)', fontSize: '1.1rem', marginBottom: '1.5rem', fontStyle: 'italic' }}>"MyFeed-Pro completely changed how I network at conferences. Everyone is always wowed when I tap my card on their phone."</p>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                        <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--accent-secondary), var(--accent-tertiary))' }}></div>
                                        <div>
                                            <h4 style={{ margin: 0 }}>Sarah Jenkins</h4>
                                            <p style={{ margin: 0, color: 'var(--text-tertiary)', fontSize: '0.875rem' }}>CEO at TechFlow</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="glass-panel" style={{ padding: '2rem' }}>
                                    <div style={{ display: 'flex', gap: '0.25rem', color: 'var(--warning)', marginBottom: '1rem' }}>
                                        {[...Array(5)].map((_, i) => <svg key={i} width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>)}
                                    </div>
                                    <p style={{ color: 'var(--text-primary)', fontSize: '1.1rem', marginBottom: '1.5rem', fontStyle: 'italic' }}>"The dynamic profile feature is a lifesaver. When I changed companies, I just updated my dashboard instead of printing 500 new cards."</p>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                        <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--success), var(--accent-primary))' }}></div>
                                        <div>
                                            <h4 style={{ margin: 0 }}>David Miller</h4>
                                            <p style={{ margin: 0, color: 'var(--text-tertiary)', fontSize: '0.875rem' }}>Sales Director</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="glass-panel" style={{ padding: '2rem' }}>
                                    <div style={{ display: 'flex', gap: '0.25rem', color: 'var(--warning)', marginBottom: '1rem' }}>
                                        {[...Array(5)].map((_, i) => <svg key={i} width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>)}
                                    </div>
                                    <p style={{ color: 'var(--text-primary)', fontSize: '1.1rem', marginBottom: '1.5rem', fontStyle: 'italic' }}>"As a freelancer, having my portfolio linked right on the card makes getting clients so much easier. Stunning design too!"</p>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                        <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--warning), var(--danger))' }}></div>
                                        <div>
                                            <h4 style={{ margin: 0 }}>Elena Rodriguez</h4>
                                            <p style={{ margin: 0, color: 'var(--text-tertiary)', fontSize: '0.875rem' }}>UX Designer</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* SECTION 5: Products Storefront */}
                    <section id="products" style={{ padding: '8rem 4rem', background: 'var(--text-primary)', color: 'white' }}>
                        <div style={{ maxWidth: '1400px', margin: '0 auto', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                            <h2 className="font-display" style={{ fontSize: '3rem', marginBottom: '1rem' }}>Elevate your networking.</h2>
                            <p style={{ fontSize: '1.25rem', color: 'var(--text-tertiary)', marginBottom: '4rem', maxWidth: '600px' }}>Join over 100,000 professionals who form better connections. Choose your ultimate networking tool.</p>

                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2rem', width: '100%', textAlign: 'left' }}>
                                {PRODUCTS.map(product => (
                                    <Link to={`/product/${product.id}`} key={product.id} className="glass-panel" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '1.5rem', display: 'flex', flexDirection: 'column', textDecoration: 'none', color: 'inherit', transition: 'transform 0.3s, background 0.3s' }} onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-10px)'; e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; }} onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; }}>
                                        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: `linear-gradient(90deg, ${product.color1}, ${product.color2})` }}></div>
                                        <div style={{ height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', borderRadius: '12px', overflow: 'hidden' }}>
                                            <img src={product.images[0]} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s', transform: 'scale(1.02)' }} onMouseOver={e => e.currentTarget.style.transform = 'scale(1.08)'} onMouseOut={e => e.currentTarget.style.transform = 'scale(1.02)'} />
                                        </div>
                                        <h3 className="font-display" style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>{product.name}</h3>
                                        <div style={{ fontSize: '1.25rem', fontWeight: 700, fontFamily: 'var(--font-display)', marginBottom: '0.5rem' }}>${product.price}</div>
                                        <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.875rem', marginBottom: '1.5rem', flex: 1 }}>{product.description.substring(0, 70)}...</p>
                                        <div className="btn" style={{ background: 'white', color: 'black', width: '100%', fontSize: '0.875rem', padding: '0.75rem' }}>View Details</div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* FOOTER */}
                    <footer style={{ background: '#000000', color: 'rgba(255,255,255,0.6)', padding: '4rem 4rem 2rem' }}>
                        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '4rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '4rem', marginBottom: '2rem' }}>
                            <div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 800, fontSize: '1.5rem', fontFamily: 'var(--font-display)', color: 'white', marginBottom: '1rem' }}>
                                    <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Smartphone size={20} /></div>
                                    MyFeed-Pro.
                                </div>
                                <p style={{ maxWidth: '300px', fontSize: '0.875rem', lineHeight: 1.6 }}>The world's most elegant solution for sharing your digital identity in person.</p>
                            </div>
                            <div style={{ display: 'flex', gap: '4rem' }}>
                                <div>
                                    <h4 style={{ color: 'white', marginBottom: '1.5rem', fontSize: '0.875rem', letterSpacing: '1px', textTransform: 'uppercase' }}>Product</h4>
                                    <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.875rem' }}>
                                        <li><a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>NFC Cards</a></li>
                                        <li><a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Dashboard App</a></li>
                                        <li><a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Pricing</a></li>
                                    </ul>
                                </div>
                                <div>
                                    <h4 style={{ color: 'white', marginBottom: '1.5rem', fontSize: '0.875rem', letterSpacing: '1px', textTransform: 'uppercase' }}>Company</h4>
                                    <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.875rem' }}>
                                        <li><a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>About</a></li>
                                        <li><a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Contact</a></li>
                                        <li><a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Privacy Policy</a></li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                            <p>&copy; {new Date().getFullYear()} MyFeed-Pro. All rights reserved.</p>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <a href="#" style={{ color: 'inherit' }}><Twitter size={18} /></a>
                                <a href="#" style={{ color: 'inherit' }}><Instagram size={18} /></a>
                                <a href="#" style={{ color: 'inherit' }}><Linkedin size={18} /></a>
                            </div>
                        </div>
                    </footer>
                </main>
            </div>
        </>
    );
};

const ClientDashboard = ({ profiles, updateProfile, setUserRole }) => {
    const [form, setForm] = useState(profiles['demo']);
    const [activeTab, setActiveTab] = useState('manage'); // 'manage', 'preview', 'analytics'
    const navigate = useNavigate();

    const handleSave = (e) => {
        e.preventDefault();
        updateProfile('demo', form);
        alert('Profile updated successfully! Try scanning your card now.');
    };

    const handleLogout = () => {
        setUserRole(null);
        navigate('/');
    };

    return (
        <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-secondary)' }}>
            {/* Sidebar */}
            <aside style={{ position: 'fixed', top: 0, left: 0, bottom: 0, width: '280px', background: 'var(--bg-glass)', borderRight: '1px solid var(--border-glass)', padding: '2rem 1.5rem', display: 'flex', flexDirection: 'column', zIndex: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 800, fontSize: '1.25rem', fontFamily: 'var(--font-display)', marginBottom: '3rem', paddingLeft: '0.5rem' }}>
                    <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'var(--accent-primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Smartphone size={16} /></div>
                    MyFeed-Pro.
                </div>
                <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
                    <button onClick={() => setActiveTab('manage')} className="btn" style={{ justifyContent: 'flex-start', background: activeTab === 'manage' ? 'var(--bg-primary)' : 'transparent', color: activeTab === 'manage' ? 'var(--accent-primary)' : 'var(--text-secondary)', fontWeight: 500, border: activeTab === 'manage' ? '1px solid var(--border-color)' : 'none', boxShadow: activeTab === 'manage' ? 'var(--shadow-sm)' : 'none' }}><Settings size={18} /> Manage Card</button>
                    <button onClick={() => setActiveTab('analytics')} className="btn" style={{ justifyContent: 'flex-start', background: activeTab === 'analytics' ? 'var(--bg-primary)' : 'transparent', color: activeTab === 'analytics' ? 'var(--accent-primary)' : 'var(--text-secondary)', fontWeight: 500, border: activeTab === 'analytics' ? '1px solid var(--border-color)' : 'none', boxShadow: activeTab === 'analytics' ? 'var(--shadow-sm)' : 'none' }}><Activity size={18} /> Analytics</button>
                </nav>
                <div style={{ marginTop: 'auto' }}>
                    <button onClick={handleLogout} className="btn btn-primary" style={{ width: '100%', border: 'none' }}><LogOut size={18} /> Sign Out</button>
                </div>
            </aside>

            {/* Main Content */}
            <main style={{ marginLeft: '280px', flex: 1, padding: '3rem 4rem' }}>
                {activeTab === 'manage' && (
                    <div style={{ display: 'flex', gap: '4rem', flexWrap: 'wrap' }}>
                        <div style={{ flex: '1 1 500px', maxWidth: '800px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '3rem' }}>
                                <div>
                                    <h1 className="font-display" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Dashboard</h1>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', margin: 0 }}>Welcome back, update your NFC card data below.</p>
                                </div>
                                <a href="/p/demo" target="_blank" rel="noreferrer" className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}>
                                    <ExternalLink size={18} /> View Public Profile
                                </a>
                            </div>

                            <div className="glass-panel" style={{ padding: '2.5rem' }}>
                                <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Settings size={20} /> Public Information</h2>
                                <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                                        <div>
                                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, fontSize: '0.875rem' }}>Full Name</label>
                                            <input type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid rgba(0,0,0,0.1)', fontFamily: 'inherit', fontSize: '1rem' }} />
                                        </div>
                                        <div>
                                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, fontSize: '0.875rem' }}>Job Title</label>
                                            <input type="text" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid rgba(0,0,0,0.1)', fontFamily: 'inherit', fontSize: '1rem' }} />
                                        </div>
                                    </div>
                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                                        <div>
                                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, fontSize: '0.875rem' }}>Phone Number</label>
                                            <input type="tel" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid rgba(0,0,0,0.1)', fontFamily: 'inherit', fontSize: '1rem' }} />
                                        </div>
                                        <div>
                                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, fontSize: '0.875rem' }}>Email Address</label>
                                            <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid rgba(0,0,0,0.1)', fontFamily: 'inherit', fontSize: '1rem' }} />
                                        </div>
                                    </div>
                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, fontSize: '0.875rem' }}>Bio</label>
                                        <textarea value={form.bio} onChange={e => setForm({ ...form, bio: e.target.value })} rows={4} style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid rgba(0,0,0,0.1)', fontFamily: 'inherit', fontSize: '1rem', resize: 'vertical' }} />
                                    </div>

                                    <h3 style={{ marginTop: '1rem', marginBottom: '0.5rem', fontSize: '1.1rem', fontWeight: 600, borderBottom: '1px solid rgba(0,0,0,0.05)', paddingBottom: '0.5rem' }}>Social Links</h3>
                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                                        <div>
                                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, fontSize: '0.875rem' }}>LinkedIn URL</label>
                                            <input type="url" value={form.linkedin || ''} onChange={e => setForm({ ...form, linkedin: e.target.value })} style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid rgba(0,0,0,0.1)', fontFamily: 'inherit', fontSize: '1rem' }} placeholder="https://linkedin.com/..." />
                                        </div>
                                        <div>
                                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, fontSize: '0.875rem' }}>Twitter URL</label>
                                            <input type="url" value={form.twitter || ''} onChange={e => setForm({ ...form, twitter: e.target.value })} style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid rgba(0,0,0,0.1)', fontFamily: 'inherit', fontSize: '1rem' }} placeholder="https://twitter.com/..." />
                                        </div>
                                        <div>
                                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, fontSize: '0.875rem' }}>Instagram URL</label>
                                            <input type="url" value={form.instagram || ''} onChange={e => setForm({ ...form, instagram: e.target.value })} style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid rgba(0,0,0,0.1)', fontFamily: 'inherit', fontSize: '1rem' }} placeholder="https://instagram.com/..." />
                                        </div>
                                        <div>
                                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, fontSize: '0.875rem' }}>Website URL</label>
                                            <input type="url" value={form.website || ''} onChange={e => setForm({ ...form, website: e.target.value })} style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid rgba(0,0,0,0.1)', fontFamily: 'inherit', fontSize: '1rem' }} placeholder="https://yourwebsite.com" />
                                        </div>
                                    </div>

                                    <div style={{ paddingTop: '1rem', borderTop: '1px solid rgba(0,0,0,0.05)' }}>
                                        <h3 style={{ marginBottom: '1rem', fontSize: '1.1rem', fontWeight: 600 }}>Profile Theme</h3>
                                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '1rem' }}>
                                            {Object.values(THEMES).map(t => (
                                                <div key={t.id} onClick={() => setForm({ ...form, theme: t.id })} style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', border: form.theme === t.id ? '2px solid var(--accent-primary)' : '2px solid transparent', background: form.theme === t.id ? 'var(--bg-secondary)' : '#ffffff', cursor: 'pointer', textAlign: 'center', boxShadow: 'var(--shadow-sm)', transition: 'all 0.2s' }}>
                                                    <div style={{ width: '100%', height: '40px', borderRadius: '8px', background: t.bg, marginBottom: '0.5rem', border: '1px solid rgba(0,0,0,0.1)' }}></div>
                                                    <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{t.name}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div style={{ paddingTop: '1rem', borderTop: '1px solid rgba(0,0,0,0.05)', display: 'flex', justifyContent: 'flex-end' }}>
                                        <button type="submit" className="btn btn-primary" style={{ padding: '0.875rem 2rem' }}>Save Changes</button>
                                    </div>
                                </form>
                            </div>
                        </div>

                        <div style={{ flex: '1 1 340px', maxWidth: '380px' }}>
                            <div style={{ position: 'sticky', top: 'calc(50vh - 300px)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                <h2 className="font-display" style={{ fontSize: '1.25rem', marginBottom: '1.5rem', alignSelf: 'flex-start', color: 'var(--text-secondary)' }}>Live Preview</h2>
                                <div style={{ width: '100%', background: THEMES[form.theme || 'classic'].bg, borderRadius: '40px', padding: '3rem 2rem', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)', border: '8px solid #f8fafc', position: 'relative', overflow: 'hidden' }}>
                                    <div style={{ position: 'relative', zIndex: 1, background: THEMES[form.theme || 'classic'].cardBg, borderRadius: '24px', padding: '2rem 1.5rem', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.2)' }}>
                                        <div style={{ width: '100px', height: '100px', borderRadius: '50%', background: 'white', color: THEMES[form.theme || 'classic'].textPrimary, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', fontWeight: 600, margin: '0 auto 1.5rem', fontFamily: 'var(--font-display)', boxShadow: `0 0 20px ${THEMES[form.theme || 'classic'].accent}40`, border: `4px solid ${THEMES[form.theme || 'classic'].cardBg}` }}>
                                            {form.name ? form.name.charAt(0) : '?'}
                                        </div>
                                        <h2 className="font-display" style={{ fontSize: '1.5rem', marginBottom: '0.5rem', textAlign: 'center', color: THEMES[form.theme || 'classic'].textPrimary }}>{form.name || 'Your Name'}</h2>
                                        <p style={{ color: THEMES[form.theme || 'classic'].accent, fontWeight: 600, marginBottom: '1rem', textAlign: 'center', fontSize: '0.9rem' }}>{form.title || 'Your Title'}</p>
                                        <p style={{ color: THEMES[form.theme || 'classic'].textSecondary, lineHeight: 1.5, textAlign: 'center', marginBottom: '2rem', fontSize: '0.9rem' }}>{form.bio || 'Your bio will appear here.'}</p>

                                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                            <div className="btn" style={{ background: THEMES[form.theme || 'classic'].accent, color: THEMES[form.theme || 'classic'].accentText, width: '100%', padding: '0.875rem', justifyContent: 'center' }}>Contact Me</div>
                                            <div className="btn" style={{ background: 'transparent', border: `1px solid ${THEMES[form.theme || 'classic'].textSecondary}`, color: THEMES[form.theme || 'classic'].textPrimary, width: '100%', padding: '0.875rem', justifyContent: 'center' }}>Email Me</div>
                                        </div>

                                        <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'center', gap: '1rem' }}>
                                            {form.linkedin && <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: THEMES[form.theme || 'classic'].iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center', color: THEMES[form.theme || 'classic'].textPrimary }}><Linkedin size={18} /></div>}
                                            {form.twitter && <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: THEMES[form.theme || 'classic'].iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center', color: THEMES[form.theme || 'classic'].textPrimary }}><Twitter size={18} /></div>}
                                            {form.instagram && <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: THEMES[form.theme || 'classic'].iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center', color: THEMES[form.theme || 'classic'].textPrimary }}><Instagram size={18} /></div>}
                                            {form.website && <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: THEMES[form.theme || 'classic'].iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center', color: THEMES[form.theme || 'classic'].textPrimary }}><Globe size={18} /></div>}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'analytics' && (
                    <div>
                        <h1 className="font-display" style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Card Analytics</h1>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem', fontSize: '1.1rem' }}>Track the performance of your NFC networking over the last 30 days.</p>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
                            <div className="glass-panel" style={{ padding: '2rem', background: '#ffffff', border: '1px solid rgba(0,0,0,0.05)', boxShadow: 'var(--shadow-sm)' }}>
                                <div style={{ color: 'var(--text-tertiary)', fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.5rem', textTransform: 'uppercase' }}>Total Taps</div>
                                <div style={{ fontSize: '3rem', fontWeight: 800, fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}>1,248</div>
                                <div style={{ color: 'var(--success)', fontSize: '0.875rem', fontWeight: 600, marginTop: '0.5rem' }}>+12% vs last month</div>
                            </div>
                            <div className="glass-panel" style={{ padding: '2rem', background: '#ffffff', border: '1px solid rgba(0,0,0,0.05)', boxShadow: 'var(--shadow-sm)' }}>
                                <div style={{ color: 'var(--text-tertiary)', fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.5rem', textTransform: 'uppercase' }}>Link Clicks</div>
                                <div style={{ fontSize: '3rem', fontWeight: 800, fontFamily: 'var(--font-display)', color: 'var(--accent-primary)' }}>892</div>
                                <div style={{ color: 'var(--success)', fontSize: '0.875rem', fontWeight: 600, marginTop: '0.5rem' }}>+5% vs last month</div>
                            </div>
                            <div className="glass-panel" style={{ padding: '2rem', background: '#ffffff', border: '1px solid rgba(0,0,0,0.05)', boxShadow: 'var(--shadow-sm)' }}>
                                <div style={{ color: 'var(--text-tertiary)', fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.5rem', textTransform: 'uppercase' }}>Engagement Rate</div>
                                <div style={{ fontSize: '3rem', fontWeight: 800, fontFamily: 'var(--font-display)', color: 'var(--warning)' }}>71.5%</div>
                                <div style={{ color: 'var(--text-tertiary)', fontSize: '0.875rem', fontWeight: 600, marginTop: '0.5rem' }}>Industry Average: 42%</div>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

const AdminDashboard = ({ profiles, addProfile, updateProfile, deleteProfile, setUserRole }) => {
    const navigate = useNavigate();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({ id: '', name: '', email: '', title: '', phone: '', bio: '', plan: 'Pro', linkedin: '', twitter: '', instagram: '', website: '', theme: 'classic' });

    const handleLogout = () => {
        setUserRole(null);
        navigate('/');
    };

    const handleOpenAdd = () => {
        setFormData({ id: '', name: '', email: '', title: '', phone: '', bio: '', plan: 'Pro', linkedin: '', twitter: '', instagram: '', website: '', theme: 'classic' });
        setEditingId(null);
        setIsModalOpen(true);
    };

    const handleOpenEdit = (id, data) => {
        setFormData({ id, ...data });
        setEditingId(id);
        setIsModalOpen(true);
    };

    const handleDelete = (id) => {
        if (window.confirm(`Are you sure you want to delete client ${id}?`)) {
            deleteProfile(id);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const { id, ...rest } = formData;
        if (editingId) {
            updateProfile(editingId, rest);
        } else {
            if (profiles[id]) {
                alert('A client with this username/ID already exists.');
                return;
            }
            addProfile(id, rest); // Added proper client handling
        }
        setIsModalOpen(false);
    };

    return (
        <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-secondary)', position: 'relative' }}>
            {/* Sidebar */}
            <aside style={{ position: 'fixed', top: 0, left: 0, bottom: 0, width: '280px', background: 'var(--bg-glass)', borderRight: '1px solid var(--border-glass)', padding: '2rem 1.5rem', display: 'flex', flexDirection: 'column', zIndex: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 800, fontSize: '1.25rem', fontFamily: 'var(--font-display)', marginBottom: '3rem', paddingLeft: '0.5rem' }}>
                    <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'var(--text-primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><ShieldCheck size={16} /></div>
                    MyFeed-Admin.
                </div>

                <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
                    <a href="#" className="btn" style={{ justifyContent: 'flex-start', background: 'var(--bg-primary)', color: 'var(--accent-primary)', textDecoration: 'none', fontWeight: 500, border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}><Activity size={18} /> Overview</a>
                    <a href="#" className="btn" style={{ justifyContent: 'flex-start', background: 'transparent', color: 'var(--text-secondary)', textDecoration: 'none', fontWeight: 500, border: 'none', boxShadow: 'none' }}><Users size={18} /> Clients</a>
                    <a href="#" className="btn" style={{ justifyContent: 'flex-start', background: 'transparent', color: 'var(--text-secondary)', textDecoration: 'none', fontWeight: 500, border: 'none', boxShadow: 'none' }}><CreditCard size={18} /> Orders</a>
                    <a href="#" className="btn" style={{ justifyContent: 'flex-start', background: 'transparent', color: 'var(--text-secondary)', textDecoration: 'none', fontWeight: 500, border: 'none', boxShadow: 'none' }}><Settings size={18} /> Settings</a>
                </nav>

                <div style={{ marginTop: 'auto' }}>
                    <button onClick={handleLogout} className="btn btn-primary" style={{ width: '100%', border: 'none' }}><LogOut size={18} /> Sign Out</button>
                </div>
            </aside>

            {/* Main Content */}
            <main style={{ marginLeft: '280px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <header style={{ height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 3rem', background: '#ffffff', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                    <h2 className="font-display" style={{ fontSize: '1.5rem', margin: 0 }}>Platform Overview</h2>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                        <div style={{ position: 'relative' }}>
                            <Search size={20} color="var(--text-tertiary)" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
                            <input type="text" placeholder="Search clients..." style={{ padding: '0.6rem 1rem 0.6rem 2.75rem', borderRadius: '99px', border: '1px solid rgba(0,0,0,0.1)', background: '#f8fafc', outline: 'none', width: '250px' }} />
                        </div>
                        <button style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', position: 'relative' }}>
                            <Bell size={20} />
                            <span style={{ position: 'absolute', top: '-2px', right: '-2px', width: '8px', height: '8px', borderRadius: '50%', background: 'var(--danger)' }}></span>
                        </button>
                    </div>
                </header>

                <div style={{ padding: '3rem', flex: 1, overflowY: 'auto' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '3rem' }}>
                        <div className="glass-panel" style={{ padding: '1.5rem', background: '#ffffff', border: '1px solid rgba(0,0,0,0.05)' }}>
                            <div style={{ color: 'var(--text-tertiary)', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Total Clients</div>
                            <div style={{ fontSize: '2.5rem', fontWeight: 800, fontFamily: 'var(--font-display)', color: 'var(--text-primary)' }}>{Object.keys(profiles).length}</div>
                        </div>
                        <div className="glass-panel" style={{ padding: '1.5rem', background: '#ffffff', border: '1px solid rgba(0,0,0,0.05)' }}>
                            <div style={{ color: 'var(--text-tertiary)', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Monthly Revenue</div>
                            <div style={{ fontSize: '2.5rem', fontWeight: 800, fontFamily: 'var(--font-display)', color: 'var(--success)' }}>$48,500</div>
                        </div>
                        <div className="glass-panel" style={{ padding: '1.5rem', background: '#ffffff', border: '1px solid rgba(0,0,0,0.05)' }}>
                            <div style={{ color: 'var(--text-tertiary)', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Pending Orders</div>
                            <div style={{ fontSize: '2.5rem', fontWeight: 800, fontFamily: 'var(--font-display)', color: 'var(--warning)' }}>12</div>
                        </div>
                    </div>

                    <div className="glass-panel" style={{ padding: '2rem', background: '#ffffff', border: '1px solid rgba(0,0,0,0.05)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                            <h3 style={{ fontSize: '1.25rem', fontFamily: 'var(--font-display)' }}>Client Management</h3>
                            <button onClick={handleOpenAdd} className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>+ Add Client</button>
                        </div>
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                                <tr style={{ borderBottom: '1px solid rgba(0,0,0,0.05)', textAlign: 'left', color: 'var(--text-tertiary)', fontSize: '0.875rem' }}>
                                    <th style={{ paddingBottom: '1rem', fontWeight: 600 }}>ID</th>
                                    <th style={{ paddingBottom: '1rem', fontWeight: 600 }}>Name</th>
                                    <th style={{ paddingBottom: '1rem', fontWeight: 600 }}>Email</th>
                                    <th style={{ paddingBottom: '1rem', fontWeight: 600 }}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {Object.entries(profiles).map(([id, profile]) => (
                                    <tr key={id} style={{ borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                                        <td style={{ padding: '1rem 0', fontWeight: 600, color: 'var(--text-secondary)' }}>@{id}</td>
                                        <td style={{ padding: '1rem 0', fontWeight: 500 }}>{profile.name}</td>
                                        <td style={{ padding: '1rem 0', color: 'var(--text-secondary)' }}>{profile.email}</td>
                                        <td style={{ padding: '1rem 0', display: 'flex', gap: '0.5rem' }}>
                                            <button onClick={() => handleOpenEdit(id, profile)} style={{ background: 'var(--bg-secondary)', border: '1px solid rgba(0,0,0,0.05)', padding: '0.25rem 0.75rem', borderRadius: '4px', cursor: 'pointer', fontSize: '0.875rem' }}>Edit</button>
                                            <button onClick={() => handleDelete(id)} style={{ background: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)', border: 'none', padding: '0.25rem 0.75rem', borderRadius: '4px', cursor: 'pointer', fontSize: '0.875rem' }}>Delete</button>
                                            <Link to={`/p/${id}`} target="_blank" style={{ display: 'inline-block', background: 'var(--accent-primary)', color: 'white', textDecoration: 'none', border: 'none', padding: '0.25rem 0.75rem', borderRadius: '4px', cursor: 'pointer', fontSize: '0.875rem' }}>View Profile</Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>

            {/* Admin CRUD Modal */}
            {isModalOpen && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }}>
                    <div style={{ background: '#ffffff', padding: '2.5rem', borderRadius: '24px', width: '100%', maxWidth: '500px', boxShadow: '0 25px 50px rgba(0,0,0,0.1)' }}>
                        <h2 style={{ marginBottom: '1.5rem', fontSize: '1.5rem' }}>{editingId ? 'Edit Client Data' : 'Add New Client'}</h2>
                        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {!editingId && (
                                <div>
                                    <label style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem', display: 'block' }}>Client Username / ID (used for URL)</label>
                                    <input type="text" required value={formData.id} onChange={e => setFormData({ ...formData, id: e.target.value.toLowerCase() })} style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.1)' }} placeholder="e.g. johndoe" />
                                </div>
                            )}
                            <div>
                                <label style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem', display: 'block' }}>Full Name</label>
                                <input type="text" required value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.1)' }} />
                            </div>
                            <div>
                                <label style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem', display: 'block' }}>Email Address</label>
                                <input type="email" required value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.1)' }} />
                            </div>
                            <div>
                                <label style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem', display: 'block' }}>Job Title</label>
                                <input type="text" value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.1)' }} />
                            </div>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <input type="url" value={formData.linkedin || ''} onChange={e => setFormData({ ...formData, linkedin: e.target.value })} style={{ flex: 1, padding: '0.75rem', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.1)' }} placeholder="LinkedIn URL" />
                                <input type="url" value={formData.twitter || ''} onChange={e => setFormData({ ...formData, twitter: e.target.value })} style={{ flex: 1, padding: '0.75rem', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.1)' }} placeholder="Twitter URL" />
                            </div>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <input type="url" value={formData.instagram || ''} onChange={e => setFormData({ ...formData, instagram: e.target.value })} style={{ flex: 1, padding: '0.75rem', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.1)' }} placeholder="Instagram URL" />
                                <input type="url" value={formData.website || ''} onChange={e => setFormData({ ...formData, website: e.target.value })} style={{ flex: 1, padding: '0.75rem', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.1)' }} placeholder="Website URL" />
                            </div>
                            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                                <label style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.25rem', display: 'block' }}>Theme</label>
                                <select value={formData.theme || 'classic'} onChange={e => setFormData({ ...formData, theme: e.target.value })} style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.1)' }}>
                                    {Object.values(THEMES).map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                                </select>
                            </div>
                            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                                <button type="button" onClick={() => setIsModalOpen(false)} className="btn btn-outline" style={{ flex: 1 }}>Cancel</button>
                                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>{editingId ? 'Save Changes' : 'Create Client'}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

const PublicProfile = ({ profiles }) => {
    const { id } = useParams();
    const profile = profiles[id] || profiles['demo'];
    const theme = THEMES[profile.theme || 'classic'];

    return (
        <div style={{ minHeight: '100vh', background: theme.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', padding: '1.5rem' }}>
            <div className="glass-panel animate-in" style={{ width: '100%', maxWidth: '900px', display: 'flex', flexWrap: 'wrap', gap: '3rem', alignItems: 'center', padding: '4rem 2rem', borderRadius: '32px', position: 'relative', zIndex: 1, background: theme.cardBg, backdropFilter: 'blur(24px)', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 25px 50px rgba(0,0,0,0.2)' }}>

                {/* Left col: Info */}
                <div style={{ flex: '1 1 300px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                    <div className="avatar-glow" style={{ '--glow': theme.glow }}>
                        <div style={{ width: '140px', height: '140px', borderRadius: '50%', background: theme.glow, marginBottom: '1.5rem', boxShadow: 'var(--shadow-md)', border: `4px solid ${theme.cardBg}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '3rem', fontWeight: 600 }}>
                            {profile.name.charAt(0)}
                        </div>
                    </div>

                    <h1 className="font-display" style={{ fontSize: '2.5rem', marginBottom: '0.25rem', color: theme.textPrimary }}>{profile.name}</h1>
                    <p style={{ color: theme.accent, fontWeight: 600, fontSize: '1rem', marginBottom: '1.5rem', letterSpacing: '0.5px' }}>{profile.title.toUpperCase()}</p>
                    <p style={{ color: theme.textSecondary, lineHeight: 1.6, fontSize: '1.1rem', maxWidth: '380px', margin: '0 auto' }}>{profile.bio}</p>
                </div>

                {/* Right col: Actions */}
                <div style={{ flex: '1 1 300px', display: 'flex', flexDirection: 'column', width: '100%', maxWidth: '400px', margin: '0 auto' }}>
                    <a href={`data:text/vcard;charset=utf-8,BEGIN:VCARD%0AVERSION:3.0%0AFN:${profile.name}%0ATITLE:${profile.title}%0ATEL:${profile.phone}%0AEMAIL:${profile.email}%0AEND:VCARD`} download={`${profile.name}.vcf`} className="btn" style={{ background: theme.accent, color: theme.accentText, width: '100%', padding: '1.25rem', borderRadius: '20px', fontSize: '1.1rem', marginBottom: '1.5rem', boxShadow: `0 8px 20px ${theme.accent}40` }}>
                        Save to Contacts
                    </a>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', width: '100%', marginBottom: '3rem' }}>
                        <a href={`mailto:${profile.email}`} className="btn" style={{ borderRadius: '20px', padding: '1.25rem', flexDirection: 'column', gap: '0.5rem', background: 'transparent', border: `1px solid ${theme.textSecondary}`, color: theme.textPrimary, textDecoration: 'none' }}>
                            <Navigation size={22} color={theme.accent} /> <span style={{ fontSize: '0.875rem' }}>Email</span>
                        </a>
                        <a href={`tel:${profile.phone}`} className="btn" style={{ borderRadius: '20px', padding: '1.25rem', flexDirection: 'column', gap: '0.5rem', background: 'transparent', border: `1px solid ${theme.textSecondary}`, color: theme.textPrimary, textDecoration: 'none' }}>
                            <Smartphone size={22} color={theme.accent} /> <span style={{ fontSize: '0.875rem' }}>Call</span>
                        </a>
                    </div>

                    <div style={{ width: '100%', borderTop: `1px solid ${theme.textSecondary}40`, paddingTop: '2.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '1.25rem', marginBottom: '2.5rem' }}>
                            {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer" style={{ width: '56px', height: '56px', borderRadius: '50%', background: theme.iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 10px rgba(0,0,0,0.05)', cursor: 'pointer', transition: 'all 0.2s', color: theme.textPrimary }}><Linkedin size={22} /></a>}
                            {profile.twitter && <a href={profile.twitter} target="_blank" rel="noreferrer" style={{ width: '56px', height: '56px', borderRadius: '50%', background: theme.iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 10px rgba(0,0,0,0.05)', cursor: 'pointer', transition: 'all 0.2s', color: theme.textPrimary }}><Twitter size={22} /></a>}
                            {profile.instagram && <a href={profile.instagram} target="_blank" rel="noreferrer" style={{ width: '56px', height: '56px', borderRadius: '50%', background: theme.iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 10px rgba(0,0,0,0.05)', cursor: 'pointer', transition: 'all 0.2s', color: theme.textPrimary }}><Instagram size={22} /></a>}
                            {profile.website && <a href={profile.website} target="_blank" rel="noreferrer" style={{ width: '56px', height: '56px', borderRadius: '50%', background: theme.iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 10px rgba(0,0,0,0.05)', cursor: 'pointer', transition: 'all 0.2s', color: theme.textPrimary }}><Globe size={22} /></a>}
                        </div>

                        <div style={{ fontSize: '0.75rem', color: theme.textSecondary, fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Smartphone size={14} /> POWERED BY MYFEED-PRO
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};


// --- E-COMMERCE COMPONENTS ---

const ProductDetails = ({ addToCart, cartCount }) => {
    const { id } = useParams();
    const navigate = useNavigate();
    const product = PRODUCTS.find(p => p.id === id);
    const [activeImage, setActiveImage] = useState(0);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    if (!product) return <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><h2>Product Not Found</h2></div>;

    return (
        <>
            <div className="mesh-bg"></div>
            <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative', zIndex: 1, scrollBehavior: 'smooth' }}>
                <header style={{ padding: '1.5rem 4rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 800, fontSize: '1.5rem', fontFamily: 'var(--font-display)', letterSpacing: '-0.5px' }}>
                        <Link to="/" style={{ color: 'inherit', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'var(--accent-primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Smartphone size={20} /></div>
                            MyFeed-Pro.
                        </Link>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <Link to="/cart" className="btn btn-primary" style={{ padding: '0.75rem 2rem', position: 'relative' }}>
                            <CreditCard size={18} style={{ marginRight: '0.25rem' }} /> Cart ({cartCount})
                        </Link>
                    </div>
                </header>

                <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                    {/* Top Fold: Gallery and Buy Box */}
                    <section style={{ padding: '8rem 4rem', display: 'flex', justifyContent: 'center', alignItems: 'flex-start', minHeight: '80vh' }}>
                        <div style={{ maxWidth: '1200px', width: '100%', display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '6rem', alignItems: 'start' }}>

                            {/* Product Image Gallery */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                <div className="glass-panel" style={{ width: '100%', aspectRatio: '4/3', borderRadius: '24px', overflow: 'hidden', padding: 0.5, boxShadow: 'var(--shadow-xl)' }}>
                                    <img src={product.images[activeImage]} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '22px' }} />
                                </div>
                                <div style={{ display: 'flex', gap: '1rem' }}>
                                    {product.images.map((img, idx) => (
                                        <div key={idx} onClick={() => setActiveImage(idx)} style={{ width: '80px', height: '80px', borderRadius: '12px', overflow: 'hidden', cursor: 'pointer', border: activeImage === idx ? '2px solid var(--accent-primary)' : '2px solid transparent', transition: 'all 0.2s', opacity: activeImage === idx ? 1 : 0.6 }}>
                                            <img src={img} alt={`${product.name} view ${idx + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Product Details & Add to Cart */}
                            <div>
                                <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-tertiary)', textDecoration: 'none', marginBottom: '2rem', fontSize: '0.875rem', fontWeight: 600 }}>
                                    <ArrowRight size={14} style={{ transform: 'rotate(180deg)' }} /> Back to Store
                                </Link>
                                <h1 className="font-display" style={{ fontSize: '3.5rem', marginBottom: '1rem', lineHeight: 1.1 }}>{product.name}</h1>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                                    <div style={{ fontSize: '2rem', fontWeight: 700, fontFamily: 'var(--font-display)' }}>${product.price}</div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--warning)', fontSize: '0.875rem' }}>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
                                        <span style={{ color: 'var(--text-secondary)', marginLeft: '0.25rem' }}>4.9/5 (24k Reviews)</span>
                                    </div>
                                </div>
                                <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '3rem' }}>{product.description}</p>

                                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 3rem 0', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                    {product.features.map((feature, idx) => (
                                        <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '1rem', fontWeight: 500, color: 'var(--text-primary)' }}>
                                            <CheckCircle2 size={20} color="var(--success)" /> {feature}
                                        </li>
                                    ))}
                                </ul>

                                <div style={{ display: 'flex', gap: '1rem' }}>
                                    <button
                                        onClick={() => {
                                            addToCart(product);
                                            navigate('/cart');
                                        }}
                                        className="btn btn-primary"
                                        style={{ padding: '1.5rem', fontSize: '1.25rem', flex: 1, boxShadow: 'var(--shadow-lg)' }}
                                    >
                                        Add to Cart — ${product.price}
                                    </button>
                                </div>
                                <p style={{ marginTop: '1.5rem', fontSize: '0.875rem', color: 'var(--text-tertiary)', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', fontWeight: 500 }}>
                                    <Zap size={14} color="var(--warning)" /> Includes lifetime software updates and analytics. No subscription.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Description Section */}
                    <section style={{ padding: '6rem 4rem', background: 'var(--bg-glass)', borderTop: '1px solid var(--border-glass)', borderBottom: '1px solid var(--border-glass)' }}>
                        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
                            <h2 className="font-display" style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>About this item</h2>
                            <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '2rem' }}>
                                Say goodbye to paper business cards forever. The {product.name} is embedded with a powerful NTAG216 NFC chip that instantly transmits your digital MyFeed-Pro profile to any modern smartphone. No app required for the receiver.
                            </p>
                            <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', lineHeight: 1.8 }}>
                                With an ultra-premium finish, this card is designed to impress your clients the moment you pull it from your wallet. Plus, with the included lifetime MyFeed-Pro software license, you can update your contact details, socials, and portfolio links from your dashboard instantly—without ever needing to replace the physical card.
                            </p>
                        </div>
                    </section>

                    {/* Reviews Section */}
                    <section style={{ padding: '6rem 4rem', background: 'var(--bg-primary)' }}>
                        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                            <h2 className="font-display" style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center' }}>Customer Reviews</h2>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>

                                <div className="glass-panel" style={{ padding: '2rem' }}>
                                    <div style={{ display: 'flex', gap: '0.25rem', color: 'var(--warning)', marginBottom: '1rem' }}>
                                        {[...Array(5)].map((_, i) => <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>)}
                                    </div>
                                    <h4 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>Incredible quality!</h4>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.5, marginBottom: '1.5rem' }}>"The finish on this card is absolutely stunning. I get compliments from literally everyone I tap it on. Best networking tool I've ever purchased."</p>
                                    <p style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-tertiary)' }}>— Michael T.</p>
                                </div>

                                <div className="glass-panel" style={{ padding: '2rem' }}>
                                    <div style={{ display: 'flex', gap: '0.25rem', color: 'var(--warning)', marginBottom: '1rem' }}>
                                        {[...Array(5)].map((_, i) => <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>)}
                                    </div>
                                    <h4 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>Easy to set up</h4>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.5, marginBottom: '1.5rem' }}>"I am not a tech person, but logging into the dashboard and adding my info took 5 minutes. The NFC chip works perfectly every single time."</p>
                                    <p style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-tertiary)' }}>— Sarah J.</p>
                                </div>

                                <div className="glass-panel" style={{ padding: '2rem' }}>
                                    <div style={{ display: 'flex', gap: '0.25rem', color: 'var(--warning)', marginBottom: '1rem' }}>
                                        {[...Array(5)].map((_, i) => <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>)}
                                    </div>
                                    <h4 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>A total game changer</h4>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.5, marginBottom: '1.5rem' }}>"I used to reprint 1,000 cards every time I changed roles. Now I just update my MyFeed-Pro. Saves me so much money and hassle."</p>
                                    <p style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-tertiary)' }}>— David K.</p>
                                </div>

                            </div>
                        </div>
                    </section>
                </main>

                {/* Global Footer */}
                <footer style={{ background: '#000000', color: 'rgba(255,255,255,0.6)', padding: '4rem 4rem 2rem' }}>
                    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '4rem', marginBottom: '4rem' }}>
                            <div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 800, fontSize: '1.5rem', fontFamily: 'var(--font-display)', color: 'white', marginBottom: '1rem', letterSpacing: '-0.5px' }}>
                                    <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'var(--accent-primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Smartphone size={16} /></div>
                                    MyFeed-Pro.
                                </div>
                                <p style={{ maxWidth: '300px', lineHeight: 1.6, marginBottom: '2rem' }}>Stop printing paper. The last business card you will ever need to buy.</p>
                                <div style={{ display: 'flex', gap: '1rem' }}>
                                    <a href="#" style={{ color: 'inherit' }}><Twitter size={20} /></a>
                                    <a href="#" style={{ color: 'inherit' }}><Instagram size={20} /></a>
                                    <a href="#" style={{ color: 'inherit' }}><Linkedin size={20} /></a>
                                </div>
                            </div>
                            <div><h4 style={{ color: 'white', marginBottom: '1.5rem', fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase', fontSize: '0.875rem' }}>Product</h4><ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}><li><a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Matte Black</a></li><li><a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Bamboo Wood</a></li><li><a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Custom Cards</a></li><li><a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>NFC Keychains</a></li></ul></div>
                            <div><h4 style={{ color: 'white', marginBottom: '1.5rem', fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase', fontSize: '0.875rem' }}>Company</h4><ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}><li><a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>About Us</a></li><li><a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Careers</a></li><li><a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Blog</a></li><li><a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Contact</a></li></ul></div>
                            <div><h4 style={{ color: 'white', marginBottom: '1.5rem', fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase', fontSize: '0.875rem' }}>Legal</h4><ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}><li><a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Privacy Policy</a></li><li><a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Terms of Service</a></li><li><a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Refund Policy</a></li></ul></div>
                        </div>
                        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.875rem' }}>
                            <div>&copy; 2026 MyFeed-Pro. All rights reserved.</div>
                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <span>New York</span><span>•</span><span>London</span><span>•</span><span>Tokyo</span>
                            </div>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
};

const CartView = ({ cart, removeFromCart }) => {
    const navigate = useNavigate();
    const subtotal = cart.reduce((sum, item) => sum + item.price, 0);

    return (
        <>
            <div className="mesh-bg"></div>
            <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative', zIndex: 1, scrollBehavior: 'smooth' }}>
                <header style={{ padding: '1.5rem 4rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 800, fontSize: '1.5rem', fontFamily: 'var(--font-display)', letterSpacing: '-0.5px' }}>
                        <Link to="/" style={{ color: 'inherit', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'var(--accent-primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Smartphone size={20} /></div>
                            MyFeed-Pro.
                        </Link>
                    </div>
                </header>

                <main style={{ flex: 1, padding: '8rem 4rem', display: 'flex', justifyContent: 'center' }}>
                    <div style={{ maxWidth: '800px', width: '100%' }}>
                        <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-tertiary)', textDecoration: 'none', marginBottom: '2rem', fontSize: '0.875rem', fontWeight: 600 }}>
                            <ArrowRight size={14} style={{ transform: 'rotate(180deg)' }} /> Continue Shopping
                        </Link>

                        <h1 className="font-display" style={{ fontSize: '3rem', marginBottom: '2rem' }}>Your Cart</h1>

                        {cart.length === 0 ? (
                            <div className="glass-panel" style={{ padding: '6rem 2rem', textAlign: 'center' }}>
                                <CreditCard size={48} color="var(--text-tertiary)" style={{ margin: '0 auto 1.5rem' }} />
                                <h2 style={{ marginBottom: '1rem' }}>Your cart is empty</h2>
                                <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Looks like you haven't selected a MyFeed-Pro card yet.</p>
                                <Link to="/" className="btn btn-primary" style={{ padding: '1rem 2.5rem' }}>View Products</Link>
                            </div>
                        ) : (
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '3rem' }}>

                                {/* Line Items */}
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                    {cart.map((item, idx) => (
                                        <div key={idx} style={{ padding: '1.5rem 2rem', display: 'flex', alignItems: 'center', gap: '2rem', background: '#ffffff', borderRadius: '24px', boxShadow: '0 20px 40px rgba(0,0,0,0.04)' }}>
                                            <div style={{ width: '88px', height: '110px', borderRadius: '12px', overflow: 'hidden', flexShrink: 0, background: '#f8fafc' }}>
                                                <img src={item.images[0]} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                            </div>
                                            <div style={{ flex: 1 }}>
                                                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.25rem', fontFamily: 'var(--font-display)', fontWeight: 800, color: '#0f172a' }}>{item.name}</h3>
                                                <p style={{ color: '#64748b', fontSize: '0.85rem', marginBottom: '0.75rem', lineHeight: 1.4, maxWidth: '180px' }}>Limited Edition Design</p>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.75rem', color: '#10b981', fontWeight: 600 }}><CheckCircle2 size={12} /> Lifetime Software</div>
                                            </div>
                                            <div style={{ fontSize: '1.35rem', fontWeight: 800, fontFamily: 'var(--font-display)', paddingRight: '1rem', color: '#0f172a' }}>${item.price}</div>
                                            <button onClick={() => removeFromCart(idx)} style={{ background: '#f8fafc', border: 'none', borderRadius: '50%', cursor: 'pointer', color: '#ef4444', width: '28px', height: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 0.2s, transform 0.2s', fontSize: '12px', flexShrink: 0 }} onMouseOver={e => { e.currentTarget.style.background = '#fee2e2'; e.currentTarget.style.transform = 'scale(1.1)' }} onMouseOut={e => { e.currentTarget.style.background = '#f8fafc'; e.currentTarget.style.transform = 'scale(1)' }}>
                                                ✕
                                            </button>
                                        </div>
                                    ))}
                                </div>

                                {/* Order Summary */}
                                <div style={{ padding: '2rem', background: '#ffffff', borderRadius: '24px', boxShadow: '0 20px 40px rgba(0,0,0,0.04)', height: 'fit-content' }}>
                                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', fontFamily: 'var(--font-display)', fontWeight: 800, color: '#0f172a' }}>Order Summary</h3>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', color: '#64748b', fontSize: '0.9rem' }}>
                                        <span>Subtotal</span>
                                        <span>${subtotal}</span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', color: '#64748b', fontSize: '0.9rem' }}>
                                        <span>Shipping</span>
                                        <span style={{ color: '#10b981', fontWeight: 500 }}>Free</span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2.5rem', fontWeight: 800, fontSize: '1.25rem', borderTop: '1px solid #f1f5f9', paddingTop: '1.5rem', color: '#0f172a', fontFamily: 'var(--font-display)' }}>
                                        <span>Total</span>
                                        <span>${subtotal}</span>
                                    </div>
                                    <Link to="/checkout" style={{ width: '100%', padding: '1.1rem', fontSize: '1rem', display: 'flex', justifyContent: 'center', background: '#000000', color: '#ffffff', borderRadius: '99px', textDecoration: 'none', fontWeight: 600, transition: 'transform 0.2s' }} onMouseOver={e => e.currentTarget.style.transform = 'scale(1.02)'} onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}>Checkout</Link>
                                </div>
                            </div>
                        )}
                    </div>
                </main>
            </div>
        </>
    );
};

const CheckoutFlow = ({ cart, setCart }) => { // Renamed CheckoutView to CheckoutFlow
    const [complete, setComplete] = useState(false);
    const total = cart.reduce((sum, item) => sum + item.price, 0);

    if (complete) {
        return (
            <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-secondary)', flexDirection: 'column', textAlign: 'center', padding: '2rem' }}>
                <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'var(--success)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '2rem', boxShadow: 'var(--shadow-lg)' }}><CheckCircle2 size={40} /></div>
                <h1 className="font-display" style={{ fontSize: '3rem', marginBottom: '1rem' }}>Order Confirmed!</h1>
                <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', maxWidth: '500px', marginBottom: '3rem', lineHeight: 1.6 }}>Your new MyFeed-Pro cards are being prepped for shipment. We've sent a receipt to your email, along with instructions to set up your digital profile.</p>
                <Link to="/login" className="btn btn-primary" style={{ padding: '1rem 3rem', fontSize: '1.1rem' }}>Go to Dashboard</Link>
            </div>
        )
    }

    return (
        <>
            <div className="mesh-bg" style={{ opacity: 0.5 }}></div>
            <div style={{ minHeight: '100vh', display: 'flex', justifyContent: 'center', padding: '4rem 2rem' }}>
                <div style={{ maxWidth: '600px', width: '100%' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 800, fontSize: '1.5rem', fontFamily: 'var(--font-display)', letterSpacing: '-0.5px', marginBottom: '3rem', justifyContent: 'center' }}>
                        <Link to="/" style={{ color: 'inherit', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'var(--accent-primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Smartphone size={20} /></div>
                            MyFeed-Pro.
                        </Link>
                    </div>

                    <div className="glass-panel" style={{ padding: '3rem', background: '#ffffff' }}>
                        <h2 style={{ marginBottom: '2rem', borderBottom: '1px solid rgba(0,0,0,0.1)', paddingBottom: '1rem' }}>Payment details</h2>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem', fontSize: '1.25rem', fontWeight: 600 }}>
                            <span>Total to pay</span>
                            <span>${total}</span>
                        </div>

                        <form onSubmit={(e) => { e.preventDefault(); setComplete(true); setCart([]); }} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, fontSize: '0.875rem' }}>Email addressing</label>
                                <input type="email" required placeholder="you@example.com" style={{ width: '100%', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid rgba(0,0,0,0.2)', fontSize: '1rem' }} />
                            </div>

                            <div style={{ background: '#f8fafc', padding: '1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid rgba(0,0,0,0.1)' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, fontSize: '0.875rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <CreditCard size={16} /> Card information
                                </label>
                                <input type="text" required placeholder="0000 0000 0000 0000" style={{ width: '100%', padding: '1rem', borderRadius: 'var(--radius-md) var(--radius-md) 0 0', border: '1px solid rgba(0,0,0,0.2)', borderBottom: 'none', fontSize: '1rem' }} />
                                <div style={{ display: 'flex' }}>
                                    <input type="text" required placeholder="MM / YY" style={{ width: '50%', padding: '1rem', borderRadius: '0 0 0 var(--radius-md)', border: '1px solid rgba(0,0,0,0.2)', borderRight: 'none', fontSize: '1rem' }} />
                                    <input type="text" required placeholder="CVC" style={{ width: '50%', padding: '1rem', borderRadius: '0 0 var(--radius-md) 0', border: '1px solid rgba(0,0,0,0.2)', fontSize: '1rem' }} />
                                </div>
                            </div>

                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, fontSize: '0.875rem' }}>Shipping Address</label>
                                <input type="text" required placeholder="123 Main St, City, Country" style={{ width: '100%', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid rgba(0,0,0,0.2)', fontSize: '1rem' }} />
                            </div>

                            <button type="submit" className="btn btn-primary" style={{ padding: '1.25rem', width: '100%', fontSize: '1.1rem', marginTop: '1rem' }}>
                                Pay ${total}
                            </button>
                        </form>
                        <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>This is a mock Stripe checkout. Payments are not actually processed.</p>
                    </div>
                </div>
            </div>
        </>
    );
};


// --- APP ROUTER ---
const App = () => {
    const [profiles, setProfiles] = useState(INITIAL_PROFILES);
    const [userRole, setUserRole] = useState(null); // null, 'client', 'admin'
    const [cart, setCart] = useState([]);

    const updateProfile = (id, newProfile) => {
        setProfiles(prev => ({ ...prev, [id]: newProfile }));
    };

    const addProfile = (id, newProfile) => {
        setProfiles(prev => ({ ...prev, [id]: newProfile }));
    };

    const deleteProfile = (id) => {
        setProfiles(prev => {
            const next = { ...prev };
            delete next[id];
            return next;
        });
    };

    const addToCart = (product) => setCart(prev => [...prev, product]);
    const removeFromCart = (index) => setCart(prev => prev.filter((_, i) => i !== index));

    return (
        <BrowserRouter>
            <Routes>
                {/* eBook / Marketing Flow */}
                <Route path="/" element={<MarketingLanding userRole={userRole} cartCount={cart.length} />} />
                <Route path="/product/:id" element={<ProductDetails addToCart={addToCart} cartCount={cart.length} />} />
                <Route path="/cart" element={<CartView cart={cart} removeFromCart={removeFromCart} />} />
                <Route path="/checkout" element={<CheckoutFlow cart={cart} setCart={setCart} />} />

                {/* Auth & Admin */}
                <Route path="/login" element={<LoginPage setUserRole={setUserRole} />} />
                <Route path="/dashboard" element={
                    userRole === 'client' ? <ClientDashboard profiles={profiles} updateProfile={updateProfile} setUserRole={setUserRole} /> :
                        userRole === 'admin' ? <AdminDashboard profiles={profiles} addProfile={addProfile} updateProfile={updateProfile} deleteProfile={deleteProfile} setUserRole={setUserRole} /> :
                            <LoginPage setUserRole={setUserRole} />
                } />
                <Route path="/admin" element={
                    userRole === 'admin' ? <AdminDashboard profiles={profiles} addProfile={addProfile} updateProfile={updateProfile} deleteProfile={deleteProfile} setUserRole={setUserRole} /> :
                        <LoginPage setUserRole={setUserRole} />
                } />

                {/* Core Profile Scanning Flow */}
                <Route path="/p/:id" element={<PublicProfile profiles={profiles} />} />
                <Route path="/:id" element={<PublicProfile profiles={profiles} />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
