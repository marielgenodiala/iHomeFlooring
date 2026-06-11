import Link from 'next/link';
import Image from 'next/image';

export const metadata = {
  title: 'Products — iHome Flooring Sydney',
  description: 'Browse timber, hybrid, laminate and bamboo flooring ranges.',
};

export default function Products() {
  const ranges = [
    { num: '01', title: 'Timber', href: '/products/timber', img: '/assets/design/img-1.jpg', desc: 'Solid hardwood and engineered oak.' },
    { num: '02', title: 'Hybrid', href: '/products/hybrid', img: '/assets/design/img-13.jpg', desc: '100% waterproof and durable.' },
    { num: '03', title: 'Laminate', href: '/products/laminate', img: '/assets/design/img-14.jpg', desc: 'Timber look at great value.' },
    { num: '04', title: 'Bamboo', href: '/products/bamboo', img: '/assets/design/img-15.jpg', desc: 'Sustainable and hardwearing.' },
  ];

  return (
    <>
      <section className="section wrap">
        <span className="eyebrow">Our collections</span>
        <h1 className="font-display text-5xl font-bold mt-4">Four ranges. Endless character.</h1>
        <p className="lead mt-6">
          From the natural warmth of engineered timber to the modern durability of hybrid — every floor we
          supply is chosen for quality, and installed by our own craftsmen.
        </p>
      </section>

      <section className="section wrap">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ranges.map((range) => (
            <Link
              key={range.num}
              href={range.href}
              className="bg-paper rounded-none overflow-hidden hover:shadow-lg transition group"
            >
              <div className="relative h-48">
                <Image src={range.img} alt={range.title} fill className="object-cover group-hover:scale-105 transition" />
              </div>
              <div className="p-6">
                <div className="text-xs font-bold uppercase text-gold tracking-wider">{range.num} · {range.title}</div>
                <h3 className="font-display text-2xl font-bold mt-2">{range.title}</h3>
                <p className="text-sm text-muted mt-2">{range.desc}</p>
                <span className="text-ink font-bold mt-4 inline-flex gap-1 group-hover:text-gold transition">
                  Explore →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section on-dark">
        <div className="wrap">
          <span className="eyebrow justify-center text-gold mb-6 block">Every product we sell</span>
          <h2 className="font-display text-4xl font-bold text-center text-paper mb-12">Chosen for quality. Installed by experts.</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { title: 'Vetted suppliers', desc: 'Only brands that pass our quality standards.' },
              { title: 'Samples to try at home', desc: 'See boards in your actual light before committing.' },
              { title: 'In-house installation', desc: 'Every product installed by our own trained craftsmen.' },
              { title: 'Up to 25yr warranty', desc: 'Manufacturer and workmanship warranties on every floor.' },
            ].map((item) => (
              <div key={item.title} className="text-center">
                <h4 className="font-display text-lg font-bold text-paper mb-2">{item.title}</h4>
                <p className="text-cream/80 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section wrap">
        <h2 className="font-display text-4xl font-bold mb-8">Common questions</h2>
        <div className="max-w-2xl space-y-4">
          {[
            { q: 'Which flooring type is right for my home?', a: 'Hybrid is the most versatile. Timber brings character. Laminate is budget-smart. Book a free measure for personalized advice.' },
            { q: 'Do you supply and install?', a: 'Both. We supply and install from our ranges, or install boards you source elsewhere.' },
            { q: 'How do I get a quote?', a: 'Book a free in-home measure via contact.html or call 02 9789 6686.' },
            { q: 'How long does installation take?', a: 'A typical 3-bedroom home takes 1–3 days depending on the floor area and product.' },
          ].map((item, idx) => (
            <details key={idx} className="border-b border-line pb-4">
              <summary className="font-bold cursor-pointer py-2 hover:text-gold transition">
                {item.q}
              </summary>
              <p className="text-muted mt-4">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="section wrap">
        <h2 className="font-display text-4xl font-bold mb-6">Not sure which floor is right for you?</h2>
        <p className="text-muted max-w-xs mb-8">
          Book a free in-home measure — our specialists will assess your space and guide you to the perfect choice.
        </p>
        <div className="flex gap-4 flex-wrap">
          <Link href="/contact" className="btn btn-primary" style={{ background: 'var(--ink)', color: 'white' }}>
            Book free measure →
          </Link>
          <Link href="/about" className="btn btn-ghost">
            About us
          </Link>
        </div>
      </section>
    </>
  );
}
