import api from "./api";

export const startApplication = async () => {
  const response = await api.post("/apply/start");
  return response.data;
};

const buildApplicationPath = (applicationId, stepPath) => {
  if (applicationId) {
    return `/apply/${applicationId}${stepPath}`;
  }

  return `/apply${stepPath}`;
};

export const updatePersonalApplication = async (applicationId, data) => {
  const response = await api.put(
    buildApplicationPath(applicationId, "/personal"),
    data,
  );
  return response.data;
};

export const updateEducationApplication = async (applicationId, data) => {
  const response = await api.put(
    buildApplicationPath(applicationId, "/education"),
    data,
  );
  return response.data;
};

export const updateFinancialApplication = async (applicationId, data) => {
  const response = await api.put(
    buildApplicationPath(applicationId, "/financial"),
    data,
  );
  return response.data;
};


export const updateBankApplication = async (applicationId, data) => {
  const response = await api.put(
    buildApplicationPath(applicationId, "/bank"),
    data,
  );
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