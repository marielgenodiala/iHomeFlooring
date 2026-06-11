import Link from 'next/link';
import Image from 'next/image';

export const metadata = { title: 'Engineered Timber Flooring — iHome Flooring' };

const products = [
  {
    name: 'Acorn Brown',
    image: '/assets/products/acorn-brown.jpg',
    desc: 'A warm, rich brown in a compact 600 mm plank — perfect for detailed spaces and feature installations. Prime-grade with a brushed UV lacquer finish and tongue-and-groove jointing for a seamless fit.',
    specs: [
      ['Timber Grade', 'Prime'],
      ['Dimension', '600 × 120 × 15 mm'],
      ['Top Layer', '3 mm'],
      ['Surface Finish', 'Brushed UV Lacquer'],
      ['Edges', '4 Sided Micro Bevel'],
      ['Joining System', 'Tongue and Groove'],
      ['Moisture Content', '8–12%'],
      ['Installation', 'Direct Stick'],
      ['Slip Resistance', 'P3'],
      ['Pack Size', '1.152 m² · 16 boards · 11 kg'],
    ],
  },
  {
    name: 'Antique Brown',
    image: '/assets/products/antique-brown.jpg',
    desc: 'Long 1900 mm planks in a natural-grade brown, delivering the character and variation that makes engineered timber so compelling. Suits both floating and direct-stick installation.',
    specs: [
      ['Timber Grade', 'Natural'],
      ['Dimension', '1900 × 190 × 14 mm'],
      ['Top Layer', '2 mm'],
      ['Surface Finish', 'Brushed UV Lacquer'],
      ['Edges', '4 Sided Micro Bevel'],
      ['Joining System', 'Tongue and Groove'],
      ['Moisture Content', '8–12%'],
      ['Installation', 'Floating / Direct Stick'],
      ['Slip Resistance', 'P3'],
      ['Pack Size', '2.166 m² · 6 boards · 20.5 kg'],
    ],
  },
  {
    name: 'Antique White',
    image: '/assets/products/antique-white.jpg',
    desc: 'Brushed white finish on prime-grade engineered boards for a light, airy aesthetic. Wide planks and a 3 mm wear layer deliver the look of solid timber with greater dimensional stability.',
    specs: [
      ['Timber Grade', 'Prime'],
      ['Dimension', '1900 × 190 × 15 mm'],
      ['Top Layer', '3 mm'],
      ['Surface Finish', 'Brushed UV Lacquer'],
      ['Edges', '4 Sided Micro Bevel'],
      ['Joining System', 'Tongue and Groove'],
      ['Moisture Content', '8–12%'],
      ['Installation', 'Floating / Direct Stick'],
      ['Slip Resistance', 'P3'],
      ['Pack Size', '1.805 m² · 5 boards · 18.2 kg'],
    ],
  },
];

export default function Timber() {
  return (
    <>
      <section className="page-hero wrap">
        <nav className="breadcrumb">
          <Link href="/">Home</Link>
          <span className="sep">→</span>
          <Link href="/products">Products</Link>
          <span className="sep">→</span>
          <span>Timber</span>
        </nav>
        <span className="eyebrow">Natural warmth</span>
        <h1 style={{ marginTop: '20px' }}>Engineered Timber Flooring</h1>
        <p className="lead">Premium engineered boards with real hardwood wear layers — the warmth and beauty of solid timber with superior stability.</p>
      </section>

      {products.map((p, i) => (
        <section key={p.name} className={`section${i % 2 === 1 ? ' on-cream' : ''}`}>
          <div className="wrap">
            <div className="split" style={{ alignItems: 'start' }}>
              <div style={{ order: i % 2 === 1 ? 2 : 0 }}>
                <div style={{ position: 'relative', height: 'clamp(320px,42vh,520px)', overflow: 'hidden' }}>
                  <Image src={p.image} alt={p.name} fill className="object-cover" />
                </div>
              </div>
              <div style={{ order: i % 2 === 1 ? 1 : 0 }}>
                <h2 style={{ fontSize: 'clamp(1.8rem,3.2vw,2.8rem)' }}>{p.name}</h2>
                <p className="lead" style={{ marginTop: '16px', marginBottom: '28px' }}>{p.desc}</p>
                <table style={{ width: '100%', fontSize: '0.93rem', borderCollapse: 'collapse' }}>
                  <tbody>
                    {p.specs.map(([label, value]) => (
                      <tr key={label} style={{ borderBottom: '1px solid var(--line)' }}>
                        <td style={{ padding: '11px 0', fontWeight: 700, width: '44%', color: 'var(--ink)', fontFamily: 'var(--display)' }}>{label}</td>
                        <td style={{ padding: '11px 0', color: 'var(--muted)' }}>{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="muted" style={{ fontSize: '0.83rem', marginTop: '18px', lineHeight: 1.5 }}>
                  Made from natural materials — individual pieces may vary in colour, texture and naturally occurring features. Sample colours are indicative only.
                </p>
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="cta-band">
        <div className="wrap">
          <h2>Ready to explore engineered timber?</h2>
          <div className="cta-r">
            <p style={{ margin: 0, maxWidth: '40ch', fontWeight: 500 }}>Book a free in-home measure and we&apos;ll help you choose the right grain, finish and format for your home.</p>
            <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
              <Link className="btn btn-primary" href="/contact">Book free measure <span className="arr">→</span></Link>
              <a className="btn btn-ghost" href="tel:0297896686">02 9789 6686</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
