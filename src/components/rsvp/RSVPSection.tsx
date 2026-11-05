"use client";

import { useState } from "react";
import confetti from "canvas-confetti";
import { CornerFiligree, JaliDivider } from "@/components/decorations/MughalOrnaments";
import { CheckCircle2, Send, Loader2 } from "lucide-react";

interface RSVPSectionProps {
  eventKey: "barat" | "walima";
  eventTitle: string;
}

export function RSVPSection({ eventKey, eventTitle }: RSVPSectionProps) {
  const [formData, setFormData] = useState({
    guestName: "",
    phoneNumber: "",
    guestCount: "2",
    willAttend: "yes",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const isBarat = eventKey === "barat";

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.guestName.trim()) {
      errs.guestName = "Please enter your name";
    }
    if (!formData.phoneNumber.trim()) {
      errs.phoneNumber = "Please provide your phone number";
    } else if (formData.phoneNumber.replace(/[^0-9]/g, "").length < 7) {
      errs.phoneNumber = "Please enter a valid phone number";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ["#D6B56D", "#701E32", "#123D32", "#EBD4D1"],
        });
      } catch {
        // Safe fallback
      }
    }, 700);
  };

  return (
    <section id="rsvp" className="w-full py-16 px-4 sm:px-6 md:px-8 relative overflow-hidden">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <span className="text-[11px] font-sans font-semibold uppercase tracking-[0.25em] text-[#B89555] block mb-2">
            Attendance Confirmation
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#123D32] tracking-wide">
            RSVP for {eventTitle}
          </h2>
          <p className="font-serif italic text-[#745B1C] text-sm sm:text-base mt-2">
            Kindly respond by 25 November 2026 to help us prepare for your gracious presence.
          </p>
          <JaliDivider />
        </div>

        <div className="relative bg-[#FFF8EB] rounded-3xl p-6 sm:p-10 border border-[#D6B56D]/40 shadow-2xl overflow-hidden">
          <CornerFiligree position="top-left" size={36} />
          <CornerFiligree position="top-right" size={36} />
          <CornerFiligree position="bottom-left" size={36} />
          <CornerFiligree position="bottom-right" size={36} />

          {submitted ? (
            <div className="text-center py-10 space-y-4 animate-in fade-in zoom-in-95 duration-500">
              <div className="w-16 h-16 rounded-full bg-[#123D32] text-[#D6B56D] mx-auto flex items-center justify-center shadow-lg">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-[#123D32]">
                Shukriya, {formData.guestName}!
              </h3>
              <p className="font-serif italic text-base text-[#745B1C] max-w-md mx-auto">
                {formData.willAttend === "yes"
                  ? `Your confirmation for ${eventTitle} has been joyfully received. We eagerly look forward to celebrating together!`
                  : `Thank you for letting us know. Your warm prayers and blessings are deeply cherished.`}
              </p>
              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-xs uppercase tracking-widest font-semibold text-[#701E32] underline hover:text-[#123D32]"
                >
                  Edit Response or Submit for Another Guest
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5 text-left relative z-10">
              {/* Guest Name */}
              <div>
                <label className="block text-xs font-sans font-semibold uppercase tracking-wider text-[#123D32] mb-1.5">
                  Guest Full Name *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Mr. & Mrs. Farhan Malik"
                  value={formData.guestName}
                  onChange={(e) =>
                    setFormData({ ...formData, guestName: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[#D6B56D]/40 text-[#1d1c16] placeholder:text-[#a09e96] focus:outline-none focus:ring-2 focus:ring-[#D6B56D] text-sm"
                />
                {errors.guestName && (
                  <p className="text-xs text-[#ba1a1a] mt-1 font-sans">{errors.guestName}</p>
                )}
              </div>

              {/* Phone / WhatsApp */}
              <div>
                <label className="block text-xs font-sans font-semibold uppercase tracking-wider text-[#123D32] mb-1.5">
                  Contact Phone / WhatsApp *
                </label>
                <input
                  type="tel"
                  placeholder="e.g. +92 300 1234567"
                  value={formData.phoneNumber}
                  onChange={(e) =>
                    setFormData({ ...formData, phoneNumber: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[#D6B56D]/40 text-[#1d1c16] placeholder:text-[#a09e96] focus:outline-none focus:ring-2 focus:ring-[#D6B56D] text-sm"
                />
                {errors.phoneNumber && (
                  <p className="text-xs text-[#ba1a1a] mt-1 font-sans">{errors.phoneNumber}</p>
                )}
              </div>

              {/* Number of Guests */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-sans font-semibold uppercase tracking-wider text-[#123D32] mb-1.5">
                    Number of Attendees
                  </label>
                  <select
                    value={formData.guestCount}
                    onChange={(e) =>
                      setFormData({ ...formData, guestCount: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#D6B56D]/40 text-[#1d1c16] focus:outline-none focus:ring-2 focus:ring-[#D6B56D] text-sm"
                  >
                    <option value="1">1 Person</option>
                    <option value="2">2 Persons</option>
                    <option value="3">3 Persons</option>
                    <option value="4">4 Persons</option>
                    <option value="5">5+ (Family)</option>
                  </select>
                </div>

                {/* Will you attend? */}
                <div>
                  <label className="block text-xs font-sans font-semibold uppercase tracking-wider text-[#123D32] mb-1.5">
                    Will you attend {eventTitle}?
                  </label>
                  <div className="flex items-center gap-3 mt-2">
                    <label className="flex items-center gap-2 cursor-pointer text-sm font-sans text-[#1d1c16]">
                      <input
                        type="radio"
                        name="attend"
                        value="yes"
                        checked={formData.willAttend === "yes"}
                        onChange={() =>
                          setFormData({ ...formData, willAttend: "yes" })
                        }
                        className="text-[#123D32] focus:ring-[#D6B56D]"
                      />
                      <span>Joyfully Accepts</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer text-sm font-sans text-[#1d1c16]">
                      <input
                        type="radio"
                        name="attend"
                        value="no"
                        checked={formData.willAttend === "no"}
                        onChange={() =>
                          setFormData({ ...formData, willAttend: "no" })
                        }
                        className="text-[#701E32] focus:ring-[#D6B56D]"
                      />
                      <span>Regretfully Declines</span>
                    </label>
                  </div>
                </div>
              </div>

              {/* Personal Message / Duas */}
              <div>
                <label className="block text-xs font-sans font-semibold uppercase tracking-wider text-[#123D32] mb-1.5">
                  Blessings &amp; Message for the Couple
                </label>
                <textarea
                  rows={3}
                  placeholder="Write your prayers, warm wishes, or diet preferences..."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[#D6B56D]/40 text-[#1d1c16] placeholder:text-[#a09e96] focus:outline-none focus:ring-2 focus:ring-[#D6B56D] text-sm resize-none font-serif italic"
                />
              </div>

              {/* Submit CTA */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className={`w-full py-3.5 px-6 rounded-full text-xs uppercase tracking-[0.2em] font-semibold text-[#FFF8EB] shadow-xl flex items-center justify-center gap-2 transition-all ${
                    isBarat
                      ? "bg-[#701E32] hover:bg-[#8e2840]"
                      : "bg-[#123D32] hover:bg-[#1a5244]"
                  }`}
                >
                  {submitting ? (
                    <Loader2 className="w-4 h-4 animate-spin text-[#D6B56D]" />
                  ) : (
                    <Send className="w-4 h-4 text-[#D6B56D]" />
                  )}
                  <span>
                    {submitting ? "RECORDING YOUR RESPONSE..." : "CONFIRM ATTENDANCE"}
                  </span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

