"use client";

import { useState, type FormEvent } from "react";
import { House } from "lucide-react";
import { services } from "@/data/services";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { fieldClassName, fieldDescribedBy, FormField } from "@/components/ui/Field";
import { IconTile } from "@/components/ui/IconTile";
import { Notice } from "@/components/ui/Notice";

const pinHint = "Enter six digits. Your PIN is kept in this page preview.";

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
    <section id="homecare-availability" className="relative isolate scroll-mt-28 overflow-hidden bg-brand-soft py-16 sm:py-20 lg:py-24">
      <div aria-hidden="true" className="mv-watermark absolute inset-0 -z-10" />
      <Container>
        <div className="mx-auto max-w-3xl rounded-3xl bg-brand-white p-6 ring-1 ring-brand-border brand-shadow sm:p-8 lg:p-10">
          <div className="flex items-start gap-4">
            <IconTile Icon={House} tone="primary" size="lg" />
            <div>
              <p className="mv-eyebrow text-brand-primary">Home visits</p>
              <h2 className="mt-2 text-2xl font-bold text-brand-primary sm:text-3xl">Check home visit availability</h2>
            </div>
          </div>
          <p className="mt-5 text-sm leading-6 text-brand-muted sm:text-base">
            Enter your PIN code and choose a service to check whether home visits may be available in your area.
          </p>
          <form noValidate onSubmit={handleSubmit} className="mt-7 grid gap-5 sm:grid-cols-2">
            <FormField label="Healthcare service" htmlFor="homecare-service" error={serviceError}>
              <select
                id="homecare-service"
                value={selectedService}
                onChange={(event) => {
                  setSelectedService(event.target.value);
                  setServiceError("");
                  setShowPreviewMessage(false);
                }}
                aria-invalid={Boolean(serviceError)}
                aria-describedby={fieldDescribedBy("homecare-service", { error: serviceError })}
                className={fieldClassName}
              >
                <option value="">Select a service</option>
                {services.map((service) => (
                  <option key={service.slug} value={service.name}>{service.name}</option>
                ))}
              </select>
            </FormField>
            <FormField label="Six-digit PIN code" htmlFor="homecare-pin" error={pinError} hint={pinHint}>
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
                aria-describedby={fieldDescribedBy("homecare-pin", { error: pinError, hint: pinHint })}
                className={fieldClassName}
              />
            </FormField>
            <div className="sm:col-span-2">
              <Button type="submit" className="w-full sm:w-auto">Check Availability</Button>
            </div>
          </form>
          {showPreviewMessage ? (
            <div role="status" aria-live="polite" className="mt-6">
              <Notice title="We will confirm coverage with you">
                Live coverage checks are not connected yet. Call Medivue to confirm home visits for {selectedService} in PIN code {pinCode}.
              </Notice>
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
