/**
 * English content for the application.
 * All user-facing text should live here for i18n and easy updates.
 */

export const LANDING_TEXT = {
  site: {
    name: "Cashly",
    tagline: "Get your paycheck early and save to grow your savings!",
    description:
      "Robust, secure, and intuitive financial tools crafted to empower contemporary businesses to thrive, streamline cash flow, and handle payments with ease.",
  },
  meta: {
    title: "Cashly — Get your paycheck early and save to grow",
    description:
      "Robust, secure, and intuitive financial tools for businesses. Streamline cash flow, handle payments with ease, and scale faster.",
    ogTitle: "Cashly — Get your paycheck early and save to grow",
    ogDescription: "Robust, secure, and intuitive financial tools for businesses.",
  },
  nav: {
    links: [
      { label: "Products", href: "#products" },
      { label: "Customers", href: "#customers" },
      { label: "Pricing", href: "#pricing" },
      { label: "Learn", href: "#learn" },
    ],
    logIn: "Log In",
    signUp: "Sign Up",
  },
  hero: {
    emailPlaceholder: "enter your business email...",
    getStarted: "Get Started →",
  },
  partners: {
    items: [
      { name: "Gumroad", href: "#" },
      { name: "Stripe", href: "#" },
      { name: "Amazon", href: "#" },
    ],
    more: "+More",
  },
  features: {
    sectionLabel: "Feature Payment",
    heading: "Experience a financial platform that scales with you",
    items: [
      {
        title: "Free Transfers",
        description:
          "Move money between your accounts and to external banks with zero fees. Fast, transparent, and built for modern businesses.",
        icon: "transfer",
      },
      {
        title: "Multiple Accounts",
        description:
          "Create and manage multiple business accounts from one dashboard. Organize cash flow by project, department, or goal.",
        icon: "accounts",
      },
      {
        title: "Unmatched Security",
        description:
          "Bank-grade encryption, real-time fraud monitoring, and compliance with the highest industry standards. Your funds are always protected.",
        icon: "security",
      },
    ],
  },
  whyTrust: {
    sectionLabel: "Why Choose Cashly",
    heading: "Why businesses trust Cashly",
    items: [
      {
        stat: "4.5K+",
        label: "Business already running on Cashly",
        icon: "growth",
      },
      {
        stat: null,
        label: "Instant withdraw your funds at any time",
        icon: "withdraw",
      },
      {
        stat: null,
        label: "Real-time data analytics insights",
        icon: "analytics",
      },
    ],
  },
  howItWorks: {
    sectionLabel: "How it works",
    heading:
      "Unlock Greater Returns with Our Smart Reserve Account!",
    items: [
      {
        step: 1,
        title: "Open your account",
        description: "Sign up in minutes and connect your business.",
        icon: "account",
      },
      {
        step: 2,
        title: "Transfer your money",
        description: "Move funds easily between your accounts.",
        icon: "transfer",
      },
      {
        step: 3,
        title: "Grow your balance",
        description: "Earn returns automatically with smart savings tools.",
        icon: "grow",
      },
    ],
  },
  impact: {
    sectionLabel: "Our Impact",
    heading: "We help innovative companies scale faster",
    subtitle: "Trusted by startups and enterprises worldwide.",
    stats: [
      { value: "34%", label: "Revenue growth" },
      { value: "190K", label: "Monthly transactions" },
      { value: "20+", label: "Countries served" },
    ],
  },
  pricing: {
    sectionLabel: "Pricing",
    heading: "Choose the plan that fits your business",
    popularBadge: "MOST POPULAR",
    period: "month",
    plans: [
      {
        id: "starter",
        name: "Starter",
        for: "For startups",
        price: "9.99",
        currency: "£",
        features: [
          "Basic features",
          "5 invoices per month",
          "Single user access",
          "Basic reporting",
          "20 invoices per month",
        ],
        cta: "Get Started",
        ctaVariant: "outline" as const,
        popular: false,
      },
      {
        id: "scale",
        name: "Scale",
        for: "For growing teams",
        price: "14.99",
        currency: "£",
        features: [
          "Everything in Growth",
          "Unlimited invoices",
          "Team access & permissions",
          "Custom branding options",
          "Automated payment reminders",
          "Advanced reporting features",
        ],
        cta: "Upgrade Now",
        ctaVariant: "primary" as const,
        popular: true,
      },
      {
        id: "enterprise",
        name: "Enterprise",
        for: "For large organizations",
        price: "49.99",
        currency: "£",
        features: [
          "Custom solutions",
          "Advanced billing features",
          "Dedicated account management",
          "Robust security protocols",
          "Priority support",
          "Integration with existing systems",
          "Custom reporting tools",
        ],
        cta: "Contact Sales",
        ctaVariant: "outline" as const,
        popular: false,
      },
    ],
  },
  cta: {
    heading: "Ready to upgrade your payment experience?",
    subtext:
      "Power your business with faster payments, smarter tools, and complete financial control.",
    primaryLabel: "Get Started Now",
    secondaryLabel: "Learn More",
  },
  footer: {
    links: [
      {
        heading: "Solutions",
        links: [
          { label: "Small Business", href: "#" },
          { label: "E-commerce", href: "#" },
          { label: "Retail", href: "#" },
          { label: "Local Shops", href: "#" },
        ],
      },
      {
        heading: "Marketing",
        links: [
          { label: "Analytics", href: "#" },
          { label: "Campaigns", href: "#" },
          { label: "Insights", href: "#" },
        ],
      },
      {
        heading: "Finance",
        links: [
          { label: "Invoicing", href: "#" },
          { label: "Payments", href: "#" },
          { label: "Reports", href: "#" },
        ],
      },
      {
        heading: "Technology",
        links: [
          { label: "API", href: "#" },
          { label: "Integrations", href: "#" },
          { label: "Security", href: "#" },
        ],
      },
    ],
    social: [
      { name: "Facebook", href: "#", icon: "facebook" },
      { name: "LinkedIn", href: "#", icon: "linkedin" },
      { name: "YouTube", href: "#", icon: "youtube" },
      { name: "X", href: "#", icon: "x" },
    ],
    copyright: "© 2026 Cashly. All rights reserved.",
  },
  paymentCard: {
    creditCard: "Credit Card",
    visa: "VISA",
    payNow: "Pay Now",
    bankAccount: "Bank Account",
  },
};

export const ONBOARDING_TEXT = {
  profileDetails: {
    title: "You're Almost There!",
    subtitle: "Complete the final step to activate your account.",
    fields: {
      companyName: {
        label: "Company Name",
        placeholder: "Enter your company name",
      },
      website: {
        label: "Website or Facebook Page",
        placeholder: "www.example.com",
        prefix: "https://",
      },
      whatsapp: {
        label: "WhatsApp Number",
        placeholder: "01xxxxxxxxxxx",
        hint: "We'll use this number for account updates and support.",
      },
      streetAddress: {
        label: "Street Address",
        placeholder: "House 12, Road 5, Dhanmondi",
      },
      city: {
        label: "City",
        placeholder: "Dhaka",
      },
      state: {
        label: "State / Division",
        subLabel: "(Optional)",
        placeholder: "Dhaka Division",
      },
      postalCode: {
        label: "Postal Code",
        subLabel: "(Optional)",
        placeholder: "1209",
      },
      country: {
        label: "Country",
        placeholder: "Select Country",
      },
      profileImage: {
        label: "Profile Image",
        upload: "Upload",
      },
    },
    options: {
      city: {
        dhaka: "Dhaka",
        cairo: "Cairo",
      },
      state: {
        dhakaDivision: "Dhaka Division",
        cairoGovernorate: "Cairo Governorate",
      },
      postalCode: {
        dhaka: "1209",
        cairo: "11511",
      },
    },
    submit: "Submit for Approval",
    submitting: "Submitting...",
    validation: {
      companyNameRequired: "Company name is required.",
      websiteRequired: "Website or Facebook page is required.",
      whatsappNumberRequired: "WhatsApp number is required.",
      streetAddressRequired: "Street address is required.",
      cityRequired: "City is required.",
      stateRequired: "State or division is required.",
      postalCodeRequired: "Postal code is required.",
      countryRequired: "Country selection is required.",
      invalidWebsite: "Please enter a valid website URL.",
    },
  },
};
