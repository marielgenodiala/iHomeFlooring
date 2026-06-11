import Link from 'next/link';
import Image from 'next/image';

export const metadata = { title: 'Laminate Timber Flooring — iHome Flooring' };

const products = [
  {
    name: 'Acacia Laminate Flooring',
    code: 'CXF00468',
    image: '/assets/products/acacia-laminate-flooring.jpg',
    desc: 'Clix Laminate is an ideal flooring choice for any family — durable, hygienic and low maintenance. Premium high-density panels with a nature-inspired Acacia design and a fresh matt finish. Certified low emission and environmentally friendly.',
    specs: [
      ['Product Code', 'CXF00468'],
      ['Brand', 'Clix'],
      ['Colour', 'Acacia (Neutral)'],
      ['Finish', 'Matt'],
      ['Size', '1261 × 192 mm'],
      ['Thickness', '7 mm'],
      ['Pack Size', '2.421 m² · 10 planks · 15.747 kg'],
      ['Bevel', 'None'],
      ['Wear Class', '32 (EN13329)'],
      ['Warranty', '15 Years domestic'],
    ],
  },
  {
    name: 'Authentic Oak Laminate Flooring',
    code: 'CXF00524',
    image: '/assets/products/authentic-oak-laminate-flooring.jpg',
    desc: 'Inspired by nature, the Authentic Oak Nature is rich in colour and complements both light and dark stylings. Achieve a classic oak look with flooring that is affordable, durable and easy to maintain.',
    specs: [
      ['Product Code', 'CXF00524'],
      ['Brand', 'Clix'],
      ['Colour', 'Authentic Oak Nature (Neutral)'],
      ['Finish', 'Matt'],
      ['Size', '1261 × 192 mm'],
      ['Thickness', '7 mm'],
      ['Pack Size', '2.421 m² · 10 planks · 15.747 kg'],
      ['Bevel', 'None'],
      ['Wear Class', '32 (EN13329)'],
      ['Warranty', '15 Years domestic'],
    ],
  },
  {
    name: 'Authentic Oak Light Grey',
    code: 'CXF00481',
    image: '/assets/products/authentic-oak-light-grey.jpg',
    desc: 'A smoky, ashen light grey shade that looks chic, understated and modern. Hygienic and easy to clean — the smooth matt surface resists dirt and bacteria, making it safe for the whole family.',
    specs: [
      ['Product Code', 'CXF00481'],
      ['Brand', 'Clix'],
      ['Colour', 'Authentic Oak Light Grey (Grey)'],
      ['Finish', 'Matt'],
      ['Size', '1261 × 192 mm'],
      ['Thickness', '7 mm'],
      ['Pack Size', '2.421 m² · 10 planks · 15.747 kg'],
      ['Bevel', 'None'],
      ['Wear Class', '32 (EN13329)'],
      ['Warranty', '15 Years domestic'],
    ],
  },
];

export default function Laminate() {
  return (
    <>
      <section className="page-hero wrap">
        <nav className="breadcrumb">
          <Link href="/">Home</Link>
          <span className="sep">→</span>
          <Link href="/products">Products</Link>
          <span className="sep">→</span>
          <span>Laminate</span>
        </nav>
        <span className="eyebrow">Smart value</span>
        <h1 style={{ marginTop: '20px' }}>Laminate Timber Flooring</h1>
        <p className="lead">The timber look for less — tough, low-maintenance boards that are hygienic, eco-certified and backed by a 15-year warranty.</p>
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
                <span className="eyebrow" style={{ marginBottom: '14px' }}>{p.code}</span>
                <h2 style={{ marginTop: '14px', fontSize: 'clamp(1.8rem,3.2vw,2.8rem)' }}>{p.name}</h2>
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
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="cta-band">
        <div className="wrap">
          <h2>Ready to install laminate flooring?</h2>
          <div className="cta-r">
            <p style={{ margin: 0, maxWidth: '40ch', fontWeight: 500 }}>Book a free in-home measure and we&apos;ll help you find the right colour for your space and budget.</p>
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
