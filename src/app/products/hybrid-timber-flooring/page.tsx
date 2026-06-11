import Link from 'next/link';
import Image from 'next/image';

export const metadata = { title: 'Hybrid Timber Flooring — iHome Flooring' };

const products = [
  {
    name: 'Aged Grey Oak',
    code: 'TIRH897',
    image: '/assets/products/aged-grey-oak.jpg',
    desc: 'Titan Hybrid Home is a rigid core vinyl floor in a classic-sized plank, ideal for smaller homes, apartment living or rental properties. Fully waterproof with integrated acoustic underlay — install in all rooms over any flat surface.',
    specs: [
      ['Product Code', 'TIRH897'],
      ['Brand', 'Titan'],
      ['Colour', 'Aged Grey Oak (Grey)'],
      ['Finish', 'Matt'],
      ['Size', '1220 × 180 mm'],
      ['Thickness', '5 mm'],
      ['Pack Size', '2.196 m² · 10 planks · 20 kg'],
      ['Wear Class', '32 (EN13329)'],
      ['Warranty', '15 Years domestic'],
    ],
  },
  {
    name: 'Aged Oak',
    code: null,
    image: '/assets/products/aged-oak.jpg',
    desc: 'Natural timber aesthetics with the performance of hybrid engineering. A licensed click system and built-in underlay make installation straightforward across all floor types.',
    specs: [
      ['Dimension', '1800 × 228 × 9 mm'],
      ['Top Layer', '0.5 mm'],
      ['Built-In Underlay', '2 mm'],
      ['Surface', 'UV Coating'],
      ['Joining System', 'Licensed Click System'],
      ['Slip Resistance', 'P4'],
      ['Acoustic Rating', "L'nT,w: 36 · FIIC 71 · AAAC 6 Star"],
      ['Pack Size', '1.6416 m² · 4 boards · 24 kg'],
    ],
  },
  {
    name: 'Almond White',
    code: null,
    image: '/assets/products/almond-white.jpg',
    desc: 'A bright, neutral tone that opens up any space. The wide plank format and UV coating surface deliver a premium look with practical hybrid durability throughout.',
    specs: [
      ['Dimension', '1500 × 230 × 8 mm'],
      ['Top Layer', '0.5 mm'],
      ['Built-In Underlay', '2 mm'],
      ['Surface', 'UV Coating'],
      ['Joining System', 'Licensed Click System'],
      ['Slip Resistance', 'P4'],
      ['Acoustic Rating', "L'nT,w: 42 · FIIC 65 · AAAC 5 Star"],
      ['Pack Size', '1.725 m² · 5 boards · 22 kg'],
    ],
  },
];

export default function Hybrid() {
  return (
    <>
      <section className="page-hero wrap">
        <nav className="breadcrumb">
          <Link href="/">Home</Link>
          <span className="sep">→</span>
          <Link href="/products">Products</Link>
          <span className="sep">→</span>
          <span>Hybrid</span>
        </nav>
        <span className="eyebrow">100% Waterproof</span>
        <h1 style={{ marginTop: '20px' }}>Hybrid Timber Flooring</h1>
        <p className="lead">Rigid core SPC construction with a timber-look wear layer — waterproof, scratch-resistant and built for family life.</p>
      </section>

      {products.map((p, i) => (
        <section key={p.name} className={`section${i % 2 === 1 ? ' on-cream' : ''}`}>
          <div className="wrap">
            <div className="split" style={{ alignItems: 'start' }}>
              <div className={`split-media${i % 2 === 1 ? ' order-last-desktop' : ''}`} style={{ order: i % 2 === 1 ? 2 : 0 }}>
                <div style={{ position: 'relative', height: 'clamp(320px,42vh,520px)', overflow: 'hidden' }}>
                  <Image src={p.image} alt={p.name} fill className="object-cover" />
                </div>
              </div>
              <div style={{ order: i % 2 === 1 ? 1 : 0 }}>
                {p.code && (
                  <span className="eyebrow" style={{ marginBottom: '14px' }}>{p.code}</span>
                )}
                <h2 style={{ marginTop: p.code ? '14px' : '0', fontSize: 'clamp(1.8rem,3.2vw,2.8rem)' }}>{p.name}</h2>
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
                  Made from natural materials — individual pieces may vary in colour and texture. Sample colours are indicative only.
                </p>
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="cta-band">
        <div className="wrap">
          <h2>Ready to install hybrid flooring?</h2>
          <div className="cta-r">
            <p style={{ margin: 0, maxWidth: '40ch', fontWeight: 500 }}>Book a free in-home measure and we&apos;ll help you choose the right colour and format for your space.</p>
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
