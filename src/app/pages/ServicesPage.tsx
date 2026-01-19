import { Laptop, Monitor, Building2, Network, HeadphonesIcon, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export function ServicesPage() {
  const services = [
    {
      icon: Laptop,
      title: 'Laptop Rental',
      description: 'Rent high-performance laptops for your team with flexible plans tailored to your business needs.',
      benefits: [
        'Latest models from top brands (Dell, HP, Lenovo, Apple)',
        'Pre-configured with essential business software',
        'Flexible rental periods: daily, weekly, monthly, or annual',
        'Free replacement in case of hardware issues',
        'Bulk discounts for large teams',
        'Delivery and setup included',
      ],
    },
    {
      icon: Monitor,
      title: 'Desktop Rental',
      description: 'Powerful desktop workstations equipped with the latest hardware for demanding business applications.',
      benefits: [
        'High-performance processors and graphics cards',
        'Customizable configurations based on your requirements',
        'Includes monitors, keyboards, and accessories',
        'Ideal for design, development, and data processing',
        'Regular maintenance and updates included',
        'Scalable solutions for growing teams',
      ],
    },
    {
      icon: Building2,
      title: 'Office IT Setup',
      description: 'Complete end-to-end IT infrastructure setup for new offices or office expansion projects.',
      benefits: [
        'Network planning and architecture design',
        'Hardware procurement and installation',
        'Software licensing and deployment',
        'Server setup and configuration',
        'Security implementation',
        'Employee training and onboarding support',
      ],
    },
    {
      icon: Network,
      title: 'LAN & Network Installation',
      description: 'Professional network installation services ensuring seamless connectivity across your organization.',
      benefits: [
        'Structured cabling and network design',
        'Router, switch, and access point installation',
        'Wi-Fi coverage optimization',
        'Network security configuration',
        'VLAN setup for department segregation',
        'Performance monitoring and optimization',
      ],
    },
    {
      icon: HeadphonesIcon,
      title: 'IT Support & Maintenance',
      description: 'Comprehensive IT support services to keep your infrastructure running at peak performance.',
      benefits: [
        '24/7 technical support via phone, email, and chat',
        'On-site support for critical issues',
        'Regular maintenance and system updates',
        'Proactive monitoring and issue prevention',
        'Hardware replacement and repairs',
        'Dedicated account manager for enterprise clients',
      ],
    },
  ];

  return (
    <div>
      {/* Header Section */}
      <section className="bg-gradient-to-br from-blue-50 to-white py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl mb-6 text-gray-900">Our Services</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive IT solutions designed to empower your business with the technology it needs to succeed
          </p>
        </div>
      </section>

      {/* Services Detail Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto space-y-20">
          {services.map((service, index) => (
            <div
              key={service.title}
              className={`flex flex-col ${
                index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
              } gap-12 items-center`}
            >
              {/* Icon and Title */}
              <div className="lg:w-1/3">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 w-24 h-24 rounded-2xl flex items-center justify-center mb-6">
                  <service.icon className="text-white" size={48} />
                </div>
                <h2 className="text-3xl mb-4 text-gray-900">{service.title}</h2>
                <p className="text-lg text-gray-600 leading-relaxed">{service.description}</p>
                <Link
                  to="/contact"
                  className="inline-block mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Get Started
                </Link>
              </div>

              {/* Benefits */}
              <div className="lg:w-2/3">
                <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
                  <h3 className="text-2xl mb-6 text-gray-900">Key Features & Benefits</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {service.benefits.map((benefit) => (
                      <div key={benefit} className="flex items-start gap-3">
                        <CheckCircle className="text-green-500 flex-shrink-0 mt-0.5" size={20} />
                        <span className="text-gray-700">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl mb-6 text-gray-900">Need a Custom Solution?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Every business is unique. Let's create a tailored IT solution that fits your specific needs and budget.
          </p>
          <Link
            to="/contact"
            className="bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-colors inline-block"
          >
            Contact Our Team
          </Link>
        </div>
      </section>
    </div>
  );
}
