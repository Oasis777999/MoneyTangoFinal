import React from "react";

const loans = [
  {
    id: "1",
    title: "Personal Loan",
    icon: "👤",
    description:
      "Quick and hassle-free personal loans designed to help individuals meet financial needs like medical emergencies, travel, weddings, or home renovation.",

    loanDetails: {
      maximumAmount: "₹25,00,000",
      minimumAmount: "₹50,000",
      tenure: "1 – 5 years",
      interestRate: "10.5% – 18% per annum",
      approvalTime: "Within 24 hours",
      processingFee: "1% – 2% of loan amount"
    },

    eligibility: [
      "Applicant must be between 21 – 60 years",
      "Minimum monthly income ₹25,000",
      "Salaried or self-employed professionals",
      "Minimum 2 years of work experience"
    ],

    documents: [
      "PAN Card",
      "Aadhaar Card",
      "Salary slips (last 3 months)",
      "Bank statements (last 6 months)",
      "Passport size photographs"
    ],

    features: [
      "Loan amount up to ₹25 lakhs",
      "Minimal documentation",
      "Quick approval within 24 hours",
      "No collateral required",
      "Flexible repayment options"
    ]
  },

  {
    id: "2",
    title: "Business Loan",
    icon: "💼",
    description:
      "Flexible financing solutions designed to help entrepreneurs expand operations, purchase equipment, or manage working capital.",

    loanDetails: {
      maximumAmount: "₹50,00,000",
      tenure: "1 – 7 years",
      interestRate: "11% – 20% per annum",
      collateralRequired: "Collateral-free options available",
      processingFee: "1% – 3%",
      disbursement: "Within 48 hours after approval"
    },

    eligibility: [
      "Business must be operational for at least 2 years",
      "Minimum annual turnover ₹10 lakhs",
      "Indian citizen",
      "Good credit score (650+)"
    ],

    documents: [
      "PAN Card (Individual & Business)",
      "GST Registration",
      "Business financial statements",
      "Bank statements (last 12 months)",
      "Business address proof"
    ],

    features: [
      "Collateral-free loans available",
      "Flexible repayment options",
      "Competitive interest rates",
      "Fast loan disbursement",
      "Support for business expansion"
    ]
  }
];

export default function LoanPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <h1 className="text-4xl font-bold text-center mb-12">
        Our Loan Products
      </h1>

      <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {loans.map((loan) => (
          <div
            key={loan.id}
            className="bg-white shadow-lg rounded-xl p-6 hover:shadow-xl transition"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="text-3xl">{loan.icon}</span>
              <h2 className="text-2xl font-semibold">{loan.title}</h2>
            </div>

            <p className="text-gray-600 mb-4">{loan.description}</p>

            {/* Loan Details */}
            <div className="mb-4">
              <h3 className="font-semibold text-lg mb-2">Loan Details</h3>
              <ul className="text-sm text-gray-700 space-y-1">
                {Object.entries(loan.loanDetails).map(([key, value]) => (
                  <li key={key}>
                    <span className="font-medium capitalize">
                      {key.replace(/([A-Z])/g, " $1")}:
                    </span>{" "}
                    {value}
                  </li>
                ))}
              </ul>
            </div>

            {/* Features */}
            <div className="mb-4">
              <h3 className="font-semibold text-lg mb-2">Features</h3>
              <ul className="list-disc list-inside text-gray-700">
                {loan.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
            </div>

            {/* Eligibility */}
            <div className="mb-4">
              <h3 className="font-semibold text-lg mb-2">Eligibility</h3>
              <ul className="list-disc list-inside text-gray-700">
                {loan.eligibility.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>

            {/* Documents */}
            <div className="mb-4">
              <h3 className="font-semibold text-lg mb-2">
                Required Documents
              </h3>
              <ul className="list-disc list-inside text-gray-700">
                {loan.documents.map((doc, index) => (
                  <li key={index}>{doc}</li>
                ))}
              </ul>
            </div>

            <button className="mt-6 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
              Apply Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}