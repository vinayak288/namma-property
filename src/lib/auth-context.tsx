"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { UserProfile, UserRole } from "@/types";
import { supabase, isSupabaseConfigured } from "./supabase";

interface AuthContextType {
  user: UserProfile | null;
  role: UserRole;
  isLoading: boolean;
  login: (email: string, password?: string, remember?: boolean) => Promise<{ success: boolean; error?: string }>;
  signup: (
    email: string,
    password: string,
    fullName: string,
    role: UserRole,
    phone?: string
  ) => Promise<{ success: boolean; error?: string }>;
  signInWithGoogle: (role?: UserRole) => Promise<{ success: boolean; error?: string }>;
  resetPassword: (email: string) => Promise<{ success: boolean; message: string }>;
  logout: () => Promise<void>;
  switchDemoRole: (role: UserRole) => void;
  isAuthModalOpen: boolean;
  authModalTab: "signin" | "signup";
  openAuthModal: (tab?: "signin" | "signup") => void;
  closeAuthModal: () => void;
}

export const DEMO_USERS: Record<UserRole, UserProfile> = {
  seeker: {
    id: "seeker-1",
    email: "seeker@nammaproperty.com",
    full_name: "Kavya Bellad",
    phone: "+91 94812 34567",
    role: "seeker",
    is_verified: true,
    is_blocked: false,
    created_at: new Date().toISOString(),
  },
  owner: {
    id: "owner-1",
    email: "owner@nammaproperty.com",
    full_name: "Basavaraj Patil",
    phone: "+91 98451 23456",
    role: "owner",
    is_verified: true,
    is_blocked: false,
    created_at: new Date().toISOString(),
  },
  pg_hostel_owner: {
    id: "owner-pghostel-1",
    email: "pghostel@nammaproperty.com",
    full_name: "Chandrashekar Patil",
    phone: "+91 94481 22334",
    role: "pg_hostel_owner",
    is_verified: true,
    is_blocked: false,
    created_at: new Date().toISOString(),
  },
  admin: {
    id: "admin-vinayak",
    email: "vinayaknaregal7777@gmail.com",
    full_name: "Vinayak S Naregal",
    phone: "+91 76766 63029",
    role: "admin",
    is_verified: true,
    is_blocked: false,
    created_at: new Date().toISOString(),
  },
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalTab, setAuthModalTab] = useState<"signin" | "signup">("signin");

  useEffect(() => {
    // Check saved session in localStorage
    const savedUser = localStorage.getItem("namma_user");
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser);
        if (
          parsed.role === "admin" ||
          parsed.email?.includes("vinayak") ||
          parsed.email?.includes("admin")
        ) {
          setUser(DEMO_USERS.admin);
          localStorage.setItem("namma_user", JSON.stringify(DEMO_USERS.admin));
        } else {
          setUser(parsed);
        }
      } catch (e) {
        console.warn("User parse error:", e);
      }
    } else {
      // Default to guest/seeker preview
      setUser(DEMO_USERS.seeker);
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, _password?: string, _remember: boolean = true) => {
    setIsLoading(true);

    if (isSupabaseConfigured && supabase) {
      try {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password: _password || "password123",
        });

        if (error) {
          setIsLoading(false);
          return { success: false, error: error.message };
        }

        if (data.user) {
          const profile: UserProfile = {
            id: data.user.id,
            email: data.user.email || email,
            full_name: data.user.user_metadata?.full_name || email.split("@")[0],
            phone: data.user.user_metadata?.phone,
            role: (data.user.user_metadata?.role as UserRole) || "seeker",
            is_verified: true,
            is_blocked: false,
            created_at: new Date().toISOString(),
          };
          setUser(profile);
          localStorage.setItem("namma_user", JSON.stringify(profile));
          setIsLoading(false);
          return { success: true };
        }
      } catch (err) {
        console.warn("Supabase auth error, falling back to simulated session:", err);
      }
    }

    // Role resolution based on email or default
    let targetRole: UserRole = "seeker";
    const lowerEmail = email.toLowerCase();
    if (
      lowerEmail.includes("vinayak") ||
      lowerEmail.includes("admin") ||
      lowerEmail === "vinayaknaregal7777@gmail.com"
    ) {
      setUser(DEMO_USERS.admin);
      localStorage.setItem("namma_user", JSON.stringify(DEMO_USERS.admin));
      setIsLoading(false);
      return { success: true };
    } else if (lowerEmail.includes("pghostel") || lowerEmail.includes("hostel")) {
      targetRole = "pg_hostel_owner";
    } else if (lowerEmail.includes("owner") || lowerEmail.includes("patil")) {
      targetRole = "owner";
    }

    const demoProfile: UserProfile = {
      ...DEMO_USERS[targetRole],
      id: `usr-${Date.now()}`,
      email,
      full_name: email.split("@")[0].replace(/[._]/g, " ").toUpperCase(),
    };

    setUser(demoProfile);
    localStorage.setItem("namma_user", JSON.stringify(demoProfile));
    setIsLoading(false);
    return { success: true };
  };

  const signup = async (
    email: string,
    _password: string,
    fullName: string,
    role: UserRole,
    phone?: string
  ) => {
    setIsLoading(true);

    if (isSupabaseConfigured && supabase) {
      try {
        const { data, error } = await supabase.auth.signUp({
          email,
          password: _password,
          options: {
            data: {
              full_name: fullName,
              role: role,
              phone: phone,
            },
          },
        });

        if (error) {
          setIsLoading(false);
          return { success: false, error: error.message };
        }

        if (data.user) {
          const profile: UserProfile = {
            id: data.user.id,
            email,
            full_name: fullName,
            phone,
            role,
            is_verified: false,
            is_blocked: false,
            created_at: new Date().toISOString(),
          };
          setUser(profile);
          localStorage.setItem("namma_user", JSON.stringify(profile));
          setIsLoading(false);
          return { success: true };
        }
      } catch (err) {
        console.warn("Supabase signup error, falling back:", err);
      }
    }

    const newProfile: UserProfile = {
      id: `usr-${Date.now()}`,
      email,
      full_name: fullName,
      phone: phone || "+91 98450 00000",
      role,
      is_verified: true,
      is_blocked: false,
      created_at: new Date().toISOString(),
    };

    setUser(newProfile);
    localStorage.setItem("namma_user", JSON.stringify(newProfile));
    setIsLoading(false);
    return { success: true };
  };

  const signInWithGoogle = async (role: UserRole = "seeker") => {
    setIsLoading(true);

    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.auth.signInWithOAuth({
          provider: "google",
          options: {
            redirectTo: `${window.location.origin}/dashboard`,
            queryParams: {
              access_type: "offline",
              prompt: "consent",
            },
          },
        });
        return { success: true };
      } catch (e) {
        console.warn("Supabase Google Auth redirect error:", e);
      }
    }

    // High fidelity Google profile simulation
    const googleProfile: UserProfile = {
      id: `google-${Date.now()}`,
      email: "google.user@gmail.com",
      full_name: "Google Authenticated User",
      phone: "+91 98860 12345",
      role: role,
      avatar_url: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200",
      is_verified: true,
      is_blocked: false,
      created_at: new Date().toISOString(),
    };

    setUser(googleProfile);
    localStorage.setItem("namma_user", JSON.stringify(googleProfile));
    setIsLoading(false);
    return { success: true };
  };

  const resetPassword = async (email: string) => {
    if (isSupabaseConfigured && supabase) {
      try {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/login?reset=true`,
        });
        if (error) return { success: false, message: error.message };
      } catch (e) {
        console.warn("Password reset error:", e);
      }
    }
    return {
      success: true,
      message: `A secure password reset link has been dispatched to ${email}. Please check your inbox.`,
    };
  };

  const logout = async () => {
    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.auth.signOut();
      } catch (e) {
        console.warn("Signout error:", e);
      }
    }
    setUser(null);
    localStorage.removeItem("namma_user");
  };

  const switchDemoRole = (newRole: UserRole) => {
    const selected = DEMO_USERS[newRole];
    setUser(selected);
    localStorage.setItem("namma_user", JSON.stringify(selected));
  };

  const openAuthModal = (tab: "signin" | "signup" = "signin") => {
    setAuthModalTab(tab);
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => setIsAuthModalOpen(false);

  return (
    <AuthContext.Provider
      value={{
        user,
        role: user?.role || "seeker",
        isLoading,
        login,
        signup,
        signInWithGoogle,
        resetPassword,
        logout,
        switchDemoRole,
        isAuthModalOpen,
        authModalTab,
        openAuthModal,
        closeAuthModal,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
