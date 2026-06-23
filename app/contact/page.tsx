"use client";

import { useState, useEffect } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Clock3,
  Send,
  CheckCircle2,
} from "lucide-react";
import { toast } from "sonner";

import Container from "@/src/components/common/container";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [contactData, setContactData] = useState<any>(null);

  useEffect(() => {
    const fetchContactInfo = async () => {
      try {
        const { client } = await import("@/sanity/lib/client");
        const { contactQuery } = await import("@/sanity/lib/queries");
        const data = await client.fetch(contactQuery);
        setContactData(data);
      } catch (err) {
        console.error("Error loading contact info from CMS:", err);
      }
    };
    fetchContactInfo();
  }, []);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);

    // Simulate sending message
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      setSuccess(true);
      toast.success("Message sent successfully! We will get back to you shortly.");
      setFormData({
        fullName: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error(error);
      toast.error("Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="bg-[#FCFAFB]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#1A1A1F] py-28 text-white lg:py-36">
        <div className="absolute left-0 top-0 h-[400px] w-[400px] rounded-full bg-[#A81D8D]/15 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-[#D946EF]/10 blur-[120px]" />

        <Container className="relative z-10">
          <div className="max-w-4xl">
            <span className="inline-flex rounded-full border border-white/10 bg-white/10 px-5 py-2 text-sm font-semibold uppercase tracking-widest text-[#F4B7EA] backdrop-blur-md">
              Contact WCWA
            </span>

            <h1 className="mt-6 text-5xl font-black leading-tight lg:text-7xl">
              Let’s Work Together <br />
              <span className="bg-gradient-to-r from-[#F4B7EA] via-[#D946EF] to-white bg-clip-text text-transparent">
                For Community Impact
              </span>
            </h1>

            <p className="mt-8 max-w-3xl text-lg leading-8 text-slate-300">
              Reach out to WCWA for partnerships, humanitarian support, program collaboration, or community development initiatives.
            </p>
          </div>
        </Container>
      </section>

      {/* Contact Info */}
      <section className="py-20">
        <Container>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: MapPin,
                title: "Head Office",
                text: contactData?.address || "Karachi, Sindh, Pakistan",
              },
              {
                icon: Mail,
                title: "Email Address",
                text: contactData?.email || "info@wcwa.org",
              },
              {
                icon: Phone,
                title: "Phone Number",
                text: contactData?.phone || "+92 XXX XXXXXXX",
              },
              {
                icon: Clock3,
                title: "Working Hours",
                text: contactData?.workingHours || "Mon - Fri | 9AM - 5PM",
              },
            ].map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="rounded-[30px] border border-[#A81D8D]/10 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-[#A81D8D]/20"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#A81D8D]/10">
                    <Icon className="h-8 w-8 text-[#A81D8D]" />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-600">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Contact Form + Map */}
      <section className="pb-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            {/* Form */}
            <div className="rounded-[40px] border border-[#A81D8D]/10 bg-white p-8 md:p-10 shadow-sm">
              <h2 className="text-3xl font-black text-slate-900">
                Send Us A Message
              </h2>

              <p className="mt-3 text-slate-500">
                We’d love to hear from you. Please fill out the form below.
              </p>

              {success && (
                <div className="mt-6 flex items-center gap-3 rounded-2xl bg-green-500/10 border border-green-500/20 p-4 text-green-700">
                  <CheckCircle2 className="h-5 w-5 text-green-600 shrink-0" />
                  <p className="text-sm font-medium">Thank you! Your message was submitted successfully.</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <input
                    type="text"
                    name="fullName"
                    placeholder="Full Name"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    className="w-full rounded-2xl border border-[#A81D8D]/15 bg-white px-5 py-4 outline-none transition focus:border-[#8B1775] focus:bg-[#A81D8D]/5"
                  />

                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full rounded-2xl border border-[#A81D8D]/15 bg-white px-5 py-4 outline-none transition focus:border-[#8B1775] focus:bg-[#A81D8D]/5"
                  />
                </div>

                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full rounded-2xl border border-[#A81D8D]/15 bg-white px-5 py-4 outline-none transition focus:border-[#8B1775] focus:bg-[#A81D8D]/5"
                />

                <textarea
                  name="message"
                  rows={5}
                  placeholder="Write your message..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="w-full rounded-2xl border border-[#A81D8D]/15 bg-white px-5 py-4 outline-none transition focus:border-[#8B1775] focus:bg-[#A81D8D]/5"
                />

                <button
                  type="submit"
                  disabled={loading}
                  className="group flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#A81D8D] to-[#8B1775] px-8 py-4 font-bold text-white shadow-xl transition duration-300 hover:scale-105 disabled:opacity-60"
                >
                  {loading ? "Sending..." : "Send Message"}
                  <Send className="h-5 w-5 transition duration-300 group-hover:translate-x-1" />
                </button>
              </form>
            </div>

            {/* Map */}
            <div className="overflow-hidden rounded-[40px] shadow-lg border border-[#A81D8D]/10">
              <iframe
                src={`https://www.google.com/maps?q=${encodeURIComponent(contactData?.mapUrl || "Karachi,Pakistan")}&output=embed`}
                width="100%"
                height="100%"
                loading="lazy"
                className="min-h-[600px] border-0"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Offices */}
      <section className="bg-[#F8F6F7] py-24">
        <Container>
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full border border-[#A81D8D]/10 bg-[#A81D8D]/5 px-5 py-2 text-sm font-semibold uppercase tracking-widest text-[#8B1775]">
              Our Offices
            </span>

            <h2 className="mt-4 text-4xl font-black text-slate-900 lg:text-5xl">
              Regional Presence
            </h2>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {(contactData?.regionalPresence && contactData.regionalPresence.length > 0
              ? contactData.regionalPresence
              : ["Karachi", "Jacobabad", "Sukkur", "Larkana", "Hyderabad", "Quetta"]
            ).map((office: string) => (
              <div
                key={office}
                className="rounded-[28px] bg-white p-8 border border-[#A81D8D]/5 shadow-sm transition hover:shadow-md hover:border-[#A81D8D]/15"
              >
                <h3 className="text-2xl font-bold text-slate-900">
                  {office}
                </h3>

                <p className="mt-3 text-slate-500">
                  Regional Office — WCWA
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="pb-24">
        <Container>
          <div className="rounded-[40px] bg-gradient-to-br from-[#A81D8D] via-[#8B1775] to-[#6E125F] px-8 py-20 text-center text-white shadow-[0_20px_60px_rgba(168,29,141,0.2)]">
            <h2 className="text-4xl font-black lg:text-5xl">
              Become A Partner <br />
              <span className="text-[#F6C6EC]">In Positive Change</span>
            </h2>

            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-purple-100">
              Join hands with WCWA to create sustainable impact for women, children, and vulnerable communities across Pakistan.
            </p>

            <button className="mt-10 rounded-full bg-white px-8 py-4 font-bold text-[#8B1775] transition hover:scale-105 hover:shadow-lg">
              Partner With WCWA
            </button>
          </div>
        </Container>
      </section>
    </main>
  );
}