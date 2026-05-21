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

const documentsStep = {
  key: "documents",
  label: "Documents",
  title: "Document Upload",
  subtitle: "Upload the documents needed to verify your application",
  documents: true,
};

export { documentRequirements };
export default documentsStep;
