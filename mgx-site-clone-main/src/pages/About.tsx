import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Users, Target, Award, TrendingUp, Shield, Lightbulb } from 'lucide-react';
import heroTech from "@/assets/hero-tech.jpg";
import yamilaProfessional from "@/assets/yamila-professional.png";
import cybersecurity from "@/assets/cybersecurity.jpg";
import aiIntegration from "@/assets/ai-integration.jpg";

const About = () => {
  const values = [
    {
      icon: <Target className="w-8 h-8 text-primary" />,
      title: "Innovation",
      description: "Continuously pushing the boundaries of technology to deliver cutting-edge solutions."
    },
    {
      icon: <Users className="w-8 h-8 text-primary" />,
      title: "Inclusivity",
      description: "Committed to diversity and creating opportunities for underrepresented groups in technology."
    },
    {
      icon: <Award className="w-8 h-8 text-primary" />,
      title: "Excellence",
      description: "Delivering exceptional quality and service that exceeds client expectations."
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-primary" />,
      title: "Growth",
      description: "Fostering sustainable growth for our clients, partners, and communities."
    }
  ];

  const achievements = [
    "100% African Directorship",
    "Level 1 BEE QSE Rating",
    "ISO 27001 Certified",
    "Microsoft Gold Partner",
    "AWS Advanced Partner",
    "Cisco Premier Partner"
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-16">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-primary/90 to-purple-900 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-black/20" />
          <div className="container mx-auto px-4 relative">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                Transforming Africa Through Technology
              </h1>
              <p className="text-xl md:text-2xl text-primary-foreground/90 leading-relaxed">
                We believe in advancing business development using technology as a catalyst for sustainable growth and innovation.
              </p>
            </div>
          </div>
        </section>

        {/* Company Background */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
              <div>
                <h2 className="text-4xl font-bold mb-6">Company Background</h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Yamila Technologies is a unique, 100% black women-owned information technology company. Our commitment to delivering innovative,
                    inclusive digital solutions sets us apart. We aim to help businesses and communities thrive in rapidly evolving
                    world. Our services extend across the continent and beyond, driven by a bold vision: to connect Africa to the future -
                    and the world - through the power of technology.
                  </p>
                  <p>
                    At Yamila, we understand the unique challenges faced
                    across the continent—from infrastructure gaps to
                    accessibility concerns. We are committed to addressing
                    these realities by delivering scalable, cost-effective tech
                    solutions tailored to Africa's diverse needs. Yamila is
                    industry-agnostic, meaning that we focus on making
                    technology accessible and effective for everyone,
                    regardless of their field or location.
                  </p>
                  <p>
                    At Yamila, we firmly believe in Africa's limitless
                    potential—and that technology can be a bridge to
                    economic empowerment, education, and global
                    connection. We invest in local talent development and
                    mentor young professionals in STEM to build a digitally
                    confident continent. Yamila is more than just a tech
                    firm—we are a symbol of representation, resilience, and
                    reimagined possibility.
                  </p>
                </div>
              </div>
              <div className="relative">
                <img
                  src={heroTech}
                  alt="Technology Infrastructure"
                  className="rounded-lg shadow-xl"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent rounded-lg" />
              </div>
            </div>

            {/* Vision, Mission, Values */}
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              <Card className="p-8 bg-gradient-to-br from-primary/5 to-purple-50 border-0 shadow-lg">
                <CardContent className="text-center space-y-4">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto">
                    <Target className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-2xl font-bold">Vision</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    To be a catalyst in digital transformation, empowering
                    businesses through cutting-edge technology, cloud
                    solutions, and AI-driven innovation. We envision a future
                    where enterprises seamlessly leverage emerging
                    technologies to drive growth, enhance efficiency, and
                    create lasting impact in the digital economy.
                  </p>
                </CardContent>
              </Card>

              <Card className="p-8 bg-gradient-to-br from-purple-50 to-primary/5 border-0 shadow-lg">
                <CardContent className="text-center space-y-4">
                  <div className="w-16 h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto">
                    <Lightbulb className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold">Mission</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    At Yamila, we are committed to being a preferred
                    technology partner, driving business growth through
                    transformative digital solutions. By leveraging emerging
                    technologies such as cloud computing and artificial
                    intelligence, we empower enterprises to unlock new
                    opportunities, optimise efficiency, and accelerate their
                    success in the digital age.
                  </p>
                </CardContent>
              </Card>

              <Card className="p-8 bg-gradient-to-br from-primary/5 to-purple-50 border-0 shadow-lg">
                <CardContent className="text-center space-y-4">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto">
                    <Users className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-2xl font-bold">Ownership</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    100% black women owned company committed to empowering local talent and driving continental technological advancement.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="py-20 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-6">Our Core Values</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                The principles that guide our work and define our commitment to excellence
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <Card key={index} className="p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-2">
                  <CardContent className="text-center space-y-4">
                    <div className="flex justify-center">
                      {value.icon}
                    </div>
                    <h3 className="text-xl font-bold">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Leadership Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-6">Leadership</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Meet the visionary leaders driving Africa's digital transformation
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* CEO Profile */}
              <Card className="p-8 hover:shadow-xl transition-all duration-300">
                <CardContent className="text-center space-y-4">
                  <img
                    src={yamilaProfessional}
                    alt="Busisiwe Mbatha"
                    className="w-32 h-32 rounded-full mx-auto object-cover"
                  />
                  <div>
                    <h3 className="text-xl font-bold">Busisiwe Mbatha</h3>
                  </div>
                </CardContent>
              </Card>

              {/* CTO Profile */}
              <Card className="p-8 hover:shadow-xl transition-all duration-300">
                <CardContent className="text-center space-y-4">
                  <img
                    src={cybersecurity}
                    alt="Fikile Manyike"
                    className="w-32 h-32 rounded-full mx-auto object-cover"
                  />
                  <div>
                    <h3 className="text-xl font-bold">Fikile Manyike</h3>
                  </div>
                </CardContent>
              </Card>

              {/* Head of Operations */}
              <Card className="p-8 hover:shadow-xl transition-all duration-300">
                <CardContent className="text-center space-y-4">
                  <img
                    src={aiIntegration}
                    alt="Nxalati Shirilele"
                    className="w-32 h-32 rounded-full mx-auto object-cover"
                  />
                  <div>
                    <h3 className="text-xl font-bold">Nxalati Shirilele</h3>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Achievements & Credentials */}
        <section className="py-20 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Employment Equity & Skills Development */}
              <div>
                <h2 className="text-3xl font-bold mb-6">Our Commitment</h2>
                
                <Card className="p-6 mb-6 bg-gradient-to-br from-primary/5 to-purple-50 border-0">
                  <CardContent className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <Users className="w-6 h-6 text-primary" />
                      <h3 className="text-xl font-bold">Employment Equity</h3>
                    </div>
                    <p className="text-muted-foreground">
                      We are passionate about the development of young people, women, and people with 
                      disabilities. Our staff complement is representative of this belief, and we believe 
                      in giving everyone a fair chance to excel in technology.
                    </p>
                  </CardContent>
                </Card>

                <Card className="p-6 bg-gradient-to-br from-purple-50 to-primary/5 border-0">
                  <CardContent className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <TrendingUp className="w-6 h-6 text-purple-500" />
                      <h3 className="text-xl font-bold">Skills Development</h3>
                    </div>
                    <p className="text-muted-foreground">
                      We provide our staff with comprehensive opportunities to upskill and develop 
                      themselves. Our open policy encourages team members to learn various aspects 
                      of the business and advance their careers.
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* BEE Credentials & Achievements */}
              <div>
                <h2 className="text-3xl font-bold mb-6">Credentials & Achievements</h2>
                
                <Card className="p-6 mb-6 bg-background border-0 shadow-lg">
                  <CardContent className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <Shield className="w-6 h-6 text-primary" />
                      <h3 className="text-xl font-bold">BEE Credentials</h3>
                    </div>
                    <p className="text-muted-foreground mb-3">
                      Yamila Technologies is 100% black women owned. We fully subscribe to the ICT BEE Charter and maintain a Level 1 BEE QSE Rating.
                    </p>
                    
                    <div className="grid grid-cols-2 gap-3">
                      {achievements.map((achievement, index) => (
                        <Badge 
                          key={index} 
                          variant="secondary" 
                          className="text-sm py-2 px-3"
                        >
                          {achievement}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
};

export default About;
