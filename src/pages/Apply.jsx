import { useContext, useMemo, useState } from "react";
import toast from "react-hot-toast";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import DocumentUpload from "../components/apply/DocumentUpload";
import { ApplicationContext } from "../context/ApplicationContext";

const steps = [
  {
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
  },
  {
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
  },
  {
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
  },
  {
    key: "bank",
    label: "Bank",
    title: "Bank Details",
    subtitle: "Add the account where funds should be transferred",
    fields: [
      {
        name: "accountHolderName",
        label: "Account Holder Name",
        type: "text",
        span: "md:col-span-2",
      },
      { name: "bankName", label: "Bank Name", type: "text" },
      { name: "accountNumber", label: "Account Number", type: "text" },
      { name: "ifscCode", label: "IFSC Code", type: "text" },
    ],
  },
  {
    key: "documents",
    label: "Documents",
    title: "Document Upload",
    subtitle: "Upload the documents needed to verify your application",
    documents: true,
  },
];

const documentRequirements = [
  {
    name: "passportPhoto",
    label: "Passport Size Photo",
    maxSizeBytes: 500 * 1024,
  },
  {
    name: "identityCard",
    label: "Aadhaar / PAN / Voter Card",
    maxSizeBytes: 1024 * 1024,
  },
  {
    name: "tenthMarksheet",
    label: "10th Pass Marksheet",
    maxSizeBytes: 2 * 1024 * 1024,
  },
  {
    name: "twelfthMarksheet",
    label: "12th Pass Marksheet",
    maxSizeBytes: 2 * 1024 * 1024,
  },
  {
    name: "previousSemesterMarksheet",
    label: "Previous Semester Marksheet",
    maxSizeBytes: 2 * 1024 * 1024,
  },
];

const formatSize = (bytes) => {
  if (bytes < 1024 * 1024) {
    return `${Math.ceil(bytes / 1024)} KB`;
  }

  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

export default function Apply() {
  const { applicationData, updateApplicationData } =
    useContext(ApplicationContext);
  const [currentStep, setCurrentStep] = useState(1);
  const [fieldErrors, setFieldErrors] = useState({});
  const [documentFiles, setDocumentFiles] = useState({});
  const [documentErrors, setDocumentErrors] = useState({});

  const activeStep = useMemo(() => steps[currentStep - 1], [currentStep]);

  const handleFieldChange = (name, value) => {
    updateApplicationData({ [name]: value });

    setFieldErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validateCurrentStep = () => {
    if (activeStep.documents) {
      const nextDocumentErrors = {};

      documentRequirements.forEach((document) => {
        const file = documentFiles[document.name];

        if (!file) {
          nextDocumentErrors[document.name] = `${document.label} is required.`;
          return;
        }

        if (file.size > document.maxSizeBytes) {
          nextDocumentErrors[document.name] =
            `${document.label} must be under ${formatSize(document.maxSizeBytes)}.`;
        }
      });

      setDocumentErrors(nextDocumentErrors);

      return Object.keys(nextDocumentErrors).length === 0;
    }

    const nextFieldErrors = {};

    activeStep.fields.forEach((field) => {
      const value = applicationData[field.name];

      if (!value || `${value}`.trim() === "") {
        nextFieldErrors[field.name] = `${field.label} is required.`;
      }
    });

    setFieldErrors(nextFieldErrors);

    return Object.keys(nextFieldErrors).length === 0;
  };

  const handleDocumentSelect = (name, file) => {
    setDocumentFiles((prev) => ({
      ...prev,
      [name]: file,
    }));

    setDocumentErrors((prev) => ({
      ...prev,
      [name]: "",
    }));

    const requirement = documentRequirements.find(
      (document) => document.name === name,
    );

    if (requirement && file && file.size > requirement.maxSizeBytes) {
      setDocumentErrors((prev) => ({
        ...prev,
        [name]: `${requirement.label} must be under ${formatSize(requirement.maxSizeBytes)}.`,
      }));
    }
  };

  const renderField = (field) => {
    const value = applicationData[field.name] || "";

    const sharedClasses =
      "w-full border border-gray-300 rounded-2xl px-5 py-4 outline-none focus:border-[#0F2345] bg-white";

    return (
      <div key={field.name} className={field.span || ""}>
        <label className="block mb-2 text-sm font-semibold text-gray-600 uppercase tracking-wider">
          {field.label}
        </label>

        {field.type === "select" ? (
          <>
            <select
              value={value}
              onChange={(e) => handleFieldChange(field.name, e.target.value)}
              className={`${sharedClasses} ${fieldErrors[field.name] ? "border-red-400 focus:border-red-500" : ""}`}
            >
              {field.options.map((option) => (
                <option
                  key={option}
                  value={
                    option === "Select Gender" || option === "Select Status"
                      ? ""
                      : option
                  }
                >
                  {option}
                </option>
              ))}
            </select>

            {fieldErrors[field.name] ? (
              <p className="mt-2 text-sm text-red-500">
                {fieldErrors[field.name]}
              </p>
            ) : null}
          </>
        ) : (
          <>
            <input
              type={field.type}
              value={value}
              placeholder={field.placeholder}
              onChange={(e) => handleFieldChange(field.name, e.target.value)}
              className={`${sharedClasses} ${fieldErrors[field.name] ? "border-red-400 focus:border-red-500" : ""}`}
            />

            {fieldErrors[field.name] ? (
              <p className="mt-2 text-sm text-red-500">
                {fieldErrors[field.name]}
              </p>
            ) : null}
          </>
        )}
      </div>
    );
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-[#F5F7FA] py-14">
        <div className="max-w-5xl mx-auto px-6">
          <div>
            <p className="uppercase tracking-widest text-sm text-red-400 font-semibold">
              New Application
            </p>

            <h1 className="text-5xl font-black text-[#0F2345] mt-3">
              Apply for YuvaShakti
            </h1>
          </div>

          {/* Stepper */}

          <div className="bg-white rounded-3xl p-8 mt-10 border border-gray-100">
            <div className="flex items-center justify-between gap-4 overflow-x-auto">
              {steps.map((step, index) => (
                <div key={index} className="flex items-center gap-4 min-w-fit">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center font-bold
                  ${
                    currentStep >= index + 1
                      ? "bg-[#0F2345] text-white"
                      : "bg-gray-200 text-gray-600"
                  }`}
                  >
                    {index + 1}
                  </div>

                  <span
                    className={`font-semibold
                  ${
                    currentStep >= index + 1
                      ? "text-[#0F2345]"
                      : "text-gray-400"
                  }`}
                  >
                    {step.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Form Card */}

          <div className="bg-white rounded-3xl p-10 mt-10 border border-gray-100">
            <h2 className="text-4xl font-black text-[#0F2345]">
              {activeStep.title}
            </h2>

            <p className="text-gray-500 mt-3">{activeStep.subtitle}</p>

            {activeStep.documents ? (
              <div className="mt-10">
                <DocumentUpload
                  documents={documentRequirements}
                  selectedFiles={documentFiles}
                  errors={documentErrors}
                  onFileSelect={handleDocumentSelect}
                />
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-6 mt-10">
                {activeStep.fields.map(renderField)}
              </div>
            )}

            <div className="flex items-center justify-between mt-12">
              <button
                onClick={() => setCurrentStep((prev) => Math.max(prev - 1, 1))}
                disabled={currentStep === 1}
                className="border border-gray-300 px-8 py-4 rounded-2xl font-semibold text-gray-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Back
              </button>

              <button
                onClick={() => {
                  const isValid = validateCurrentStep();

                  if (!isValid) {
                    toast.error(
                      "Please complete all required fields before continuing.",
                    );
                    return;
                  }

                  if (currentStep === steps.length) {
                    toast.success("Application submitted successfully.");
                    return;
                  }

                  setCurrentStep((prev) => Math.min(prev + 1, steps.length));
                }}
                className="bg-[#0F2345] text-white px-8 py-4 rounded-2xl font-semibold"
              >
                {currentStep === steps.length
                  ? "Submit Application"
                  : "Continue"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
