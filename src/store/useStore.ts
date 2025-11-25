import { create } from "zustand";

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

interface StoreState {
  // Theme
  theme: "light" | "dark";
  toggleTheme: () => void;
  setTheme: (theme: "light" | "dark") => void;

  // Authentication
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => void;
  logout: () => void;

  // Sidebar
  sidebarCollapsed: boolean;
  toggleSidebar: () => void;
}

export const useStore = create<StoreState>((set) => ({
  // Theme state
  theme: "light",
  toggleTheme: () =>
    set((state) => {
      const newTheme = state.theme === "light" ? "dark" : "light";
      // Save to localStorage
      try {
        localStorage.setItem("theme", newTheme);
      } catch (e) {}
      return { theme: newTheme };
    }),
  setTheme: (theme) => {
    try {
      localStorage.setItem("theme", theme);
    } catch (e) {}
    set({ theme });
  },

  // Authentication state
  user: null,
  isAuthenticated: false,
  login: (email: string, password: string) => {
    // Dummy authentication - accept any credentials
    const dummyUser: User = {
      id: "1",
      name: "Admin User",
      email: email,
      role: "Administrator",
    };
    set({ user: dummyUser, isAuthenticated: true });
  },
  logout: () => set({ user: null, isAuthenticated: false }),

  // Sidebar state
  sidebarCollapsed: false,
  toggleSidebar: () =>
    set((state) => {
      const newValue = !state.sidebarCollapsed;
      try {
        localStorage.setItem("sidebarCollapsed", String(newValue));
      } catch (e) {}
      return { sidebarCollapsed: newValue };
    }),
}));

// Initialize from localStorage
if (typeof window !== "undefined") {
  try {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light" || savedTheme === "dark") {
      useStore.getState().setTheme(savedTheme);
    }
    const savedSidebar = localStorage.getItem("sidebarCollapsed");
    if (savedSidebar) {
      useStore.setState({ sidebarCollapsed: savedSidebar === "true" });
    }
  } catch (e) {
    // Ignore localStorage errors
  }
}
