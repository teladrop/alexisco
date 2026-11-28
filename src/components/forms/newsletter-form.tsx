"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";

const schema = z.object({ email: z.string().email("Please enter a valid email address") });
type FormData = z.infer<typeof schema>;

export function NewsletterForm() {
  const [done, setDone] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({ resolver: zodResolver(schema) });

  async function onSubmit(data: FormData) {
    try {
      const res = await fetch("/api/newsletter", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (!res.ok) throw new Error();
      setDone(true);
      toast.success("You're subscribed. Welcome!");
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  }

  if (done) return <p className="text-[#0878D1] font-semibold">Thank you for subscribing!</p>;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" noValidate>
      <div className="flex-1 space-y-1">
        <Input type="email" placeholder="Your email address" {...register("email")} className="h-12" />
        {errors.email && <p className="text-xs text-red-500 text-left">{errors.email.message}</p>}
      </div>
      <Button type="submit" size="lg" variant="default" disabled={isSubmitting} className="shrink-0">
        {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : "Subscribe"}
      </Button>
    </form>
  );
}
