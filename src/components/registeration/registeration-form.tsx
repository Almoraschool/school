"use client";

import React, { useState } from "react";
import Heading3 from "../heading3";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import axios from "axios";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import {
  CheckCircle2,
  ClipboardList,
  FileCheck,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";

const formSchema = z.object({
  classes: z.string().min(1, "Please select the class applying for."),
  name: z.string().min(2, "Student name must be at least 2 characters.").max(60),
  fatherName: z
    .string()
    .min(2, "Father's name must be at least 2 characters.")
    .max(60),
  motherName: z
    .string()
    .min(2, "Mother's name must be at least 2 characters.")
    .max(60),
  gender: z.string().min(1, "Please select gender."),
  dob: z
    .string()
    .min(1, "Date of birth is required.")
    .refine((val) => {
      const date = new Date(val);
      return !isNaN(date.getTime()) && date < new Date();
    }, "Please enter a valid date of birth in the past."),
  email: z.string().email("Please enter a valid email address."),
  phoneNumber: z
    .string()
    .regex(/^[0-9]{10}$/, "Please enter a valid 10-digit mobile number."),
  category: z.string().min(1, "Please select a category."),
  lastSchoolName: z.string().max(100).optional().or(z.literal("")),
  fatherOccupation: z.string().min(1, "Please select father's occupation."),
  motherOccupation: z.string().min(1, "Please select mother's occupation."),
  annualIncome: z.string().min(1, "Please enter annual family income.").max(30),
  referedBy: z.string().max(60).optional().or(z.literal("")),
});

const classOptions = [
  "Play Group",
  "Nursery",
  "LKG",
  "UKG",
  "Class I",
  "Class II",
  "Class III",
  "Class IV",
  "Class V",
  "Class VI",
  "Class VII",
  "Class VIII",
  "Class IX",
  "Class X",
  "Class XI (Science)",
  "Class XI (Commerce)",
  "Class XI (Humanities)",
  "Class XII",
];

const occupationOptions = [
  "Government Service",
  "Private Service",
  "Business / Self-Employed",
  "Defence / Armed Forces",
  "Teaching / Education",
  "Medical / Healthcare",
  "Homemaker",
  "Other",
];

const RegisterationForm = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const today = new Date().toISOString().split("T")[0];

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      classes: "",
      name: "",
      fatherName: "",
      motherName: "",
      gender: "",
      dob: "",
      email: "",
      phoneNumber: "",
      category: "",
      lastSchoolName: "",
      fatherOccupation: "",
      motherOccupation: "",
      annualIncome: "",
      referedBy: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setSubmitStatus(null);
    try {
      await axios.post("/api/registeration", {
        classes: values.classes,
        name: values.name,
        fatherName: values.fatherName,
        motherName: values.motherName,
        gender: values.gender,
        dob: values.dob,
        email: values.email,
        phoneNumber: values.phoneNumber,
        category: values.category,
        lastSchoolName: values.lastSchoolName || "N/A",
        fatherOccupation: values.fatherOccupation,
        motherOccupation: values.motherOccupation,
        annualIncome: values.annualIncome,
        referedBy: values.referedBy || "Direct",
      });
      setSubmitStatus({
        type: "success",
        message:
          "Thank you! Your admission enquiry has been submitted. Our admissions office will contact you shortly.",
      });
      form.reset();
    } catch {
      setSubmitStatus({
        type: "error",
        message:
          "Unable to submit the form right now. Please try again or reach us via WhatsApp / Phone.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section className="container mx-auto px-4 sm:px-6 lg:px-10 py-10 space-y-12">
      <Heading3 title="Admission Registration & Enquiry" />

      {/* Registration Form */}
      <div className="bg-white border border-[#EBE4F9] rounded-3xl p-6 sm:p-10 shadow-sm">
        <div className="mb-8 space-y-1">
          <h4 className="text-xl sm:text-2xl font-bold text-[#3B2565]">
            Online Registration Form
          </h4>
          <p className="text-sm text-gray-500">
            Please fill in accurate student and parent details. Fields marked with * are required.
          </p>
        </div>

        {submitStatus && (
          <div
            className={`mb-6 p-4 rounded-2xl flex items-start gap-3 text-sm font-medium ${
              submitStatus.type === "success"
                ? "bg-green-50 text-green-800 border border-green-200"
                : "bg-red-50 text-red-800 border border-red-200"
            }`}
          >
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
            <span>{submitStatus.message}</span>
          </div>
        )}

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="classes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Class Applying For *</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select Class" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {classOptions.map((cls) => (
                          <SelectItem key={cls} value={cls}>
                            {cls}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Student Full Name *</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter student's full name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="dob"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Date of Birth *</FormLabel>
                    <FormControl>
                      <Input type="date" max={today} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="gender"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Gender *</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select Gender" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Male">Male</SelectItem>
                        <SelectItem value="Female">Female</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="fatherName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Father&apos;s Name *</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter father's full name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="motherName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Mother&apos;s Name *</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter mother's full name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="phoneNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Mobile Number *</FormLabel>
                    <FormControl>
                      <Input
                        type="tel"
                        maxLength={10}
                        placeholder="10-digit mobile number"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email Address *</FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        placeholder="parent@example.com"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Category *</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select Category" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="General">General</SelectItem>
                        <SelectItem value="OBC">OBC</SelectItem>
                        <SelectItem value="SC">SC</SelectItem>
                        <SelectItem value="ST">ST</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="lastSchoolName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Previous School Name (if applicable)</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Leave blank for Play Group / Nursery"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="fatherOccupation"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Father&apos;s Occupation *</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select Father's Occupation" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {occupationOptions.map((occ) => (
                          <SelectItem key={occ} value={occ}>
                            {occ}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="motherOccupation"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Mother&apos;s Occupation *</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select Mother's Occupation" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {occupationOptions.map((occ) => (
                          <SelectItem key={occ} value={occ}>
                            {occ}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="annualIncome"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Annual Family Income *</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., 5,00,000" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="referedBy"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Referred By (Optional)</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Parent / Alumni / Website"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="pt-2">
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full sm:w-auto bg-[#3B2565] hover:bg-[#2A1a49] text-white rounded-full px-10 py-6 text-base font-semibold shadow-md"
              >
                {isLoading ? "Submitting..." : "Submit Admission Enquiry"}
              </Button>
            </div>
          </form>
        </Form>
      </div>

      {/* Admission Guidelines Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#FDFBFF] border border-[#EBE4F9] rounded-2xl p-6 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-[#EBE4F9] text-[#3B2565] flex items-center justify-center">
            <ClipboardList className="w-5 h-5" />
          </div>
          <h4 className="text-lg font-bold text-[#3B2565]">
            Admission Procedure
          </h4>
          <ol className="text-sm text-gray-600 space-y-2 list-decimal list-inside leading-relaxed">
            <li>Submit the online registration form above or visit the school office.</li>
            <li>Interaction / assessment session for the student as per class level.</li>
            <li>Document verification and fee submission to confirm admission.</li>
          </ol>
        </div>

        <div className="bg-[#FDFBFF] border border-[#EBE4F9] rounded-2xl p-6 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-[#EBE4F9] text-[#3B2565] flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h4 className="text-lg font-bold text-[#3B2565]">
            Eligibility Criteria
          </h4>
          <ul className="text-sm text-gray-600 space-y-2 list-disc list-inside leading-relaxed">
            <li>
              <strong>Play Group / Nursery:</strong> Minimum 3+ years as of 31st March.
            </li>
            <li>
              <strong>LKG / UKG / Class I:</strong> Age-appropriate readiness as per CBSE &amp; NEP norms.
            </li>
            <li>
              <strong>Classes II to XII:</strong> Previous class pass certificate &amp; Transfer Certificate.
            </li>
          </ul>
        </div>

        <div className="bg-[#FDFBFF] border border-[#EBE4F9] rounded-2xl p-6 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-[#EBE4F9] text-[#3B2565] flex items-center justify-center">
            <FileCheck className="w-5 h-5" />
          </div>
          <h4 className="text-lg font-bold text-[#3B2565]">
            Required Documents
          </h4>
          <ul className="text-sm text-gray-600 space-y-2 list-disc list-inside leading-relaxed">
            <li>Birth Certificate (Municipal / Hospital).</li>
            <li>Previous school Transfer Certificate (TC) &amp; Report Card.</li>
            <li>Aadhaar Card copy of student &amp; parents.</li>
            <li>4 recent passport-size photographs.</li>
          </ul>
        </div>
      </div>

      {/* Prominent Quick Enquiry & WhatsApp Banner */}
      <div className="bg-gradient-to-r from-[#3B2565] to-[#52358A] rounded-3xl p-6 sm:p-8 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-lg">
        <div className="space-y-2 max-w-2xl">
          <span className="inline-block px-3 py-1 rounded-full bg-white/15 text-xs font-bold uppercase tracking-wider">
            Admissions Open • Session 2026-2027
          </span>
          <h3 className="text-2xl sm:text-3xl font-bold">
            Need Assistance with Admissions?
          </h3>
          <p className="text-white/85 text-sm sm:text-base">
            Connect directly with our Admissions Office in Almora for class
            availability, fee structure, or campus visit scheduling.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
          <a
            href="https://wa.me/918273953906?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20admissions%20at%20Beersheba%20School%2C%20Almora."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebe5b] text-white font-semibold px-6 py-3.5 rounded-full text-sm transition-all shadow-md w-full sm:w-auto whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>WhatsApp Enquiry</span>
          </a>
          <a
            href="tel:+918273953906"
            className="inline-flex items-center justify-center gap-2 bg-[#EE4D4D] hover:bg-[#d63b3b] text-white font-semibold px-6 py-3.5 rounded-full text-sm transition-all shadow-md w-full sm:w-auto whitespace-nowrap"
          >
            <Phone className="w-4 h-4 shrink-0" />
            <span>Call +91-8273953906</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default RegisterationForm;
