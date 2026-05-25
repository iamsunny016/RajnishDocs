"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

type Theme = "dark" | "light";

interface ProgressData {
  [courseId: string]: string[]; // Array of completed lesson IDs
}

interface AppContextType {
  theme: Theme;
  toggleTheme: () => void;
  progress: ProgressData;
  toggleLessonCompleted: (courseId: string, lessonId: string) => void;
  resetCourseProgress: (courseId: string) => void;
  isLessonCompleted: (courseId: string, lessonId: string) => boolean;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  mobileSidebarOpen: boolean;
  setMobileSidebarOpen: (open: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  // Theme state
  const [theme, setTheme] = useState<Theme>("dark");
  const [themeLoaded, setThemeLoaded] = useState(false);

  // Progress state
  const [progress, setProgress] = useState<ProgressData>({});
  const [progressLoaded, setProgressLoaded] = useState(false);

  // Modals state
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Initialize theme from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem("rajnishdocs-theme") as Theme | null;
    if (savedTheme) {
      setTheme(savedTheme);
    } else {
      // Default to dark mode
      setTheme("dark");
    }
    setThemeLoaded(true);
  }, []);

  // Sync theme to DOM class list
  useEffect(() => {
    if (!themeLoaded) return;

    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("rajnishdocs-theme", theme);
  }, [theme, themeLoaded]);

  // Initialize progress from localStorage on mount
  useEffect(() => {
    const savedProgress = localStorage.getItem("rajnishdocs-progress");
    if (savedProgress) {
      try {
        setProgress(JSON.parse(savedProgress));
      } catch (e) {
        console.error("Error parsing progress storage", e);
      }
    }
    setProgressLoaded(true);
  }, []);

  // Sync progress to localStorage
  useEffect(() => {
    if (!progressLoaded) return;
    localStorage.setItem("rajnishdocs-progress", JSON.stringify(progress));
  }, [progress, progressLoaded]);

  // Toggle theme handler
  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  // Toggle lesson progress handler
  const toggleLessonCompleted = (courseId: string, lessonId: string) => {
    setProgress((prev) => {
      const courseLessons = prev[courseId] || [];
      const isCompleted = courseLessons.includes(lessonId);
      let updatedLessons: string[];

      if (isCompleted) {
        updatedLessons = courseLessons.filter((id) => id !== lessonId);
      } else {
        updatedLessons = [...courseLessons, lessonId];
      }

      return {
        ...prev,
        [courseId]: updatedLessons,
      };
    });
  };

  // Reset course progress
  const resetCourseProgress = (courseId: string) => {
    setProgress((prev) => ({
      ...prev,
      [courseId]: [],
    }));
  };

  // Check if lesson is completed
  const isLessonCompleted = (courseId: string, lessonId: string): boolean => {
    const courseLessons = progress[courseId] || [];
    return courseLessons.includes(lessonId);
  };

  // Global keybind for Cmd+K Search Modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        progress,
        toggleLessonCompleted,
        resetCourseProgress,
        isLessonCompleted,
        searchOpen,
        setSearchOpen,
        mobileSidebarOpen,
        setMobileSidebarOpen,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
