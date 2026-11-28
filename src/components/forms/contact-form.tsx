"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Loader2, Send } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Textarea } from "@/src/components/ui/textarea";
import { Label } from "@/src/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/src/components/ui/select";

const schema = z.object({
  fullName: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  subject: z.string().min(1, "Please select a subject"),
  message: z.string().min(10, "Please enter a message of at least 10 characters"),
});

type FormData = z.infer<typeof schema>;

const subjects = [
  "General Enquiry",
  "Service Information",
  "Booking Request",
  "Quote Request",
  "Complaint or Feedback",
  "Partnership",
  "Other",
];

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, setValue, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  async function onSubmit(data: FormData) {
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Submission failed");
      setSubmitted(true);
      toast.success("Message received. We will be in touch shortly.");
    } catch {
      toast.error("Something went wrong. Please try again or contact us directly.");
    }
  }

  if (submitted) {
    return (
      <div className="text-center py-16 px-6 bg-[#EAF4FC] rounded-2xl border border-[#D1E4F5]">
        <div className="w-16 h-16 rounded-full bg-[#0878D1] flex items-center justify-center mx-auto mb-5">
          <Send className="w-7 h-7 text-white" />
        </div>
        <h3 className="font-serif text-2xl font-bold text-[#082C63] mb-3">Message Received</h3>
        <p className="text-[#64748B]">Thank you for reaching out. A member of our team will respond to your enquiry shortly.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <Label htmlFor="fullName">Full Name <span className="text-red-500">*</span></Label>
          <Input id="fullName" placeholder="Your full name" {...register("fullName")} aria-invalid={!!errors.fullName} />
          {errors.fullName && <p className="text-xs text-red-500">{errors.fullName.message}</p>}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="email">Email Address <span className="text-red-500">*</span></Label>
          <Input id="email" type="email" placeholder="your@email.com" {...register("email")} aria-invalid={!!errors.email} />
          {errors.email && <p className="text-xs text-red-500">{errors.email.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <Label htmlFor="phone">Phone Number</Label>
          <Input id="phone" type="tel" placeholder="Optional" {...register("phone")} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="subject">Subject <span className="text-red-500">*</span></Label>
          <Select onValueChange={(v) => setValue("subject", v)}>
            <SelectTrigger aria-invalid={!!errors.subject}>
              <SelectValue placeholder="Select a subject" />
            </SelectTrigger>
            <SelectContent>
              {subjects.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
            </SelectContent>
          </Select>
          {errors.subject && <p className="text-xs text-red-500">{errors.subject.message}</p>}
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="message">Message <span className="text-red-500">*</span></Label>
        <Textarea id="message" placeholder="How can we help you?" rows={5} {...register("message")} aria-invalid={!!errors.message} />
        {errors.message && <p className="text-xs text-red-500">{errors.message.message}</p>}
      </div>

      <Button type="submit" size="lg" variant="default" className="w-full sm:w-auto" disabled={isSubmitting}>
        {isSubmitting ? <><Loader2 className="w-4 h-4 animate-spin mr-2" />Sending...</> : <>Send Message <Send className="w-4 h-4 ml-2" /></>}
      </Button>
    </form>
  );
}
