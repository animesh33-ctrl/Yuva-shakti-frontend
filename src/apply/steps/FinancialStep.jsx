const financialStep = {
  key: "financial",
  label: "Financial",
  title: "Financial Details",
  subtitle: "Tell us about your household income",
  fields: [
    {
      name: "annualIncome",
      label: "Annual Family Income",
      type: "text",
      span: "md:col-span-2",
      placeholder: "In INR",
    },
    {
      name: "occupation",
      label: "Parent / Guardian Occupation",
      type: "text",
    },
    {
      name: "employmentStatus",
      label: "Employment Status",
      type: "select",
      options: [
        "Select Status",
        "Employed",
        "Self-employed",
        "Unemployed",
        "Student",
      ],
    },
    {
      name: "supportNeededFor",
      label: "Support Needed For",
      type: "text",
      span: "md:col-span-2",
      placeholder: "Education, coaching, exam fees, etc.",
    },
  ],
};

export default financialStep;
