import Link from 'next/link';
import Image from 'next/image';

export const metadata = { title: 'Bamboo Flooring — iHome Flooring' };

export default function Bamboo() {
  return (
    <>
      <section className="section wrap">
        <span className="eyebrow">Sustainable choice</span>
        <h1 className="font-display text-5xl font-bold mt-4">Bamboo</h1>
        <p className="lead mt-6">Strong, sustainable and distinctively grained — the eco choice.</p>
      </section>
      <section className="section wrap">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="relative h-80">
            <Image src="/assets/design/img-15.jpg" alt="Bamboo flooring" fill className="object-cover" />
          </div>
          <div>
            <h2 className="font-display text-3xl font-bold mb-4">Product details</h2>
            <p className="text-muted mb-6">
              Our bamboo boards are Janka-rated harder than most hardwoods, beautifully grained and available in strand-woven or traditional profiles.
            </p>
            <table className="w-full text-sm">
              <tbody>
                <tr className="border-b border-line">
                  <td className="py-3 font-bold">Material</td>
                  <td className="py-3">Eco-certified bamboo</td>
                </tr>
                <tr className="border-b border-line">
                  <td className="py-3 font-bold">Hardness</td>
                  <td className="py-3">Janka 1600+ (harder than most hardwoods)</td>
                </tr>
                <tr className="border-b border-line">
                  <td className="py-3 font-bold">Profiles</td>
                  <td className="py-3">Strand-woven or traditional</td>
                </tr>
                <tr>
                  <td className="py-3 font-bold">Warranty</td>
                  <td className="py-3">Up to 25 years</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section className="section wrap">
        <h2 className="font-display text-3xl font-bold mb-8">Ready to install bamboo?</h2>
        <Link href="/contact" className="btn btn-primary" style={{ background: 'var(--gold)', color: 'var(--ink)' }}>
          Book a free measure →
        </Link>
      </section>
    </>
  );
}
