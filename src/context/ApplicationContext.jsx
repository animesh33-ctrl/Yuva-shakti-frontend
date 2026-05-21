import { createContext, useEffect, useState } from "react";

export const ApplicationContext = createContext();

export default function ApplicationProvider({ children }) {
  const [applicationData, setApplicationData] = useState(
    JSON.parse(localStorage.getItem("applicationData")) || {},
  );
  const [applicationId, setApplicationIdState] = useState(
    localStorage.getItem("applicationId") || null,
  );

  const updateApplicationData = (newData) => {
    setApplicationData((prev) => {
      const updated = {
        ...prev,
        ...newData,
      };

      localStorage.setItem("applicationData", JSON.stringify(updated));

      return updated;
    });
  };

  const setApplicationId = (nextApplicationId) => {
    setApplicationIdState(nextApplicationId || null);
  };

  useEffect(() => {
    if (applicationId) {
      localStorage.setItem("applicationId", applicationId);
      return;
    }

    localStorage.removeItem("applicationId");
  }, [applicationId]);

  return (
    <ApplicationContext.Provider
      value={{
        applicationData,
        applicationId,
        updateApplicationData,
        setApplicationId,
      }}
    >
      {children}
    </ApplicationContext.Provider>
  );
}
