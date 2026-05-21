const educationStep = {
  key: "education",
  label: "Education",
  title: "Education Details",
  subtitle: "Share your academic background",
  fields: [
    {
      name: "highestQualification",
      label: "Highest Qualification",
      type: "text",
      span: "md:col-span-2",
    },
    {
      name: "institutionName",
      label: "Institution Name",
      type: "text",
      span: "md:col-span-2",
    },
    {
      name: "passingYear",
      label: "Year of Passing",
      type: "text",
      placeholder: "YYYY",
    },
    {
      name: "percentage",
      label: "Percentage / CGPA",
      type: "text",
      placeholder: "Optional",
    },
  ],
};

export default educationStep;
