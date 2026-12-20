
"use client";

import { useState, type FormEvent } from "react";
import type { FormErrors } from "@/app/types";

type FormField = keyof FormErrors;

export function useContactForm() {
  const [errors, setErrors] = useState<FormErrors>({});
  const [sending, setSending] = useState(false);

  const clearError = (field: FormField) => {
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    const form = event.currentTarget;

    const name = form.elements.namedItem("name");
    const email = form.elements.namedItem("email");
    const message = form.elements.namedItem("message");

    if (
      !(name instanceof HTMLInputElement) ||
      !(email instanceof HTMLInputElement) ||
      !(message instanceof HTMLInputElement)
    ) {
      event.preventDefault();
      return;
    }

    const nextErrors: FormErrors = {};

    if (!name.value.trim()) {
      nextErrors.name = "Please enter your name.";
    }

    if (!email.value.trim() || !email.validity.valid) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!message.value.trim()) {
      nextErrors.message = "Please enter your message.";
    }

    if (Object.keys(nextErrors).length > 0) {
      event.preventDefault();
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSending(true);
  };

  return {
    errors,
    sending,
    clearError,
    handleSubmit,
  };
}
