import { createContext, useState } from "react";

export const ApplicationContext = createContext();

export default function ApplicationProvider({ children }) {
  const [applicationData, setApplicationData] = useState(
    JSON.parse(localStorage.getItem("applicationData")) || {},
  );

  const updateApplicationData = (newData) => {
    const updated = {
      ...applicationData,
      ...newData,
    };

    setApplicationData(updated);

    localStorage.setItem("applicationData", JSON.stringify(updated));
  };

  return (
    <ApplicationContext.Provider
      value={{
        applicationData,
        updateApplicationData,
      }}
    >
      {children}
    </ApplicationContext.Provider>
  );
}
