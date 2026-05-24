import { useContext, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import Navbar from "../components/layout/Navbar";
import { ApplicationContext } from "../context/ApplicationContext";
import useAuth from "../hooks/useAuth";
import DocumentUpload from "./components/DocumentUpload";
import { documentRequirements, steps } from "./steps";
import {
  startApplication,
  submitApplication,
  updateBankApplication,
  updateEducationApplication,
  updateFinancialApplication,
  updatePersonalApplication,
  uploadApplicationDocuments,
} from "../services/applicationService";

const formatSize = (bytes) => {
  if (bytes < 1024 * 1024) {
    return `${Math.ceil(bytes / 1024)} KB`;
  }

  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

const getDisplayName = (user) =>
  user?.name || user?.fullname || user?.fullName || user?.email || "";

const normalizeApplicationData = (application = {}, displayName = "") => {
  const personal =
    application.personal || application.personalInfo || application;
  const education =
    application.education || application.educationInfo || application;
  const financial =
    application.financial || application.financialInfo || application;
  const bank = application.bank || application.bankInfo || application;

  return {
    fullName:
      personal.fullName ||
      personal.fullname ||
      personal.name ||
      application.fullName ||
      application.fullname ||
      application.name ||
      displayName ||
      "",
    dateOfBirth: personal.dateOfBirth || application.dateOfBirth || "",
    gender: personal.gender || application.gender || "",
    aadhaarNumber: personal.aadhaarNumber || application.aadhaarNumber || "",
    mobileNumber: personal.mobileNumber || application.mobileNumber || "",
    highestQualification:
      education.highestQualification || application.highestQualification || "",
    institutionName:
      education.institutionName || application.institutionName || "",
    passingYear: education.passingYear || application.passingYear || "",
    percentage: education.percentage || application.percentage || "",
    annualIncome: financial.annualIncome || application.annualIncome || "",
    occupation: financial.occupation || application.occupation || "",
    employmentStatus:
      financial.employmentStatus || application.employmentStatus || "",
    supportNeededFor:
      financial.supportNeededFor || application.supportNeededFor || "",
    accountHolderName:
      bank.accountHolderName || application.accountHolderName || "",
    bankName: bank.bankName || application.bankName || "",
    accountNumber: bank.accountNumber || application.accountNumber || "",
    ifscCode: bank.ifscCode || application.ifscCode || "",
  };
};

export default function ApplyPage() {
  const {
    applicationData,
    applicationId,
    setApplicationId,
    replaceApplicationData,
    updateApplicationData,
  } = useContext(ApplicationContext);
  const { user } = useAuth();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [fieldErrors, setFieldErrors] = useState({});
  const [documentFiles, setDocumentFiles] = useState({});
  const [documentErrors, setDocumentErrors] = useState({});
  const [isSaving, setIsSaving] = useState(false);
  const [isInitializing, setIsInitializing] = useState(false);
  const displayName = useMemo(() => getDisplayName(user), [user]);

  const activeStep = useMemo(() => steps[currentStep - 1], [currentStep]);

  useEffect(() => {
    let isMounted = true;

    const initializeApplication = async () => {
      if (applicationId) {
        return;
      }

      setIsInitializing(true);

      try {
        const response = await startApplication();
        const nextApplicationId =
          response.data?.applicationId || response.data?.id;

        if (!isMounted || !nextApplicationId) {
          return;
        }

        setApplicationId(nextApplicationId);
      } catch (error) {
        if (isMounted) {
          toast.error("Unable to initialize application. Please try again.");
        }
      } finally {
        if (isMounted) {
          setIsInitializing(false);
        }
      }
    };

    initializeApplication();

    return () => {
      isMounted = false;
    };
  }, [applicationId, setApplicationId]);

  useEffect(() => {
    let isMounted = true;

    return () => {
      isMounted = false;
    };
  }, []);

  const isBusy = isSaving || isInitializing;

  const getStepPayload = () => {
    switch (activeStep.key) {
      case "personal":
        return {
          fullName: applicationData.fullName,
          dateOfBirth: applicationData.dateOfBirth,
          gender: applicationData.gender,
          aadhaarNumber: applicationData.aadhaarNumber,
          mobileNumber: applicationData.mobileNumber,
        };
      case "education":
        return {
          highestQualification: applicationData.highestQualification,
          institutionName: applicationData.institutionName,
          passingYear: applicationData.passingYear,
          percentage: applicationData.percentage,
        };
      case "financial":
        return {
          annualIncome: applicationData.annualIncome,
          occupation: applicationData.occupation,
          employmentStatus: applicationData.employmentStatus,
          supportNeededFor: applicationData.supportNeededFor,
        };
      case "bank":
        return {
          accountHolderName: applicationData.accountHolderName,
          bankName: applicationData.bankName,
          accountNumber: applicationData.accountNumber,
          ifscCode: applicationData.ifscCode,
        };
      default:
        return null;
    }
  };

  const saveCurrentStep = async () => {
    const stepPayload = getStepPayload();

    if (activeStep.key === "personal") {
      return updatePersonalApplication(applicationId, stepPayload);
    }

    if (activeStep.key === "education") {
      return updateEducationApplication(applicationId, stepPayload);
    }

    if (activeStep.key === "financial") {
      return updateFinancialApplication(applicationId, stepPayload);
    }

    if (activeStep.key === "bank") {
      return updateBankApplication(applicationId, stepPayload);
    }

    return null;
  };

  const buildDocumentFormData = () => {
    const formData = new FormData();

    documentRequirements.forEach((document) => {
      const file = documentFiles[document.name];

      if (file) {
        formData.append(document.name, file);
      }
    });

    return formData;
  };

  const handlePrimaryAction = async () => {
    const isValid = validateCurrentStep();

    if (!isValid) {
      toast.error("Please complete all required fields before continuing.");
      return;
    }

    setIsSaving(true);

    try {
      if (currentStep === steps.length) {
        await uploadApplicationDocuments(buildDocumentFormData());
        await submitApplication();
        toast.success("Application submitted successfully.");
        navigate("/dashboard");
        return;
      }

      await saveCurrentStep();
      setCurrentStep((prev) => Math.min(prev + 1, steps.length));
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          "Unable to save application. Please try again.",
      );
    } finally {
      setIsSaving(false);
    }
  };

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
      const value =
        field.name === "fullName"
          ? applicationData[field.name] || displayName
          : applicationData[field.name];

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
    const value =
      field.name === "fullName"
        ? applicationData[field.name] || displayName
        : applicationData[field.name] || "";

    const sharedClasses =
      "w-full border border-[var(--input-border)] rounded-2xl px-5 py-4 outline-none bg-[var(--input-bg)] text-[var(--input-text)] placeholder:text-[var(--input-placeholder)] focus:border-[var(--nav-active)]";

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

      <div className="min-h-screen bg-[var(--page-bg)] py-14 text-[var(--text-primary)]">
        <div className="max-w-5xl mx-auto px-6">
          <div>
            <p className="uppercase tracking-widest text-sm text-[var(--semantic-danger)] font-semibold">
              New Application
            </p>

            <h1 className="text-5xl font-black text-[var(--heading)] mt-3">
              Apply for YuvaShakti
            </h1>
          </div>

          <div className="bg-[var(--card-bg)] rounded-3xl p-8 mt-10 border border-[var(--card-border)] shadow-sm">
            <div className="flex items-center justify-between gap-4 overflow-x-auto">
              {steps.map((step, index) => (
                <div
                  key={step.key}
                  className="flex items-center gap-4 min-w-fit"
                >
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center font-bold ${
                      currentStep >= index + 1
                        ? "bg-[var(--accent)] text-[var(--accent-text)]"
                        : "bg-[var(--muted-panel)] text-[var(--text-secondary)]"
                    }`}
                  >
                    {index + 1}
                  </div>

                  <span
                    className={`font-semibold ${
                      currentStep >= index + 1
                        ? "text-[var(--heading)]"
                        : "text-[var(--text-muted)]"
                    }`}
                  >
                    {step.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[var(--card-bg)] rounded-3xl p-10 mt-10 border border-[var(--card-border)] shadow-sm">
            <h2 className="text-4xl font-black text-[var(--heading)]">
              {activeStep.title}
            </h2>

            <p className="text-[var(--text-secondary)] mt-3">
              {activeStep.subtitle}
            </p>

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
                className="border border-[var(--input-border)] px-8 py-4 rounded-2xl font-semibold text-[var(--text-secondary)] disabled:opacity-50 disabled:cursor-not-allowed bg-[var(--surface-elevated)]"
              >
                Back
              </button>

              <button
                onClick={handlePrimaryAction}
                disabled={isBusy}
                className="bg-[var(--accent)] text-[var(--accent-text)] px-8 py-4 rounded-2xl font-semibold"
              >
                {isBusy
                  ? "Saving..."
                  : currentStep === steps.length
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
