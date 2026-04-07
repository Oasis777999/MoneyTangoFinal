export interface LoanProduct {
  id: string;
  title: string;
  description: string;
  features: string[];
  icon: string;
}

export const loanProducts: LoanProduct[] = [
  {
    id: 'personal-loan',
    title: 'Personal Loan',
    description: 'Quick and hassle-free personal loans for all your needs',
    features: [
      'Loan amount up to ₹25 lakhs',
      'Tenure up to 5 years',
      'Minimal documentation',
      'Quick approval in 24 hours'
    ],
    icon: 'User'
  },
  {
    id: 'business-loan',
    title: 'Business Loan',
    description: 'Fuel your business growth with flexible financing options',
    features: [
      'Collateral-free loans',
      'Flexible repayment options',
      'Competitive interest rates',
      'Fast disbursement'
    ],
    icon: 'Briefcase'
  },
  {
    id: 'home-loan',
    title: 'Home Loan',
    description: 'Make your dream home a reality with our affordable home loans',
    features: [
      'Up to 90% LTV',
      'Tenure up to 30 years',
      'Balance transfer facility',
      'Tax benefits available',
      "Loan for purchasing new home and construction of new home"
    ],
    icon: 'Home'
  },
  {
    id: 'plot-construction',
    title: 'Plot Plus Construction',
    description: 'Finance for both plot purchase and construction',
    features: [
      'Comprehensive financing',
      'Flexible disbursement',
      'Competitive rates',
      'Expert guidance'
    ],
    icon: 'Building2'
  },
  {
    id: 'loan-against-property',
    title: 'Loan Against Property',
    description: 'Unlock the value of your property for any financial need',
    features: [
      'Higher loan amounts',
      'Lower interest rates',
      'Longer tenure options',
      'Retain property ownership'
    ],
    icon: 'Building'
  },
  {
    id: 'car-loan',
    title: 'Car Loan',
    description: 'Drive your dream car home with easy financing',
    features: [
      'Up to 100% on-road price',
      'Tenure up to 7 years',
      'Quick approval',
      'Minimal documentation',
      'Loan for all car brands'   
    ],
    icon: 'Car'
  },
  {
    id: 'used-car-loan',
    title: 'Used Car Loan',
    description: 'Affordable financing for pre-owned vehicles',
    features: [
      'Competitive interest rates',
      'Flexible tenure',
      'Quick processing',
      'All car brands accepted'
    ],
    icon: 'CarFront'
  },
  {
    id: 'cc-od',
    title: 'CC/OD',
    description: 'Cash Credit and Overdraft facilities for working capital needs',
    features: [
      'Flexible credit limits',
      'Interest on utilized amount',
      'Quick access to funds',
      'Revolving credit facility',
      'Short-term credit facility for working capital needs',
      'facility to withdraw more than the available balance up to the sanctioned limit',
    ],
    icon: 'CreditCard'
  },
  {
    id: 'sme-funding',
    title: 'SME Funding',
    description: 'Tailored financing solutions for small and medium enterprises',
    features: [
      'Working capital solutions',
      'Equipment financing',
      'Business expansion loans',
      'Quick turnaround time'
    ],
    icon: 'Factory'
  },
  {
    id: 'msme-funds',
    title: 'MSME Funds',
    description: 'Government-backed schemes for micro, small & medium enterprises',
    features: [
      'Special interest rates',
      'Collateral-free options',
      'Priority sector lending',
      'Government benefits'
    ],
    icon: 'Store'
  },
  {
    id: 'government-subsidy',
    title: 'Subsidy From Government',
    description: 'Access government subsidies and benefits for your business',
    features: [
      'Expert guidance on schemes',
      'Application assistance',
      'Maximum subsidy benefits',
      'Complete documentation support',
    ],
    icon: 'Landmark'
  },
  {
    id: 'builder-funding',
    title: 'Builder Funding on Inventory',
    description: 'Specialized funding solutions for real estate developers',
    features: [
      'Construction financing',
      'Inventory funding',
      'Project-specific solutions',
      'Flexible repayment terms',
      'Loan to finance construction projects'
    ],
    icon: 'HardHat'
  }
];
