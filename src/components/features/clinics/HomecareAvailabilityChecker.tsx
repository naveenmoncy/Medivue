"use client";

import { useState, type FormEvent } from "react";
import { services } from "@/data/services";
import { Button } from "@/components/ui/Button";

export function HomecareAvailabilityChecker() {
  const [selectedService, setSelectedService] = useState("");
  const [pinCode, setPinCode] = useState("");
  const [serviceError, setServiceError] = useState("");
  const [pinError, setPinError] = useState("");
  const [showPreviewMessage, setShowPreviewMessage] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const isServiceValid = services.some((service) => service.name === selectedService);
    const nextServiceError = isServiceValid ? "" : "Please select a listed healthcare service.";
    const nextPinError = /^\d{6}$/.test(pinCode)
      ? ""
      : "Enter a six-digit Indian PIN code using numbers only.";

    setServiceError(nextServiceError);
    setPinError(nextPinError);
    setShowPreviewMessage(!nextServiceError && !nextPinError);
  }

  return (
    <section id="homecare-availability" className="scroll-mt-24 bg-brand-soft py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl rounded-3xl border border-brand-border bg-brand-white p-6 brand-shadow sm:p-8 lg:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-primary">Homecare Preview</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-brand-text sm:text-3xl">
            Check Homecare Availability
          </h2>
          <p className="mt-3 text-sm leading-6 text-brand-muted sm:text-base">
            Enter your PIN code and select a healthcare service to learn more about homecare availability in your area.
          </p>
          <form noValidate onSubmit={handleSubmit} className="mt-7 grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="homecare-service" className="mb-2 block text-sm font-semibold text-brand-text">
                Healthcare service
              </label>
              <select
                id="homecare-service"
                value={selectedService}
                onChange={(event) => {
                  setSelectedService(event.target.value);
                  setServiceError("");
                  setShowPreviewMessage(false);
                }}
                aria-invalid={Boolean(serviceError)}
                aria-describedby={serviceError ? "homecare-service-error" : undefined}
                className="min-h-12 w-full rounded-xl border border-brand-border bg-brand-white px-4 text-brand-text outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20"
              >
                <option value="">Select a service</option>
                {services.map((service) => (
                  <option key={service.slug} value={service.name}>{service.name}</option>
                ))}
              </select>
              {serviceError ? <p id="homecare-service-error" className="mt-2 text-sm text-red-700">{serviceError}</p> : null}
            </div>
            <div>
              <label htmlFor="homecare-pin" className="mb-2 block text-sm font-semibold text-brand-text">
                Six-digit PIN code
              </label>
              <input
                id="homecare-pin"
                type="text"
                inputMode="numeric"
                autoComplete="postal-code"
                maxLength={6}
                value={pinCode}
                onChange={(event) => {
                  setPinCode(event.target.value.replace(/\D/g, "").slice(0, 6));
                  setPinError("");
                  setShowPreviewMessage(false);
                }}
                placeholder="e.g. 560001"
                aria-invalid={Boolean(pinError)}
                aria-describedby={pinError ? "homecare-pin-error" : "homecare-pin-hint"}
                className="min-h-12 w-full rounded-xl border border-brand-border bg-brand-white px-4 text-brand-text outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20"
              />
              {pinError ? (
                <p id="homecare-pin-error" className="mt-2 text-sm text-red-700">{pinError}</p>
              ) : (
                <p id="homecare-pin-hint" className="mt-2 text-sm text-brand-muted">Enter six digits. Your PIN is kept in this page preview.</p>
              )}
            </div>
            <div className="sm:col-span-2">
              <Button type="submit" className="w-full sm:w-auto">Check Availability</Button>
            </div>
          </form>
          {showPreviewMessage ? (
            <div role="status" aria-live="polite" className="mt-6 rounded-2xl border border-brand-secondary bg-brand-soft p-5">
              <h3 className="font-semibold text-brand-text">Availability preview only</h3>
              <p className="mt-2 text-sm leading-6 text-brand-muted">
                Thank you. Live homecare availability checking is not connected in this website preview yet. No availability decision has been made for PIN code {pinCode} and {selectedService}. Please contact Medivue to confirm availability.
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
