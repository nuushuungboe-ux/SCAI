import { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, Loader2, CheckCircle2 } from "lucide-react";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";
import { Button } from "../ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { toast } from "sonner";
import { ORG } from "../../data/site";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    organization: "",
    inquiry_type: "general",
    subject: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const update = (k) => (e) =>
    setForm((f) => ({ ...f, [k]: e.target ? e.target.value : e }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.subject || !form.message) {
      toast.error("Please fill in all required fields.");
      return;
    }
    setSubmitting(true);
    try {
      await axios.post(`${API}/contact`, form);
      setSuccess(true);
      toast.success("Message received. We'll be in touch within two business days.");
      setForm({
        name: "",
        email: "",
        organization: "",
        inquiry_type: "general",
        subject: "",
        message: "",
      });
    } catch (err) {
      const detail =
        err?.response?.data?.detail || "Something went wrong. Please try again.";
      toast.error(typeof detail === "string" ? detail : "Submission failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      data-testid="contact-section"
      className="relative py-24 md:py-32 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-12 gap-6 lg:gap-12">
          <div className="col-span-12 lg:col-span-5">
            <div className="overline mb-5">09 — Contact</div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight">
              Start a <em className="not-italic text-[hsl(195_60%_38%)]">conversation</em>.
            </h2>
            <p className="mt-6 text-base md:text-lg text-foreground/70 leading-relaxed max-w-md">
              Whether you'd like to collaborate, fund a program, request a
              report, or join the team — drop us a line. We respond to every
              message within two business days.
            </p>

            <div className="mt-10 space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[hsl(170_50%_28%)] text-primary-foreground inline-flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" strokeWidth={1.5} />
                </div>
                <div>
                  <div className="overline text-[hsl(195_60%_38%)] mb-1">Email</div>
                  <a
                    href={`mailto:${ORG.email}`}
                    data-testid="contact-info-email"
                    className="text-foreground hover:text-[hsl(195_60%_38%)] transition-colors"
                  >
                    {ORG.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[hsl(170_50%_28%)] text-primary-foreground inline-flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" strokeWidth={1.5} />
                </div>
                <div>
                  <div className="overline text-[hsl(195_60%_38%)] mb-1">Phone</div>
                  <span data-testid="contact-info-phone">{ORG.phone}</span>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[hsl(170_50%_28%)] text-primary-foreground inline-flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" strokeWidth={1.5} />
                </div>
                <div>
                  <div className="overline text-[hsl(195_60%_38%)] mb-1">Office</div>
                  <span data-testid="contact-info-address">{ORG.address}</span>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
            className="col-span-12 lg:col-span-7"
          >
            <form
              onSubmit={onSubmit}
              data-testid="contact-form"
              className="bg-card border border-black/5 rounded-3xl p-7 md:p-10 shadow-[0_20px_60px_-30px_rgba(40,60,30,0.25)]"
            >
              {success && (
                <div
                  data-testid="contact-success-message"
                  className="mb-6 flex items-start gap-3 p-4 rounded-2xl bg-[hsl(170_50%_28%/0.08)] border border-[hsl(170_50%_28%/0.15)]"
                >
                  <CheckCircle2 className="w-5 h-5 mt-0.5 text-[hsl(170_50%_28%)]" />
                  <div>
                    <div className="font-medium">Message sent.</div>
                    <div className="text-sm text-foreground/65">
                      Thanks — we've logged your message and will respond within
                      two business days.
                    </div>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <Label htmlFor="name" className="mb-2 block text-sm">
                    Name <span className="text-[hsl(195_60%_38%)]">*</span>
                  </Label>
                  <Input
                    id="name"
                    data-testid="contact-input-name"
                    value={form.name}
                    onChange={update("name")}
                    placeholder="Your full name"
                    className="bg-background border-input rounded-xl h-12"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="email" className="mb-2 block text-sm">
                    Email <span className="text-[hsl(195_60%_38%)]">*</span>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    data-testid="contact-input-email"
                    value={form.email}
                    onChange={update("email")}
                    placeholder="you@organization.org"
                    className="bg-background border-input rounded-xl h-12"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="organization" className="mb-2 block text-sm">
                    Organization
                  </Label>
                  <Input
                    id="organization"
                    data-testid="contact-input-organization"
                    value={form.organization}
                    onChange={update("organization")}
                    placeholder="(Optional)"
                    className="bg-background border-input rounded-xl h-12"
                  />
                </div>
                <div>
                  <Label htmlFor="inquiry_type" className="mb-2 block text-sm">
                    Type of inquiry
                  </Label>
                  <Select
                    value={form.inquiry_type}
                    onValueChange={(v) =>
                      setForm((f) => ({ ...f, inquiry_type: v }))
                    }
                  >
                    <SelectTrigger
                      id="inquiry_type"
                      data-testid="contact-select-inquiry"
                      className="bg-background border-input rounded-xl h-12"
                    >
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="general">General inquiry</SelectItem>
                      <SelectItem value="partnership">Partnership</SelectItem>
                      <SelectItem value="funding">Funding</SelectItem>
                      <SelectItem value="press">Press / media</SelectItem>
                      <SelectItem value="careers">Careers</SelectItem>
                      <SelectItem value="report">Report request</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="mt-5">
                <Label htmlFor="subject" className="mb-2 block text-sm">
                  Subject <span className="text-[hsl(195_60%_38%)]">*</span>
                </Label>
                <Input
                  id="subject"
                  data-testid="contact-input-subject"
                  value={form.subject}
                  onChange={update("subject")}
                  placeholder="A brief one-line subject"
                  className="bg-background border-input rounded-xl h-12"
                  required
                />
              </div>

              <div className="mt-5">
                <Label htmlFor="message" className="mb-2 block text-sm">
                  Message <span className="text-[hsl(195_60%_38%)]">*</span>
                </Label>
                <Textarea
                  id="message"
                  data-testid="contact-input-message"
                  value={form.message}
                  onChange={update("message")}
                  placeholder="Tell us a little about what you have in mind…"
                  rows={6}
                  className="bg-background border-input rounded-xl resize-none"
                  required
                />
              </div>

              <div className="mt-7 flex flex-col-reverse md:flex-row md:items-center md:justify-between gap-4">
                <p className="text-xs text-foreground/55">
                  By submitting, you agree we may contact you about this inquiry.
                  We never share your details.
                </p>
                <Button
                  type="submit"
                  data-testid="contact-submit-button"
                  disabled={submitting}
                  className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground px-7 py-6"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Sending…
                    </>
                  ) : (
                    <>
                      Send message
                      <Send className="w-4 h-4 ml-2" />
                    </>
                  )}
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
