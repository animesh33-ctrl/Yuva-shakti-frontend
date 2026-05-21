const personalStep = {
  key: "personal",
  label: "Personal",
  title: "Personal Information",
  subtitle: "Tell us about yourself",
  fields: [
    {
      name: "fullName",
      label: "Full Name",
      type: "text",
      span: "md:col-span-2",
    },
    { name: "dateOfBirth", label: "Date of Birth", type: "date" },
    {
      name: "gender",
      label: "Gender",
      type: "select",
      options: ["Select Gender", "Male", "Female", "Other"],
    },
    {
      name: "aadhaarNumber",
      label: "Aadhaar Number",
      type: "text",
      placeholder: "XXXX XXXX XXXX",
    },
    {
      name: "mobileNumber",
      label: "Mobile Number",
      type: "text",
      placeholder: "10-digit mobile",
    },
  ],
};

export default personalStep;
