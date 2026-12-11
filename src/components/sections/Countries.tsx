import Image from "next/image";
import { countries } from "@/content/home";
import { SectionHeading } from "@/components/ui/SectionHeading";

const FLAGS = [
  { src: "/design/flag-usa.png", alt: "USA flag" },
  { src: "/design/flag-india.png", alt: "India flag" },
  { src: "/design/flag-bd.png", alt: "Bangladesh flag" },
  { src: "/design/flag-uk.svg", alt: "UK flag" },
];

export function Countries() {
  return (
    <section className="countries section radial-bg" id="countries" data-qa="countries" style={{background: 'radial-gradient(circle at center, rgba(255,138,61,0.08) 0%, rgba(255,138,61,0) 100%)'}}>
      <div className="container-page countries__inner">
        <SectionHeading
          tag="SMM Panel Provider"
          title="Best SMM Panel Provider By Countries"
          description="The best SMM panel provider by country varies based on specific needs and preferences, but several stand out in key regions"
          align="center"
          titleWidth={620}
          descWidth={720}
        />
        <div className="countries__layout">
          <div className="countries__col countries__col--left">
            <article className="country-card">
              <h3>{countries[0].title}</h3>
              <p>{countries[0].body}</p>
            </article>
            <article className="country-card">
              <h3>{countries[3].title}</h3>
              <p>{countries[3].body}</p>
            </article>
          </div>

          <div className="countries__center" aria-hidden="true">
            <div className="countries__network">
              <span className="countries__node countries__node--1" />
              <span className="countries__node countries__node--2" />
              <span className="countries__node countries__node--3" />
              <span className="countries__node countries__node--4" />
              <span className="countries__line countries__line--v" />
              <span className="countries__line countries__line--h1" />
              <span className="countries__line countries__line--h2" />
              <span className="countries__line countries__line--h3" />
              <span className="countries__line countries__line--h4" />
            </div>
          </div>

          <div className="countries__col countries__col--right">
            <article className="country-card country-card--right">
              <h3>{countries[1].title}</h3>
              <p>{countries[1].body}</p>
            </article>
            <article className="country-card country-card--right">
              <h3>{countries[2].title}</h3>
              <p>{countries[2].body}</p>
            </article>
          </div>
        </div>

        <div className="countries__summary">
          <p>These providers excel in their respective countries by offering tailored solutions, understanding local dynamics, and delivering results that meet the unique needs of businesses and individuals in the UK, USA, India, and Bangladesh.</p>
          <div className="countries__flags">
            {FLAGS.map((flag) => (
              <div className="countries__flag" key={flag.alt}>
                <Image src={flag.src} alt={flag.alt} width={100} height={58} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

