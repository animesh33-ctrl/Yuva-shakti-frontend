import { createContext, useCallback, useEffect, useState } from "react";

export const ApplicationContext = createContext();

export default function ApplicationProvider({ children }) {
  const [applicationData, setApplicationData] = useState({});
  const [applicationId, setApplicationIdState] = useState(
    localStorage.getItem("applicationId") || null,
  );
  const [themeMode, setThemeModeState] = useState(
    () => localStorage.getItem("themeMode") || "system",
  );
  const [resolvedTheme, setResolvedTheme] = useState(() => {
    const savedMode = localStorage.getItem("themeMode") || "system";

    if (savedMode !== "system") {
      return savedMode;
    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  });

  const updateApplicationData = useCallback((newData) => {
    setApplicationData((prev) => {
      return {
        ...prev,
        ...newData,
      };
    });
  }, []);

  const replaceApplicationData = useCallback((nextData) => {
    const updated = nextData || {};

    setApplicationData(updated);
    localStorage.setItem("applicationData", JSON.stringify(updated));
  }, []);

  const setApplicationId = useCallback((nextApplicationId) => {
    setApplicationIdState(nextApplicationId || null);
  }, []);

  const setThemeMode = useCallback((nextThemeMode) => {
    setThemeModeState(nextThemeMode || "system");
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeModeState((currentThemeMode) => {
      if (currentThemeMode === "system") {
        return resolvedTheme === "dark" ? "light" : "dark";
      }

      return currentThemeMode === "dark" ? "light" : "dark";
    });
  }, [resolvedTheme]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const updateResolvedTheme = () => {
      const nextResolvedTheme =
        themeMode === "system"
          ? mediaQuery.matches
            ? "dark"
            : "light"
          : themeMode;

      setResolvedTheme(nextResolvedTheme);
      document.documentElement.dataset.theme = nextResolvedTheme;
      document.documentElement.style.colorScheme = nextResolvedTheme;
    };

    updateResolvedTheme();

    const handleChange = () => {
      if (themeMode === "system") {
        updateResolvedTheme();
      }
    };

    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, [themeMode]);

  useEffect(() => {
    if (applicationId) {
      localStorage.setItem("applicationId", applicationId);
      return;
    }

    localStorage.removeItem("applicationId");
  }, [applicationId]);

  useEffect(() => {
    localStorage.setItem("themeMode", themeMode);
  }, [themeMode]);

  return (
    <ApplicationContext.Provider
      value={{
        applicationData,
        applicationId,
        resolvedTheme,
        setThemeMode,
        updateApplicationData,
        replaceApplicationData,
        setApplicationId,
        themeMode,
        toggleTheme,
      }}
    >
      {children}
    </ApplicationContext.Provider>
  );
}
