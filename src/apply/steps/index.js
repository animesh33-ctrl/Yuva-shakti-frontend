import personalStep from "./PersonalStep";
import educationStep from "./EducationStep";
import financialStep from "./FinancialStep";
import bankStep from "./BankStep";
import documentsStep, { documentRequirements } from "./DocumentsStep";

export const steps = [
  personalStep,
  educationStep,
  financialStep,
  bankStep,
  documentsStep,
];

export { documentRequirements };