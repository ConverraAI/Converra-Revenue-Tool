import React, { useState, useEffect } from 'react';

const COLORS = {
  primary: '#8b5cf6',
  primaryDark: '#7c3aed',
  bg: '#0a0a0f',
  card: '#13131a',
  cardBorder: '#1e1e2e',
  text: '#ffffff',
  textMuted: '#9ca3af',
  success: '#10b981',
  warning: '#f59e0b',
  danger: '#ef4444',
};

const styles = {
  app: {
    minHeight: '100vh',
    backgroundColor: COLORS.bg,
    color: COLORS.text,
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
    padding: '20px',
  },
  container: { maxWidth: '680px', margin: '0 auto' },
  header: { textAlign: 'center', marginBottom: '40px', paddingTop: '20px' },
  logo: { fontSize: '24px', fontWeight: '700', color: COLORS.primary, letterSpacing: '-0.5px', marginBottom: '8px' },
  tagline: { fontSize: '14px', color: COLORS.textMuted },
  card: { backgroundColor: COLORS.card, border: `1px solid ${COLORS.cardBorder}`, borderRadius: '16px', padding: '32px', marginBottom: '20px' },
  h1: { fontSize: '28px', fontWeight: '700', marginBottom: '8px', lineHeight: '1.3' },
  h2: { fontSize: '20px', fontWeight: '600', marginBottom: '16px' },
  subtitle: { color: COLORS.textMuted, fontSize: '15px', marginBottom: '28px', lineHeight: '1.6' },
  label: { display: 'block', fontSize: '14px', fontWeight: '500', color: COLORS.textMuted, marginBottom: '8px' },
  input: { width: '100%', padding: '12px 16px', backgroundColor: '#1a1a2e', border: `1px solid ${COLORS.cardBorder}`, borderRadius: '10px', color: COLORS.text, fontSize: '15px', outline: 'none', boxSizing: 'border-box' },
  select: { width: '100%', padding: '12px 16px', backgroundColor: '#1a1a2e', border: `1px solid ${COLORS.cardBorder}`, borderRadius: '10px', color: COLORS.text, fontSize: '15px', outline: 'none', boxSizing: 'border-box', cursor: 'pointer' },
  fieldGroup: { marginBottom: '20px' },
  button: { width: '100%', padding: '14px 24px', backgroundColor: COLORS.primary, color: '#ffffff', border: 'none', borderRadius: '10px', fontSize: '16px', fontWeight: '600', cursor: 'pointer', marginTop: '8px' },
  buttonSecondary: { width: '100%', padding: '12px 24px', backgroundColor: 'transparent', color: COLORS.textMuted, border: `1px solid ${COLORS.cardBorder}`, borderRadius: '10px', fontSize: '15px', cursor: 'pointer', marginTop: '8px' },
  progressBar: { height: '4px', backgroundColor: COLORS.cardBorder, borderRadius: '2px', marginBottom: '32px', overflow: 'hidden' },
  progressFill: (pct) => ({ height: '100%', backgroundColor: COLORS.primary, borderRadius: '2px', width: `${pct}%`, transition: 'width 0.4s ease' }),
  leakBox: (severity) => ({ backgroundColor: severity === 'high' ? 'rgba(239,68,68,0.1)' : 'rgba(245,158,11,0.1)', border: `1px solid ${severity === 'high' ? COLORS.danger : COLORS.warning}`, borderRadius: '12px', padding: '16px 20px', marginBottom: '12px' }),
  leakTitle: (severity) => ({ fontSize: '13px', fontWeight: '600', color: severity === 'high' ? COLORS.danger : COLORS.warning, textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '4px' }),
  leakAmount: { fontSize: '24px', fontWeight: '700', color: COLORS.text },
  leakDesc: { fontSize: '13px', color: COLORS.textMuted, marginTop: '4px' },
  totalBox: { backgroundColor: 'rgba(139,92,246,0.15)', border: `2px solid ${COLORS.primary}`, borderRadius: '14px', padding: '24px', textAlign: 'center', marginBottom: '24px' },
  totalLabel: { fontSize: '14px', color: COLORS.primary, fontWeight: '600', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '1px' },
  totalAmount: { fontSize: '48px', fontWeight: '800', color: COLORS.text, lineHeight: '1' },
  totalSub: { fontSize: '14px', color: COLORS.textMuted, marginTop: '8px' },
  aiBox: { backgroundColor: '#0f0f1a', border: `1px solid ${COLORS.primary}`, borderRadius: '12px', padding: '20px', marginBottom: '20px' },
  aiLabel: { fontSize: '12px', color: COLORS.primary, fontWeight: '600', letterSpacing: '1px', marginBottom: '12px' },
  aiText: { fontSize: '14px', color: '#d1d5db', lineHeight: '1.7', whiteSpace: 'pre-wrap' },
  ctaBox: { backgroundColor: COLORS.card, border: `1px solid ${COLORS.cardBorder}`, borderRadius: '14px', padding: '28px', textAlign: 'center' },
  ctaTitle: { fontSize: '20px', fontWeight: '700', marginBottom: '8px' },
  ctaSub: { fontSize: '14px', color: COLORS.textMuted, marginBottom: '20px' },
  stepIndicator: { fontSize: '13px', color: COLORS.textMuted, textAlign: 'center', marginBottom: '20px' },
};

function Loader({ message }) {
  const [dots, setDots] = useState('');
  useEffect(() => {
    const interval = setInterval(() => {
      setDots(d => d.length >= 3 ? '' : d + '.');
    }, 500);
    return () => clearInterval(interval);
  }, []);
  return (
    <div style={{ textAlign: 'center', padding: '40px 20px' }}>
      <div style={{ width: '48px', height: '48px', border: `3px solid ${COLORS.cardBorder}`, borderTop: `3px solid ${COLORS.primary}`, borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto 20px' }} />
      <p style={{ color: COLORS.textMuted, fontSize: '15px' }}>{message}{dots}</p>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

function formatCurrency(n) {
  if (n >= 1000000) return `$${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `$${(n / 1000).toFixed(0)}K`;
  return `$${n.toLocaleString()}`;
}

const BUSINESS_TYPES = [
  'Health & Life Insurance Agent',
  'MedSpa / Aesthetic Clinic',
  'Dental Practice',
  'Chiropractic / Physical Therapy',
  'Real Estate Agent / Broker',
  'Law Firm',
  'Financial Advisor',
  'Home Services (Plumbing, HVAC, etc.)',
  'Coaching
