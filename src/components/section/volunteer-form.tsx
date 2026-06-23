"use client";

import { useState } from "react";
import {
  HeartHandshake,
  Send,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { toast } from "sonner";

import Container from "../common/container";
import FadeUp from "../common/fade-up";

export default function VolunteerForm() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    city: "",
    interest: "",
    availability: "",
    motivation: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");
    setSuccess(false);

    try {
      const response = await fetch("/api/volunteer", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSuccess(true);
        toast.success("Application submitted successfully!");
        setFormData({
          fullName: "",
          email: "",
          phone: "",
          city: "",
          interest: "",
          availability: "",
          motivation: "",
        });
      } else {
        const err = data.error || "Failed to submit application. Please check your fields.";
        setErrorMsg(err);
        toast.error(err);
      }
    } catch (error) {
      console.error("Form Submission Error:", error);
      setErrorMsg("An unexpected server error occurred. Please try again later.");
      toast.error("An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#400A38] via-[#5A0F4E] to-[#23041F] py-32 text-white">
      {/* Decorative Glow Elements */}
      <div className="absolute left-0 top-0 h-[400px] w-[400px] rounded-full bg-[#A81D8D]/15 blur-[120px]" />
      <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-[#D946EF]/10 blur-[120px]" />

      <Container className="relative z-10">
        <div className="grid gap-16 lg:grid-cols-[1.1fr_0.9fr] items-center">
          
          {/* LEFT SIDE CONTENT */}
          <FadeUp>
            <div className="max-w-xl">
              <div className="inline-flex rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-semibold uppercase tracking-wider text-[#F6C6EC]">
                Join Our Mission
              </div>

              <h2 className="mt-8 text-5xl font-black leading-tight lg:text-6xl">
                Become a <br />
                <span className="bg-gradient-to-r from-[#F6C6EC] via-[#D946EF] to-white bg-clip-text text-transparent">
                  Volunteer
                </span>
              </h2>

              <p className="mt-6 text-lg leading-8 text-purple-100/80">
                At WCWA, we believe real community uplift begins with collective effort. By joining hands with us, you can create a direct, positive impact in the lives of vulnerable women and children.
              </p>

              <div className="mt-10 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-[#F6C6EC]">
                    <HeartHandshake className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white">Community Engagement</h4>
                    <p className="mt-1 text-purple-100/70">Participate directly in educational and humanitarian support initiatives on the ground.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-[#F6C6EC]">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white">Skills & Leadership</h4>
                    <p className="mt-1 text-purple-100/70">Develop leadership capacities while facilitating vocational workshops and campaigns.</p>
                  </div>
                </div>
              </div>
            </div>
          </FadeUp>

          {/* RIGHT SIDE FORM */}
          <FadeUp>
            <div className="rounded-[40px] border border-white/10 bg-white/5 p-8 md:p-10 backdrop-blur-xl shadow-2xl">
              <h3 className="text-2xl font-bold text-white mb-6">Apply Now</h3>

              {success && (
                <div className="mb-6 flex items-center gap-3 rounded-2xl bg-green-500/10 border border-green-500/20 p-4 text-green-300">
                  <CheckCircle2 className="h-5 w-5 shrink-0" />
                  <p className="text-sm font-medium">Application submitted successfully! We will contact you soon.</p>
                </div>
              )}

              {errorMsg && (
                <div className="mb-6 flex items-center gap-3 rounded-2xl bg-red-500/10 border border-red-500/20 p-4 text-red-300">
                  <AlertCircle className="h-5 w-5 shrink-0" />
                  <p className="text-sm font-medium">{errorMsg}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <input
                    type="text"
                    name="fullName"
                    placeholder="Full Name"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    className="w-full rounded-2xl border border-white/15 bg-white/5 px-5 py-4 text-white placeholder-purple-200/50 outline-none transition focus:border-[#D946EF] focus:bg-white/10"
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full rounded-2xl border border-white/15 bg-white/5 px-5 py-4 text-white placeholder-purple-200/50 outline-none transition focus:border-[#D946EF] focus:bg-white/10"
                  />

                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full rounded-2xl border border-white/15 bg-white/5 px-5 py-4 text-white placeholder-purple-200/50 outline-none transition focus:border-[#D946EF] focus:bg-white/10"
                  />
                </div>

                <div>
                  <input
                    type="text"
                    name="city"
                    placeholder="City"
                    value={formData.city}
                    onChange={handleChange}
                    className="w-full rounded-2xl border border-white/15 bg-white/5 px-5 py-4 text-white placeholder-purple-200/50 outline-none transition focus:border-[#D946EF] focus:bg-white/10"
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <select
                      name="interest"
                      value={formData.interest}
                      onChange={handleChange}
                      required
                      className="w-full rounded-2xl border border-white/15 bg-white/5 px-5 py-4 text-white placeholder-purple-200/50 outline-none transition focus:border-[#D946EF] focus:bg-white/10 appearance-none [&>option]:bg-[#400A38] [&>option]:text-white"
                    >
                      <option value="" disabled>Area of Interest</option>
                      <option value="education">Education</option>
                      <option value="women-empowerment">Women Empowerment</option>
                      <option value="health">Health & Nutrition</option>
                      <option value="community">Community Support</option>
                      <option value="emergency">Emergency Response</option>
                    </select>
                  </div>

                  <div>
                    <select
                      name="availability"
                      value={formData.availability}
                      onChange={handleChange}
                      required
                      className="w-full rounded-2xl border border-white/15 bg-white/5 px-5 py-4 text-white placeholder-purple-200/50 outline-none transition focus:border-[#D946EF] focus:bg-white/10 appearance-none [&>option]:bg-[#400A38] [&>option]:text-white"
                    >
                      <option value="" disabled>Availability</option>
                      <option value="part-time">Part Time</option>
                      <option value="full-time">Full Time</option>
                      <option value="weekends">Weekends</option>
                    </select>
                  </div>
                </div>

                <div>
                  <textarea
                    name="motivation"
                    rows={4}
                    placeholder="Why do you want to join WCWA?"
                    value={formData.motivation}
                    onChange={handleChange}
                    required
                    className="w-full rounded-2xl border border-white/15 bg-white/5 px-5 py-4 text-white placeholder-purple-200/50 outline-none transition focus:border-[#D946EF] focus:bg-white/10"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="group flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#A81D8D] to-[#8B1775] py-4 font-bold text-white shadow-xl transition duration-300 hover:scale-[1.02] hover:shadow-[0_12px_40px_rgba(168,29,141,0.45)] disabled:opacity-55"
                >
                  {loading ? "Submitting Application..." : "Submit Application"}
                  <Send className="h-5 w-5 transition duration-300 group-hover:translate-x-1" />
                </button>
              </form>
            </div>
          </FadeUp>

        </div>
      </Container>
    </section>
  );
}