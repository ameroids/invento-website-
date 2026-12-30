import './DiscoveringLiquids.css';

const img = (n: string) => `${import.meta.env.BASE_URL}discovering/${n}.jpg`;

const brands: [string, string, string][] = [
  ['thin-ol', 'THIN-OL', 'Pure M.T.O'],
  ['maroti-at-2000', 'Maroti AT-2000', 'Finishing Thinner'],
  ['sk-800', 'SK-800', 'All Pass Thinner'],
  ['shine-nc-ol', 'Shine NC-OL .pro', 'NC Thinner'],
  ['a1-super-coat', 'A1 Super Coat', 'French Polish, furniture polish'],
  ['apple-primer', 'Apple Primer Only', 'The Intelligent Primer'],
  ['dampfree', 'DampFree', 'Water Proofing Paint'],
  ['tara-shine', 'Tara Shine', 'Hi-Glossy Luxury Emulsion'],
  ['apple-delight', 'Apple Delight', 'Wall Primer'],
  ['strip-now', 'Strip Now', 'Paint Remover'],
  ['apple-ignite', 'Apple Ignite', 'Distemper'],
  ['apple-silvero', 'Apple Silvero', 'Aluminium Paint'],
  ['wood-coat', 'Wood Coat', 'Wood Coatings'],
];

const values = [
  ['Trust', 'Built over two decades of unwavering trust.'],
  ['Quality', 'Superior quality in every drop, every time.'],
  ['Innovation', 'Continuously innovating for a better tomorrow.'],
  ['Partnership', 'Growing together with our dealers and customers.'],
  ['Reliability', 'On-time delivery. Every order. Every promise.'],
  ['Commitment', 'Committed to create value for our people, partners & planet.'],
];

export default function DiscoveringLiquids() {
  return (
    <section className="dl" aria-labelledby="dl-title">
      <header className="dl-head">
        <h2 id="dl-title">Discovering liquids</h2>
        <p>…since 2002</p>
      </header>

      <h3 className="dl-sub">Our premium brands</h3>
      <ul className="dl-brands">
        {brands.map(([file, name, type]) => (
          <li key={file}>
            <img src={img(file)} alt={name} loading="lazy" />
            <span>{type}</span>
          </li>
        ))}
      </ul>

      <figure className="dl-basket">
        <img src={img('product-basket')} alt="The INVENTO product range: paints, primers, thinners, polishes and putty" loading="lazy" />
        <figcaption>
          <strong>Basket of Profit</strong>
          <span>Complete Solutions. Lasting Relationships.</span>
        </figcaption>
      </figure>

      <ul className="dl-values">
        {values.map(([t, d]) => (
          <li key={t}><h4>{t}</h4><p>{d}</p></li>
        ))}
      </ul>
    </section>
  );
}
