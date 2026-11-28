"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Loader2, CalendarDays, CheckCircle2 } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Textarea } from "@/src/components/ui/textarea";
import { Label } from "@/src/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/src/components/ui/select";
import { services } from "@/src/data/services";

const schema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Valid email required"),
  phone: z.string().min(7, "Phone number is required"),
  service: z.string().min(1, "Please select a service"),
  propertyType: z.string().min(1, "Please select property type"),
  propertySize: z.string().min(1, "Please select property size"),
  preferredDate: z.string().min(1, "Preferred date is required"),
  preferredTime: z.string().min(1, "Preferred time is required"),
  location: z.string().min(5, "Service address is required"),
  instructions: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

const propertyTypes = ["Flat / Apartment", "House", "Office", "Retail / Commercial", "Other"];
const propertySizes = ["Studio / 1 Bedroom", "2 Bedrooms", "3 Bedrooms", "4+ Bedrooms", "Small Office (<500 sqft)", "Medium Office (500-2000 sqft)", "Large Office (2000+ sqft)"];
const timeSlots = ["8:00 AM – 10:00 AM", "10:00 AM – 12:00 PM", "12:00 PM – 2:00 PM", "2:00 PM – 4:00 PM", "4:00 PM – 6:00 PM", "Flexible"];

export function BookingForm({ defaultService }: { defaultService?: string }) {
  const [submitted, setSubmitted] = useState(false);
  const [refNumber, setRefNumber] = useState("");
  const { register, handleSubmit, setValue, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { service: defaultService ?? "" },
  });

  async function onSubmit(data: FormData) {
    try {
      const res = await fetch("/api/book-service", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error("Submission failed");
      setRefNumber(json.reference ?? "REQ-" + Date.now().toString().slice(-6));
      setSubmitted(true);
    } catch {
      toast.error("Something went wrong. Please try again or call us directly.");
    }
  }

  if (submitted) {
    return (
      <div className="text-center py-16 px-6 bg-[#EAF4FC] rounded-2xl border border-[#D1E4F5]">
        <div className="w-16 h-16 rounded-full bg-[#0878D1] flex items-center justify-center mx-auto mb-5">
          <CheckCircle2 className="w-8 h-8 text-white" />
        </div>
        <h3 className="font-serif text-2xl font-bold text-[#082C63] mb-3">Request Received</h3>
        <p className="text-[#64748B] mb-3">
          Thank you for your booking request. This is a request only — your booking is not yet confirmed. A member of our team will contact you to confirm availability and details.
        </p>
        {refNumber && (
          <div className="inline-block bg-white border border-[#D1E4F5] rounded-xl px-5 py-3 mt-2">
            <span className="text-xs text-[#64748B]">Reference Number</span>
            <div className="font-mono font-bold text-[#082C63] text-lg">{refNumber}</div>
          </div>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
      <div>
        <h3 className="font-semibold text-[#082C63] text-sm uppercase tracking-wide mb-4 pb-2 border-b border-[#EAF4FC]">Your Details</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <Field label="Full Name" required error={errors.fullName?.message}>
            <Input placeholder="Your full name" {...register("fullName")} />
          </Field>
          <Field label="Email Address" required error={errors.email?.message}>
            <Input type="email" placeholder="your@email.com" {...register("email")} />
          </Field>
          <Field label="Phone Number" required error={errors.phone?.message} className="sm:col-span-2">
            <Input type="tel" placeholder="+44 7000 000000" {...register("phone")} />
          </Field>
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-[#082C63] text-sm uppercase tracking-wide mb-4 pb-2 border-b border-[#EAF4FC]">Service Details</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <Field label="Service Required" required error={errors.service?.message}>
            <Select onValueChange={(v) => setValue("service", v)} defaultValue={defaultService}>
              <SelectTrigger><SelectValue placeholder="Select a service" /></SelectTrigger>
              <SelectContent>
                {services.map((s) => <SelectItem key={s.slug} value={s.title}>{s.title}</SelectItem>)}
              </SelectContent>
            </Select>
          </Field>
          <Field label="Property Type" required error={errors.propertyType?.message}>
            <Select onValueChange={(v) => setValue("propertyType", v)}>
              <SelectTrigger><SelectValue placeholder="Select property type" /></SelectTrigger>
              <SelectContent>
                {propertyTypes.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
              </SelectContent>
            </Select>
          </Field>
          <Field label="Property Size" required error={errors.propertySize?.message}>
            <Select onValueChange={(v) => setValue("propertySize", v)}>
              <SelectTrigger><SelectValue placeholder="Select size" /></SelectTrigger>
              <SelectContent>
                {propertySizes.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
              </SelectContent>
            </Select>
          </Field>
          <Field label="Service Address" required error={errors.location?.message}>
            <Input placeholder="Your full address" {...register("location")} />
          </Field>
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-[#082C63] text-sm uppercase tracking-wide mb-4 pb-2 border-b border-[#EAF4FC]">Preferred Schedule</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <Field label="Preferred Date" required error={errors.preferredDate?.message}>
            <Input type="date" {...register("preferredDate")} />
          </Field>
          <Field label="Preferred Time" required error={errors.preferredTime?.message}>
            <Select onValueChange={(v) => setValue("preferredTime", v)}>
              <SelectTrigger><SelectValue placeholder="Select time window" /></SelectTrigger>
              <SelectContent>
                {timeSlots.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
              </SelectContent>
            </Select>
          </Field>
        </div>
      </div>

      <div>
        <Field label="Additional Instructions" error={undefined}>
          <Textarea placeholder="Any specific requirements, access instructions or notes..." {...register("instructions")} rows={4} />
        </Field>
      </div>

      <div className="bg-[#EAF4FC] rounded-xl p-4 text-xs text-[#64748B] flex gap-3 items-start">
        <CalendarDays className="w-4 h-4 text-[#0878D1] shrink-0 mt-0.5" />
        <span>Submitting this form sends a <strong className="text-[#082C63]">booking request only</strong>. Your booking is not confirmed until you receive a confirmation from our team.</span>
      </div>

      <Button type="submit" size="lg" variant="default" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? <><Loader2 className="w-4 h-4 animate-spin mr-2" />Submitting...</> : "Submit Booking Request"}
      </Button>
    </form>
  );
}

function Field({ label, required, error, children, className }: {
  label: string; required?: boolean; error?: string; children: React.ReactNode; className?: string;
}) {
  return (
    <div className={`space-y-1.5 ${className ?? ""}`}>
      <Label>{label} {required && <span className="text-red-500">*</span>}</Label>
      {children}
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}
