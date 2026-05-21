import api from "./api";

export const startApplication = async () => {
  const response = await api.post("/apply/start");
  return response.data;
};

export const updatePersonalApplication = async (data) => {
  const response = await api.put("/apply/personal", data);
  return response.data;
};

export const updateEducationApplication = async (data) => {
  const response = await api.put("/apply/education", data);
  return response.data;
};

export const updateFinancialApplication = async (data) => {
  const response = await api.put("/apply/financial", data);
  return response.data;
};

export const updateBankApplication = async (data) => {
  const response = await api.put("/apply/bank", data);
  return response.data;
};

export const uploadApplicationDocuments = async (formData) => {
  const response = await api.post("/apply/documents", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};

export const submitApplication = async () => {
  const response = await api.post("/apply/submit");
  return response.data;
};

export const getMyApplication = async () => {
  const response = await api.get("/apply/me");
  return response.data;
};