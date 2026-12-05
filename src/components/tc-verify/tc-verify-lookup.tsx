"use client";

import React, { useState } from "react";
import { Search, ShieldCheck, FileText, Lock } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const TCVerifyLookup = () => {
  const [searchBy, setSearchBy] = useState("tc");
  const [query, setQuery] = useState("");

  const placeholders: Record<string, string> = {
    tc: "e.g. TC-2024-001",
    name: "Enter student full name",
    admission: "e.g. ADM-2024-001",
  };

  const labels: Record<string, string> = {
    tc: "TC NUMBER",
    name: "STUDENT NAME",
    admission: "ADMISSION NUMBER",
  };

  return (
    <div className="bg-white">
      {/* Top Purple Hero */}
      <div className="relative bg-[#3B2565] pt-14 pb-36 px-4 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: `radial-gradient(circle, #ffffff 1px, transparent 1px)`,
            backgroundSize: "24px 24px",
          }}
        />

        <div className="container mx-auto relative z-10 flex flex-col items-center text-center max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 rounded-full px-4 py-1.5 mb-6">
            <Lock className="w-3.5 h-3.5 text-white/85" />
            <span className="text-white text-[11px] font-semibold tracking-widest uppercase">
              Official Verification Portal
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Transfer Certificate
            <span className="block text-[#FACC15] mt-1">Verification</span>
          </h1>

          <p className="text-white/80 text-sm sm:text-base mt-4 max-w-xl leading-relaxed">
            Instantly verify the authenticity of Transfer Certificates issued by
            Beersheba Senior Secondary School, Almora.
          </p>

          <div className="flex flex-wrap justify-center gap-3 mt-7">
            {[
              { icon: ShieldCheck, text: "Secure & Authenticated" },
              { icon: FileText, text: "Officially Issued Records" },
              { icon: Lock, text: "Privacy Protected" },
            ].map((pill, idx) => (
              <div
                key={idx}
                className="inline-flex items-center gap-2 bg-white/10 border border-white/10 rounded-full px-4 py-1.5 text-white/90 text-xs font-medium"
              >
                <pill.icon className="w-3.5 h-3.5 text-[#FACC15]" />
                <span>{pill.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Overlapping Lookup Card + Notice */}
      <div className="container mx-auto px-4 -mt-24 pb-16 relative z-20 flex flex-col items-center">
        <div className="w-full max-w-2xl bg-white rounded-2xl shadow-[0_20px_50px_rgba(59,37,101,0.12)] border border-gray-100 overflow-hidden">
          <div className="p-6 sm:p-8 border-b border-gray-100 flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-[#F3EFFB] text-[#3B2565] flex items-center justify-center shrink-0">
              <Search className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#3B2565]">
                Certificate Lookup
              </h2>
              <p className="text-xs sm:text-sm text-gray-500">
                Search using TC number, name or admission number
              </p>
            </div>
          </div>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="p-6 sm:p-8 space-y-5"
          >
            <div className="space-y-2">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500">
                Search By
              </label>
              <Select value={searchBy} onValueChange={setSearchBy}>
                <SelectTrigger className="w-full h-12 rounded-xl border-gray-200 bg-white text-sm font-medium text-[#3B2565]">
                  <SelectValue placeholder="TC Number" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="tc">TC Number</SelectItem>
                  <SelectItem value="name">Student Name</SelectItem>
                  <SelectItem value="admission">Admission Number</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500">
                {labels[searchBy]}
              </label>
              <Input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={placeholders[searchBy]}
                className="w-full h-12 rounded-xl border-gray-200 bg-[#F9FAFB] text-sm"
              />
            </div>

            <Button
              type="submit"
              className="w-full h-12 rounded-xl bg-[#4A2B84] hover:bg-[#3B2565] text-white font-bold text-xs uppercase tracking-widest gap-2 shadow-md"
            >
              <Search className="w-4 h-4" />
              <span>Verify Certificate</span>
            </Button>
          </form>
        </div>

        <div className="w-full max-w-2xl mt-6 bg-[#F3F4F8] rounded-xl px-5 py-4 flex items-start gap-3 text-xs sm:text-sm text-gray-600">
          <ShieldCheck className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            This verification system is provided by Beersheba Senior Secondary
            School for official use. For any discrepancies, please contact the
            school office directly.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TCVerifyLookup;
