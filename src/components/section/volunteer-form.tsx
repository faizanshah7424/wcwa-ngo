"use client";

import { useState } from "react";
import {
  HeartHandshake,
  Send,
  CheckCircle2,
} from "lucide-react";

import Container from "../common/container";
import FadeUp from "../common/fade-up";

export default function VolunteerForm() {
  const [loading, setLoading] =
    useState(false);

  const [success, setSuccess] =
    useState(false);

  const [formData, setFormData] =
    useState({
      fullName: "",
      email: "",
      phone: "",
      city: "",
      interest: "",
      motivation: "",
    });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    setLoading(true);

    try {
      const response =
        await fetch(
          "/api/volunteer",
          {
            method: "POST",
            headers: {
              "Content-Type":
                "application/json",
            },
            body: JSON.stringify(
              formData
            ),
          }
        );

      if (response.ok) {
        setSuccess(true);

        setFormData({
          fullName: "",
          email: "",
          phone: "",
          city: "",
          interest: "",
          motivation: "",
        });
      }
    } catch (error) {
      console.log(error);
    }

    setLoading(false);
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#102A43] to-[#08111F] py-28 text-white">
      {/* Glow Effects */}
      <div className="absolute left-0 top-0 h-[350px] w-[350px] rounded-full bg-cyan-500/10 blur-[100px]" />

      <div className="absolute bottom-0 right-0 h-[350px] w-[350px] rounded-full bg-blue-500/10 blur-[100px]" />

      <Container className="relative z-10">
        <div className="grid gap-16 lg:grid-cols-2">
          {/* LEFT CONTENT */}
          <FadeUp>
            <div>
              <span className="inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-5 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">
                Join WCWA
              </span>

              <h2 className="mt-8 text-4xl font-black leading-tight text-white lg:text-6xl">
                Become a Volunteer &
                <span className="block text-cyan-300">
                  Create Real Impact
                </span>
              </h2>

              <p className="mt-8 max-w-xl text-lg leading-9 text-slate-200">
                Join Women Children Welfare
                Association and help transform
                lives through education,
                humanitarian support, women
                empowerment, and sustainable
                community development programs.
              </p>

              {/* Features */}
              <div className="mt-12 space-y-6">
                {[
                  "Community Development Programs",
                  "Women & Child Empowerment",
                  "Humanitarian Assistance",
                  "Education & Health Initiatives",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/10 p-4"
                  >
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-cyan-400/15">
                      <HeartHandshake className="h-7 w-7 text-cyan-300" />
                    </div>

                    <p className="text-lg font-medium text-white">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </FadeUp>

          {/* RIGHT FORM */}
          <FadeUp>
            <div className="rounded-[36px] border border-white/10 bg-white/10 p-8 shadow-2xl backdrop-blur-md">
              <h3 className="text-3xl font-bold text-white">
                Volunteer Application
              </h3>

              <p className="mt-3 text-slate-300">
                Fill out the form to become a
                part of WCWA’s mission.
              </p>

              {success && (
                <div className="mt-6 flex items-center gap-3 rounded-2xl border border-green-500/20 bg-green-500/10 p-4 text-green-300">
                  <CheckCircle2 className="h-5 w-5" />

                  Application submitted
                  successfully.
                </div>
              )}

              <form
                onSubmit={handleSubmit}
                className="mt-8 space-y-5"
              >
                {[
                  {
                    name: "fullName",
                    placeholder:
                      "Full Name",
                    type: "text",
                  },
                  {
                    name: "email",
                    placeholder:
                      "Email Address",
                    type: "email",
                  },
                  {
                    name: "phone",
                    placeholder:
                      "Phone Number",
                    type: "text",
                  },
                  {
                    name: "city",
                    placeholder:
                      "City",
                    type: "text",
                  },
                  {
                    name: "interest",
                    placeholder:
                      "Area of Interest",
                    type: "text",
                  },
                ].map((field) => (
                  <input
                    key={field.name}
                    type={field.type}
                    name={field.name}
                    required
                    placeholder={
                      field.placeholder
                    }
                    value={
                      formData[
                        field.name as keyof typeof formData
                      ]
                    }
                    onChange={
                      handleChange
                    }
                    className="w-full rounded-2xl border border-white/15 bg-[#132235] px-5 py-4 text-white placeholder:text-slate-400 outline-none transition focus:border-cyan-400"
                  />
                ))}

                <textarea
                  name="motivation"
                  required
                  rows={5}
                  placeholder="Why do you want to join WCWA?"
                  value={
                    formData.motivation
                  }
                  onChange={
                    handleChange
                  }
                  className="w-full rounded-2xl border border-white/15 bg-[#132235] px-5 py-4 text-white placeholder:text-slate-400 outline-none transition focus:border-cyan-400"
                />

                <button
                  type="submit"
                  disabled={loading}
                  className="flex w-full items-center justify-center gap-3 rounded-2xl bg-cyan-400 px-6 py-4 font-bold text-slate-900 transition duration-300 hover:scale-[1.02] hover:bg-cyan-300"
                >
                  {loading
                    ? "Submitting..."
                    : "Submit Application"}

                  <Send className="h-5 w-5" />
                </button>
              </form>
            </div>
          </FadeUp>
        </div>
      </Container>
    </section>
  );
}