const bankStep = {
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
};

export default bankStep;
