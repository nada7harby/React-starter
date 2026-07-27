export default {
  title: 'Design System/Tokens',
  parameters: { layout: 'padded' },
};

const colorTokens = [
  '--color-primary',
  '--color-secondary',
  '--background',
  '--surface',
  '--surface-muted',
  '--border',
  '--success',
  '--warning',
  '--danger',
  '--info',
  '--neutral',
];

const spacingTokens = ['--space-1', '--space-2', '--space-3', '--space-4', '--space-6', '--space-8', '--space-10', '--space-12', '--space-16'];
const radiusTokens = ['--radius-sm', '--radius-md', '--radius-lg', '--radius-xl', '--radius-full'];
const shadowTokens = ['--shadow-sm', '--shadow-md', '--shadow-lg', '--shadow-xl'];

function Swatch({ token }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
      <div
        style={{
          width: 48,
          height: 48,
          borderRadius: 8,
          background: `var(${token})`,
          border: '1px solid var(--border)',
          flexShrink: 0,
        }}
      />
      <code>{token}</code>
    </div>
  );
}

export const Colors = {
  render: () => (
    <div>
      <h2>Color tokens</h2>
      {colorTokens.map((t) => (
        <Swatch key={t} token={t} />
      ))}
    </div>
  ),
};

export const Spacing = {
  render: () => (
    <div>
      <h2>Spacing scale</h2>
      {spacingTokens.map((t) => (
        <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
          <div style={{ width: `var(${t})`, height: 16, background: 'var(--color-primary)' }} />
          <code>{t}</code>
        </div>
      ))}
    </div>
  ),
};

export const Radii = {
  render: () => (
    <div style={{ display: 'flex', gap: 16 }}>
      {radiusTokens.map((t) => (
        <div key={t} style={{ textAlign: 'center' }}>
          <div style={{ width: 64, height: 64, background: 'var(--color-primary-muted)', borderRadius: `var(${t})` }} />
          <code>{t}</code>
        </div>
      ))}
    </div>
  ),
};

export const Shadows = {
  render: () => (
    <div style={{ display: 'flex', gap: 24, padding: 24 }}>
      {shadowTokens.map((t) => (
        <div key={t} style={{ textAlign: 'center' }}>
          <div style={{ width: 96, height: 64, background: 'var(--surface)', boxShadow: `var(${t})`, borderRadius: 8 }} />
          <code>{t}</code>
        </div>
      ))}
    </div>
  ),
};

export const Typography = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      {['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl'].map((size) => (
        <p key={size} style={{ fontSize: `var(--font-size-${size})`, margin: 0 }}>
          Font size {size} — The quick brown fox
        </p>
      ))}
    </div>
  ),
};
