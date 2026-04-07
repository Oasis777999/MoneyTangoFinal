import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle, Shield, Clock, Award } from "lucide-react";
import * as Icons from "lucide-react";
import { loanProducts } from "../data/loanProducts";

export default function Home() {
  const features = [
    {
      icon: Shield,
      title: "Secure & Trusted",
      description: "Bank-level security with complete data protection",
    },
    {
      icon: Clock,
      title: "Quick Approval",
      description: "Get approved in as little as 24 hours",
    },
    {
      icon: Award,
      title: "Best Rates",
      description: "Competitive interest rates tailored to your needs",
    },
  ];

  const stats = [
    {
      image:
        "https://thumbs.dreamstime.com/b/financial-indication-arrow-up-green-d-graph-financial-indication-arrow-up-green-shiny-d-graph-vector-illustration-isolated-186969359.jpg?w=992",
      value: "15+",
      label: "Years of Experience",
    },
    {
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOVuqC0sopa1guprGJssCMo_SHuwrgv51QEg&s",
      value: "100+",
      label: "Financial Institution Partners",
    },
    {
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTV4XfXolBE-swwzGSjTk6BaRLyeGSWgBtC6g&s",
      value: "Presence in 1,000+",
      label: "Cities Through A Wide Branch Network",
    },
    {
      image:
        "https://www.werize.com/wp-content/uploads/2026/01/fff14b43f70999667e53c4ad9f5dfb60239e1d09-300x300.png",
      value: "₹500 cr+",
      label: "In Loans Disbursed",
    },
  ];

  const featuredProducts = loanProducts.slice(0, 6);

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-emerald-50 via-white to-blue-50 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
              Your Financial Dreams,
              <br />
              <span className="text-emerald-600">Our Priority</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600 max-w-2xl mx-auto">
              From personal loans to business funding, we offer comprehensive
              financial solutions tailored to help you achieve your goals with
              competitive rates and quick approvals.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link
                to="/products"
                className="rounded-lg bg-emerald-600 px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-emerald-700 transition-all hover:scale-105"
              >
                Explore Loan Products
              </Link>
              <Link
                to="/contact"
                className="text-base font-semibold leading-7 text-gray-900 hover:text-emerald-600 transition-colors flex items-center"
              >
                Get Started <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              Our Loan Products
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Comprehensive financing solutions for every need
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => {
              const IconComponent = Icons[
                product.icon as keyof typeof Icons
              ] as React.ComponentType<{ className?: string }>;

              return (
                <div
                  key={product.id}
                  className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow p-6 border border-gray-100"
                >
                  <div className="flex items-center mb-4">
                    <div className="rounded-lg bg-emerald-100 p-2.5">
                      <IconComponent className="h-6 w-6 text-emerald-600" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {product.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{product.description}</p>
                  <ul className="space-y-2 mb-6">
                    {product.features.slice(0, 3).map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-start text-sm text-gray-600"
                      >
                        <CheckCircle className="h-4 w-4 text-emerald-600 mr-2 flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/contact"
                    className="text-emerald-600 hover:text-emerald-700 font-semibold text-sm flex items-center"
                  >
                    Apply Now <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/products"
              className="inline-flex items-center text-emerald-600 hover:text-emerald-700 font-semibold"
            >
              View All Loan Products <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              Why Customer Trust Us
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="text-center p-6 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  <div className="flex justify-center mb-4">
                    <div className="rounded-full bg-emerald-100 p-3">
                      <Icon className="h-8 w-8 text-emerald-600" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className=" py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
            {stats.map((item) => (
              <div key={item.value} className="flex flex-col items-center">
                {/* Image */}
                <img
                  src={item.image}
                  alt={item.label}
                  className="h-28 mb-6 object-contain"
                />

                {/* Number */}
                <h2 className="text-3xl md:text-4xl font-bold text-emerald-600 mb-2">
                  {item.value}
                </h2>

                {/* Label */}
                <p className="text-gray-700 text-sm md:text-base max-w-xs">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/*  */}
      <section className="py-20 bg-emerald-600">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
            Let us help you find the perfect loan solution for your needs
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center rounded-lg bg-white px-8 py-3 text-base font-semibold text-emerald-600 shadow-sm hover:bg-gray-50 transition-all hover:scale-105"
          >
            Contact Us Today <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
