import { Target, Users, Award, TrendingUp } from 'lucide-react';

export default function About() {
  const stats = [
    { label: 'Happy Customers', value: '10,000+' },
    { label: 'Loans Disbursed', value: '₹500 Cr+' },
    { label: 'Years of Experience', value: '15+' },
    { label: 'Success Rate', value: '98%' },
  ];

  const values = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To empower individuals and businesses with accessible, transparent, and flexible financial solutions that fuel growth and prosperity.'
    },
    {
      icon: Users,
      title: 'Customer First',
      description: 'We prioritize our customers needs and work tirelessly to provide personalized solutions that exceed expectations.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We maintain the highest standards of service quality, ensuring every interaction reflects our commitment to excellence.'
    },
    {
      icon: TrendingUp,
      title: 'Growth Partner',
      description: 'We see ourselves as your growth partner, invested in your success and committed to helping you achieve your financial goals.'
    }
  ];

  return (
    <div className="bg-white">
      <section className="bg-gradient-to-br from-emerald-50 via-white to-blue-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl">
              About MoneyTango
            </h1>
            <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
              Your trusted partner in financial growth and success
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl font-bold text-emerald-600 mb-2">{stat.value}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Who We Are</h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              MoneyTango is a leading financial services provider dedicated to making loans accessible, transparent, and hassle-free. With over 15 years of experience in the industry, we've helped thousands of individuals and businesses achieve their financial goals.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              We understand that every financial need is unique, which is why we offer a comprehensive range of loan products designed to cater to diverse requirements. From personal loans to large-scale business funding, our expert team is committed to finding the right solution for you.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Our Values</h2>
            <p className="mt-4 text-lg text-gray-600">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <div
                  key={value.title}
                  className="bg-white rounded-xl shadow-md p-8 hover:shadow-lg transition-shadow border border-gray-100"
                >
                  <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <div className="rounded-lg bg-emerald-100 p-3">
                        <Icon className="h-6 w-6 text-emerald-600" />
                      </div>
                    </div>
                    <div className="ml-4">
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">{value.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{value.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-emerald-600">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-white mb-6">Why Choose MoneyTango?</h2>
            <div className="space-y-4 text-lg text-emerald-50">
              <p className="leading-relaxed">
                We combine industry expertise with cutting-edge technology to deliver a seamless loan experience. Our transparent processes, competitive rates, and personalized service set us apart in the financial services industry.
              </p>
              <p className="leading-relaxed">
                Whether you're looking to fund a personal dream, expand your business, or invest in real estate, MoneyTango is your trusted partner every step of the way.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
