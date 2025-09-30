import { Badge } from "@/components/ui/badge";
import yamilaProfessional from "@/assets/yamila-professional.png";

const certifications = [
  "ISO 27001 Certified",
  "Microsoft Gold Partner", 
  "AWS Advanced Partner",
  "Cisco Premier Partner",
  "CompTIA Authorized",
  "ITIL Certified"
];

export const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Empowering Businesses Through <span className="text-primary">Technology</span>
              </h2>
              
              <div className="space-y-4 text-tech-gray leading-relaxed">
                <p>
                  With over a decade of experience in the IT industry, we specialize in transforming businesses through strategic technology implementation. Our comprehensive approach combines cutting-edge solutions with proven methodologies to deliver measurable results.
                </p>
                
                <p>
                  From cybersecurity and AI integration to complete digital transformation, we partner with organizations of all sizes to navigate the complexities of modern technology and achieve sustainable growth.
                </p>
                
                <p>
                  At Yamila, we understand the unique challenges faced across the continent—from infrastructure gaps to accessibility concerns. We are committed to addressing these realities by delivering scalable, cost-effective tech solutions tailored to Africa's diverse needs. Yamila is industry-agnostic, meaning that we focus on making technology accessible and effective for everyone, regardless of their field or location.
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-4">Certifications & Partnerships</h3>
              <div className="flex flex-wrap gap-2">
                {certifications.map((cert) => (
                  <Badge key={cert} variant="secondary" className="px-3 py-1">
                    {cert}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          <div className="relative">
            <img
              src={yamilaProfessional}
              alt="Yamila Technologies professional"
              className="w-full rounded-2xl tech-shadow"
            />
          </div>
        </div>
      </div>
    </section>
  );
};