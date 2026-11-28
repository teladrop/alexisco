"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Loader2, Upload, CheckCircle2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Textarea } from "@/src/components/ui/textarea";
import { Label } from "@/src/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/src/components/ui/select";
import { Progress } from "@/src/components/ui/progress";
import { jobs } from "@/src/data/jobs";

const MAX_FILE_MB = 5;
const ACCEPTED = ["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"];

const schema = z.object({
  fullName: z.string().min(2, "Full name required"),
  email: z.string().email("Valid email required"),
  phone: z.string().min(7, "Phone required"),
  location: z.string().min(2, "Location required"),
  position: z.string().min(1, "Please select a position"),
  employmentType: z.string().min(1, "Please select employment preference"),
  availability: z.string().min(1, "Availability required"),
  experience: z.string().min(20, "Please describe your previous experience (min 20 characters)"),
  whyUs: z.string().min(20, "Please tell us why you want to work with us (min 20 characters)"),
  education: z.string().min(2, "Please enter your highest qualification"),
  skills: z.string().min(5, "Please list your relevant skills"),
  references: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

const steps = ["Personal Details", "Application", "Background", "Documents"];

export function ApplicationForm({ defaultPosition }: { defaultPosition?: string }) {
  const [step, setStep] = useState(0);
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [cvError, setCvError] = useState("");
  const router = useRouter();

  const { register, handleSubmit, setValue, trigger, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { position: defaultPosition ?? "" },
  });

  const progress = ((step + 1) / steps.length) * 100;

  async function validateStep() {
    const fieldsByStep: (keyof FormData)[][] = [
      ["fullName", "email", "phone", "location"],
      ["position", "employmentType", "availability", "experience", "whyUs"],
      ["education", "skills"],
      [],
    ];
    return trigger(fieldsByStep[step]);
  }

  async function next() {
    const valid = await validateStep();
    if (valid) setStep((s) => Math.min(s + 1, steps.length - 1));
  }

  function prev() { setStep((s) => Math.max(s - 1, 0)); }

  function handleFile(e: React.ChangeEvent<HTMLInputElement>, setter: (f: File | null) => void, errorSetter: (e: string) => void) {
    const file = e.target.files?.[0] ?? null;
    if (!file) return;
    if (!ACCEPTED.includes(file.type)) { errorSetter("Please upload a PDF or Word document."); return; }
    if (file.size > MAX_FILE_MB * 1024 * 1024) { errorSetter(`File must be under ${MAX_FILE_MB}MB.`); return; }
    errorSetter("");
    setter(file);
  }

  async function onSubmit(data: FormData) {
    if (!cvFile) { setCvError("CV/Resume is required."); return; }
    try {
      const formData = new FormData();
      Object.entries(data).forEach(([k, v]) => formData.append(k, v ?? ""));
      formData.append("cv", cvFile);
      const res = await fetch("/api/careers/apply", { method: "POST", body: formData });
      if (!res.ok) throw new Error();
      router.push("/careers/application-success");
    } catch {
      toast.error("Submission failed. Please try again or contact us directly.");
    }
  }

  return (
    <div>
      {/* Progress */}
      <div className="mb-8">
        <div className="flex justify-between mb-2">
          {steps.map((s, i) => (
            <span key={s} className={`text-xs font-medium ${i <= step ? "text-[#0878D1]" : "text-[#64748B]"}`}>{s}</span>
          ))}
        </div>
        <Progress value={progress} />
        <p className="text-xs text-[#64748B] mt-1">Step {step + 1} of {steps.length}</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        {/* Step 0 — Personal */}
        {step === 0 && (
          <div className="space-y-5">
            <h3 className="font-serif text-xl font-bold text-[#082C63]">Personal Information</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Field label="Full Name" required error={errors.fullName?.message}><Input placeholder="Your full name" {...register("fullName")} /></Field>
              <Field label="Email Address" required error={errors.email?.message}><Input type="email" placeholder="your@email.com" {...register("email")} /></Field>
              <Field label="Phone Number" required error={errors.phone?.message}><Input type="tel" placeholder="+44 7000 000000" {...register("phone")} /></Field>
              <Field label="Residential Location" required error={errors.location?.message}><Input placeholder="City, County" {...register("location")} /></Field>
            </div>
          </div>
        )}

        {/* Step 1 — Application */}
        {step === 1 && (
          <div className="space-y-5">
            <h3 className="font-serif text-xl font-bold text-[#082C63]">Application Details</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Field label="Position Applying For" required error={errors.position?.message}>
                <Select onValueChange={(v) => setValue("position", v)} defaultValue={defaultPosition}>
                  <SelectTrigger><SelectValue placeholder="Select a position" /></SelectTrigger>
                  <SelectContent>
                    {jobs.map((j) => <SelectItem key={j.slug} value={j.title}>{j.title}</SelectItem>)}
                    <SelectItem value="Speculative Application">Speculative Application</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Employment Preference" required error={errors.employmentType?.message}>
                <Select onValueChange={(v) => setValue("employmentType", v)}>
                  <SelectTrigger><SelectValue placeholder="Select preference" /></SelectTrigger>
                  <SelectContent>
                    {["Full-time", "Part-time", "Flexible", "Open to discussion"].map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Availability / Start Date" required error={errors.availability?.message} className="sm:col-span-2">
                <Input placeholder="e.g. Available immediately, 2 weeks notice" {...register("availability")} />
              </Field>
            </div>
            <Field label="Previous Work Experience" required error={errors.experience?.message}>
              <Textarea placeholder="Describe your previous relevant experience..." rows={4} {...register("experience")} />
            </Field>
            <Field label="Why do you want to work with Alexis & Co?" required error={errors.whyUs?.message}>
              <Textarea placeholder="Tell us what attracts you to this role and company..." rows={4} {...register("whyUs")} />
            </Field>
          </div>
        )}

        {/* Step 2 — Background */}
        {step === 2 && (
          <div className="space-y-5">
            <h3 className="font-serif text-xl font-bold text-[#082C63]">Professional Background</h3>
            <Field label="Highest Educational Qualification" required error={errors.education?.message}>
              <Input placeholder="e.g. GCSE, A-Level, Degree, etc." {...register("education")} />
            </Field>
            <Field label="Relevant Skills" required error={errors.skills?.message}>
              <Textarea placeholder="List skills relevant to the position you are applying for..." rows={3} {...register("skills")} />
            </Field>
            <Field label="Professional References" error={undefined}>
              <Textarea placeholder="Name, role, and contact details for up to 2 references (optional)" rows={3} {...register("references")} />
              <p className="text-xs text-[#64748B] mt-1">References are optional at this stage and will only be contacted if you proceed to offer.</p>
            </Field>
          </div>
        )}

        {/* Step 3 — Documents */}
        {step === 3 && (
          <div className="space-y-6">
            <h3 className="font-serif text-xl font-bold text-[#082C63]">Upload Documents</h3>

            <div className="space-y-1.5">
              <Label>CV / Resume <span className="text-red-500">*</span></Label>
              <label className="flex flex-col items-center justify-center gap-3 p-6 border-2 border-dashed border-[#D1E4F5] rounded-xl bg-[#F7F9FC] hover:border-[#0878D1] cursor-pointer transition-colors">
                <Upload className="w-8 h-8 text-[#0878D1]" />
                <div className="text-center">
                  <p className="text-sm font-medium text-[#14243D]">{cvFile ? cvFile.name : "Click to upload your CV"}</p>
                  <p className="text-xs text-[#64748B]">PDF or Word document, max 5MB</p>
                </div>
                <input type="file" className="sr-only" accept=".pdf,.doc,.docx" onChange={(e) => handleFile(e, setCvFile, setCvError)} />
              </label>
              {cvError && <p className="text-xs text-red-500">{cvError}</p>}
              {cvFile && <p className="text-xs text-green-600 flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5" />{cvFile.name} ready to upload</p>}
            </div>

            <div className="bg-[#EAF4FC] rounded-xl p-4 text-xs text-[#64748B] space-y-1">
              <p className="font-semibold text-[#082C63]">Document Security</p>
              <p>Uploaded documents are stored securely and used only for recruitment purposes. They will not be shared publicly or with third parties without your consent.</p>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex justify-between mt-8 pt-6 border-t border-[#EAF4FC]">
          <Button type="button" variant="outline" onClick={prev} disabled={step === 0}>
            Back
          </Button>
          {step < steps.length - 1 ? (
            <Button type="button" variant="default" onClick={next}>
              Continue
            </Button>
          ) : (
            <Button type="submit" variant="default" disabled={isSubmitting}>
              {isSubmitting ? <><Loader2 className="w-4 h-4 animate-spin mr-2" />Submitting...</> : "Submit Application"}
            </Button>
          )}
        </div>
      </form>
    </div>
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
