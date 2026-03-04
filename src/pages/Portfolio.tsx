import Layout from "@/components/Layout";
import portfolio1 from "@/assets/1.jpg";
import portfolio2 from "@/assets/2.jpg";
import portfolio3 from "@/assets/3.jpg";
import portfolio4 from "@/assets/4.jpg";
import portfolio5 from "@/assets/5.jpg";
import portfolio6 from "@/assets/6.jpg";
import portfolio7 from "@/assets/7.jpg";
import portfolio8 from "@/assets/8.jpg";
import portfolio9 from "@/assets/9.jpg";
import portfolio10 from "@/assets/10.jpg";
import portfolio11 from "@/assets/11.jpg";
import portfolio12 from "@/assets/12.jpg";
import portfolio13 from "@/assets/13.jpg";
import portfolio14 from "@/assets/14.jpg";
import portfolio15 from "@/assets/15.jpg";
import portfolio16 from "@/assets/16.jpg";
import portfolio17 from "@/assets/17.jpg";
import portfolio18 from "@/assets/18.jpg";
import portfolio19 from "@/assets/19.jpg";
import portfolio20 from "@/assets/20.jpg";
import portfolio21 from "@/assets/21.jpg";
import portfolio22 from "@/assets/22.jpg";
import portfolio23 from "@/assets/23.jpg";
import portfolio24 from "@/assets/24.jpg";
import portfolio25 from "@/assets/25.jpg";

const projects = [
  portfolio1, portfolio2, portfolio3, portfolio4, portfolio5, portfolio6,
  portfolio7, portfolio8, portfolio9, portfolio10, portfolio11, portfolio12,
  portfolio13, portfolio14, portfolio15, portfolio16, portfolio17, portfolio18,
  portfolio19, portfolio20, portfolio21, portfolio22, portfolio23, portfolio24,
  portfolio25
];

const Portfolio = () => {
  return (
    <Layout>
      <section className="section-padding bg-primary">
        <div className="container mx-auto max-w-3xl text-center">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
            Our Portfolio
          </h1>
          <p className="text-primary-foreground/70 text-lg">
            Browse our completed projects and see the quality for yourself.
          </p>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {projects.map((img, i) => (
              <div key={i} className="overflow-hidden rounded-lg shadow-sm">
                <img
                  src={img}
                  alt={`Project ${i + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Portfolio;