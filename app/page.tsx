"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import ProjectsShowcase from "./components/ProjectsShowcase";
import { Toast } from "./components/Toast";

function HomeContent() {
  const [showToast, setShowToast] = useState(false);
  const searchParams = useSearchParams();

  useEffect(() => {
    if (searchParams.get("success") === "true") {
      setShowToast(true);
      window.history.replaceState({}, "", window.location.pathname);
    }
  }, [searchParams]);

  return (
    <>
      <ProjectsShowcase />
      <Toast
        isVisible={showToast}
        onClose={() => setShowToast(false)}
        message="Message sent"
        description="Thanks for reaching out. I'll get back to you soon."
      />
    </>
  );
}

export default function Home() {
  return (
    <Suspense fallback={null}>
      <HomeContent />
    </Suspense>
  );
}
