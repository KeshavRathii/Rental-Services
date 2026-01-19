import { Target, Eye, Award, Users, TrendingUp, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

export function AboutPage() {
  const values = [
    {
      icon: Shield,
      title: 'Reliability',
      description: 'We provide enterprise-grade equipment and services you can depend on for your critical business operations.',
    },
    {
      icon: TrendingUp,
      title: 'Scalability',
      description: 'Our solutions grow with your business, from startup to enterprise, adapting to your changing needs.',
    },
    {
      icon: Users,
      title: 'Customer Focus',
      description: 'Your success is our priority. We deliver personalized service and support tailored to your requirements.',
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We maintain the highest standards in equipment quality, service delivery, and customer satisfaction.',
    },
  ];

  const stats = [
    { number: '500+', label: 'Happy Clients' },
    { number: '10,000+', label: 'Devices Deployed' },
    { number: '15+', label: 'Years Experience' },
    { number: '99.9%', label: 'Uptime Guarantee' },
  ];

  return (
    <div>
      {/* Header Section */}
      <section className="bg-gradient-to-br from-blue-50 to-white py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl mb-6 text-gray-900">About Us</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Empowering businesses with reliable IT infrastructure solutions since 2009
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl mb-6 text-gray-900">Our Story</h2>
              <div className="space-y-4 text-lg text-gray-600 leading-relaxed">
                <p>
                  Founded in 2009, TechRental has grown from a small IT rental service to become one of the leading 
                  providers of comprehensive IT infrastructure solutions for businesses across the country.
                </p>
                <p>
                  We started with a simple mission: make enterprise-grade technology accessible to businesses of all 
                  sizes. Over the years, we've helped hundreds of companies launch, scale, and optimize their IT 
                  infrastructure without the burden of massive upfront investments.
                </p>
                <p>
                  Today, we serve startups, corporate offices, and co-working spaces with a complete range of IT 
                  equipment rental and professional services, backed by industry-leading support and expertise.
                </p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-12 text-white">
              <div className="grid grid-cols-2 gap-8">
                {stats.map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="text-4xl mb-2">{stat.number}</div>
                    <div className="text-blue-100">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission and Vision Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-10 rounded-xl shadow-lg">
              <div className="bg-blue-50 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                <Target className="text-blue-600" size={32} />
              </div>
              <h2 className="text-3xl mb-4 text-gray-900">Our Mission</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                To empower businesses with flexible, reliable, and scalable IT solutions that enable them to 
                focus on their core operations while we take care of their technology needs. We strive to make 
                enterprise-grade IT infrastructure accessible to organizations of all sizes.
              </p>
            </div>

            <div className="bg-white p-10 rounded-xl shadow-lg">
              <div className="bg-blue-50 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                <Eye className="text-blue-600" size={32} />
              </div>
              <h2 className="text-3xl mb-4 text-gray-900">Our Vision</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                To be the most trusted partner for IT infrastructure solutions, known for exceptional service, 
                innovative offerings, and unwavering commitment to client success. We envision a future where 
                every business has access to the technology they need to thrive and grow.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4 text-gray-900">Our Core Values</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              These principles guide everything we do and every decision we make
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => (
              <div key={value.title} className="text-center">
                <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="text-white" size={32} />
                </div>
                <h3 className="text-2xl mb-3 text-gray-900">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl mb-12 text-center text-gray-900">Why Businesses Choose Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md border-l-4 border-blue-600">
              <h3 className="text-xl mb-3 text-gray-900">Industry Expertise</h3>
              <p className="text-gray-600">
                With over 15 years in the IT infrastructure industry, we understand the unique challenges 
                businesses face and provide solutions that work.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md border-l-4 border-blue-600">
              <h3 className="text-xl mb-3 text-gray-900">Quality Equipment</h3>
              <p className="text-gray-600">
                We only provide enterprise-grade equipment from trusted brands, ensuring reliability and 
                performance for your critical operations.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md border-l-4 border-blue-600">
              <h3 className="text-xl mb-3 text-gray-900">Flexible Terms</h3>
              <p className="text-gray-600">
                Whether you need equipment for a day or a year, we offer flexible rental plans that adapt 
                to your business cycle and budget.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md border-l-4 border-blue-600">
              <h3 className="text-xl mb-3 text-gray-900">24/7 Support</h3>
              <p className="text-gray-600">
                Our dedicated support team is always available to help you resolve issues quickly and 
                minimize downtime.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl mb-6 text-white">Partner With Us</h2>
          <p className="text-xl text-blue-100 mb-8">
            Join hundreds of satisfied clients who trust us with their IT infrastructure needs
          </p>
          <Link
            to="/contact"
            className="bg-white text-blue-600 px-8 py-4 rounded-lg hover:bg-blue-50 transition-colors inline-block"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}
