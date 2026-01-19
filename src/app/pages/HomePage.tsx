import { Link } from 'react-router-dom';
import { ServiceCard } from '@/app/components/ServiceCard';
import { 
  Laptop, 
  Monitor, 
  Network, 
  Wifi, 
  HeadphonesIcon,
  CheckCircle,
  Clock,
  Shield,
  Users,
  Building2,
  Briefcase,
  Coffee,
  ArrowRight
} from 'lucide-react';

export function HomePage() {
  const services = [
    {
      icon: Laptop,
      title: 'Laptop Rental',
      description: 'High-performance laptops for your team, available for short-term or long-term rental with flexible plans.',
    },
    {
      icon: Monitor,
      title: 'Desktop Rental',
      description: 'Powerful desktop workstations tailored to your business needs with latest hardware configurations.',
    },
    {
      icon: Building2,
      title: 'Office IT Setup',
      description: 'Complete office IT infrastructure setup including hardware, software, and network configuration.',
    },
    {
      icon: Network,
      title: 'LAN & Network Installation',
      description: 'Professional LAN setup and network installation for seamless connectivity across your office.',
    },
    {
      icon: HeadphonesIcon,
      title: 'IT Support & Maintenance',
      description: '24/7 dedicated support and maintenance services to keep your IT infrastructure running smoothly.',
    },
  ];

  const benefits = [
    {
      icon: Clock,
      title: 'Fast Deployment',
      description: 'Get your IT infrastructure up and running within 24-48 hours.',
    },
    {
      icon: CheckCircle,
      title: 'Flexible Plans',
      description: 'Choose from daily, monthly, or annual rental plans that fit your budget.',
    },
    {
      icon: Shield,
      title: 'Reliable Hardware',
      description: 'Enterprise-grade equipment from top brands with guaranteed performance.',
    },
    {
      icon: Users,
      title: 'Dedicated Support',
      description: 'Expert technical support team available whenever you need assistance.',
    },
  ];

  const steps = [
    {
      number: '01',
      title: 'Requirement Analysis',
      description: 'We understand your business needs and technical requirements.',
    },
    {
      number: '02',
      title: 'Planning & Selection',
      description: 'We recommend the best solutions and create a customized plan.',
    },
    {
      number: '03',
      title: 'Installation & Setup',
      description: 'Our experts handle complete installation and configuration.',
    },
    {
      number: '04',
      title: 'Ongoing Support',
      description: 'Continuous maintenance and support throughout the rental period.',
    },
  ];

  const industries = [
    { icon: Briefcase, name: 'Startups', description: 'Scale fast without heavy upfront costs' },
    { icon: Building2, name: 'Corporate Offices', description: 'Enterprise solutions for growing teams' },
    { icon: Coffee, name: 'Co-working Spaces', description: 'Flexible IT for shared workspaces' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-white py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl mb-6 text-gray-900">
              Complete IT Infrastructure & Device Rental Solutions
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Power your business with enterprise-grade IT equipment and professional infrastructure services. 
              From laptops to complete office setups, we've got you covered.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/contact"
                className="bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-colors text-center inline-flex items-center justify-center gap-2"
              >
                Request a Quote
                <ArrowRight size={20} />
              </Link>
              <Link
                to="/contact"
                className="bg-white text-blue-600 border-2 border-blue-600 px-8 py-4 rounded-lg hover:bg-blue-50 transition-colors text-center"
              >
                Talk to an Expert
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4 text-gray-900">Our Services</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive IT solutions designed to support your business growth
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4 text-gray-900">Why Choose Us</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We deliver excellence through quality equipment, flexible terms, and exceptional service
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="text-center">
                <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <benefit.icon className="text-white" size={32} />
                </div>
                <h3 className="text-xl mb-3 text-gray-900">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4 text-gray-900">How It Works</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our streamlined process ensures you get the right solution quickly
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={step.number} className="relative">
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-blue-200 -translate-x-1/2" />
                )}
                <div className="bg-white p-6 rounded-lg border-2 border-blue-100 relative z-10">
                  <div className="text-5xl text-blue-600 mb-4 opacity-20">{step.number}</div>
                  <h3 className="text-xl mb-3 text-gray-900">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Served Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4 text-gray-900">Industries We Serve</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Trusted by businesses across various sectors
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {industries.map((industry) => (
              <div key={industry.name} className="bg-white p-8 rounded-lg shadow-md text-center">
                <div className="bg-blue-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <industry.icon className="text-blue-600" size={36} />
                </div>
                <h3 className="text-2xl mb-3 text-gray-900">{industry.name}</h3>
                <p className="text-gray-600">{industry.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl mb-6 text-white">Ready to Get Started?</h2>
          <p className="text-xl text-blue-100 mb-8">
            Let's discuss your IT requirements and create a customized solution for your business
          </p>
          <Link
            to="/contact"
            className="bg-white text-blue-600 px-8 py-4 rounded-lg hover:bg-blue-50 transition-colors inline-flex items-center gap-2"
          >
            Request a Quote
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
}
