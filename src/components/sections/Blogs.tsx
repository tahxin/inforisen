import Image from "next/image";
import { blogs } from "@/content/home";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M4.5 11.5L11.5 4.5M5.5 4.5H11.5V10.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function Blogs() {
  return (
    <section className="blogs section" id="blog" data-qa="blogs">
      <div className="container-page blogs__inner">
        <SectionHeading
          tag="Our Blogs"
          title="Recently Posted Blog"
          description="This section addresses frequently asked questions to help you better understand our services, timelines, and how we deliver consistent, high-quality results."
          align="center"
          titleWidth={420}
          descWidth={619}
        />
        <div className="blogs__grid">
          {blogs.map((post) => (
            <article className="blog-card" key={post.title}>
              <div className="blog-card__image">
                <Image src={post.image} alt="" fill sizes="(max-width: 768px) 100vw, 446px" />
              </div>
              <div className="blog-card__body">
                <div className="blog-card__meta">
                  <p className="blog-card__date">{post.date}</p>
                  <h3 className="blog-card__title">{post.title}</h3>
                  <p className="blog-card__excerpt">{post.excerpt}</p>
                </div>
                <a className="blog-card__link" href="#blog">
                  <span>Read More</span>
                  <Arrow />
                </a>
              </div>
            </article>
          ))}
        </div>
        <Button href="#blog" icon={<Arrow />}>View Our All Blog Post</Button>
      </div>
    </section>
  );
}
