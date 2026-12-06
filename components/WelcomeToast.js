"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useSession } from "next-auth/react";
import { useSiteSettings } from "@/app/site-settings-provider";
import { useLanguage } from "@/app/language-provider";

export default function WelcomeToast() {
  const [showToast, setShowToast] = useState(false);
  const [message, setMessage] = useState("");
  const [toastDuration, setToastDuration] = useState(3000);
  const { data: session, status } = useSession();
  const { villageName, villageNameHindi } = useSiteSettings();
  const { language } = useLanguage();
  const localizedVillageName = language === "hi" ? villageNameHindi || villageName : villageName;

  const displayName =
    session?.user?.name || session?.user?.email?.split("@")[0] || null;

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const isWelcome = params.get("welcome") === "true";
    const isLogout = params.get("logout") === "true";

    if (isWelcome && status === "loading") return undefined;
    if (isWelcome && status === "authenticated") {
      setMessage(language === "hi"
        ? `${localizedVillageName} पोर्टल में आपका स्वागत है, ${displayName || "नमस्कार"}!`
        : `Welcome to ${localizedVillageName} Portal, ${displayName || "there"}!`);
      setToastDuration(5000);
      setShowToast(true);
      params.delete("welcome");
      const newSearch = params.toString();
      const newUrl = `${window.location.pathname}${newSearch ? `?${newSearch}` : ""}${window.location.hash || ""}`;
      window.history.replaceState({}, "", newUrl);
    }

    if (isLogout) {
      setMessage(language === "hi" ? "आप सफलतापूर्वक लॉग आउट हो गए हैं।" : "You have successfully logged out.");
      setToastDuration(3000);
      setShowToast(true);
      params.delete("logout");
      const newSearch = params.toString();
      const newUrl = `${window.location.pathname}${newSearch ? `?${newSearch}` : ""}${window.location.hash || ""}`;
      window.history.replaceState({}, "", newUrl);
    }

    if (isWelcome && status === "unauthenticated") {
      params.delete("welcome");
      const newSearch = params.toString();
      const newUrl = `${window.location.pathname}${newSearch ? `?${newSearch}` : ""}${window.location.hash || ""}`;
      window.history.replaceState({}, "", newUrl);
    }
    return undefined;
  }, [displayName, language, status, localizedVillageName]);

  useEffect(() => {
    if (!showToast) return undefined;
    const timeout = window.setTimeout(() => setShowToast(false), toastDuration);
    return () => window.clearTimeout(timeout);
  }, [showToast, toastDuration]);

  return (
    <AnimatePresence>
      {showToast && (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.25 }}
          className="mx-auto mb-10 max-w-6xl px-4 py-4 text-center text-sm font-semibold text-green-900 bg-white/95 dark:bg-gray-900/95 dark:text-green-100 border-b border-green-200 dark:border-green-800"
        >
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
