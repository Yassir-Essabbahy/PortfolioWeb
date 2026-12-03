import { useState } from "react";
import {
  Check,
  CheckCircle2,
  Copy,
  FileDown,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import { toast } from "sonner";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PROFILE } from "@/data/portfolio";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      toast.success("Email copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy email");
    }
  };

  const validateField = (field: keyof FormErrors, value: string): string | undefined => {
    const trimmed = value.trim();
    if (field === "name" && trimmed.length < 2) {
      return "Please enter your name (at least 2 characters).";
    }
    if (field === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return "Please enter a valid email address (e.g. name@studio.com).";
    }
    if (field === "message" && trimmed.length < 10) {
      return "Please include a brief message (at least 10 characters).";
    }
    return undefined;
  };

  const handleBlur = (field: keyof FormErrors, value: string) => {
    const error = validateField(field, value);
    setErrors((prev) => ({ ...prev, [field]: error }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: FormErrors = {
      name: validateField("name", name),
      email: validateField("email", email),
      message: validateField("message", message),
    };
    setErrors(nextErrors);

    if (nextErrors.name || nextErrors.email || nextErrors.message) {
      return;
    }

    setIsSubmitting(true);
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      toast.success("Inquiry prepared in your email client");
    }, 250);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="content-auto mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16"
    >
      <div className="mb-8 flex flex-col gap-2">
        <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-primary">
          <Mail className="size-4" aria-hidden="true" />
          05 // Connect
        </div>
        <h2 id="contact-heading" className="text-3xl font-bold sm:text-4xl">
          Let&apos;s Build Something Memorable
        </h2>
        <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
          {PROFILE.availability}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Direct Channels */}
        <div className="flex flex-col gap-4 lg:col-span-5">
          <Card className="border-border/80">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Primary Email</CardTitle>
              <CardDescription className="font-mono text-sm text-foreground">
                {PROFILE.email}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              <Button
                size="sm"
                className="min-h-10"
                nativeButton={false}
                render={<a href={`mailto:${PROFILE.email}`} />}
              >
                <Mail data-icon="inline-start" aria-hidden="true" />
                Send Email
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={copyEmail}
                className="min-h-10"
              >
                {copied ? (
                  <Check data-icon="inline-start" aria-hidden="true" />
                ) : (
                  <Copy data-icon="inline-start" aria-hidden="true" />
                )}
                {copied ? "Copied" : "Copy Email"}
              </Button>
            </CardContent>
          </Card>

          <Card className="border-border/80">
            <CardContent className="flex items-center justify-between gap-4 pt-6">
              <div className="flex items-center gap-3">
                <Avatar className="size-12 border border-primary/40">
                  <AvatarImage src={PROFILE.avatar} alt="" />
                  <AvatarFallback>{PROFILE.monogram}</AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                  <span className="font-mono text-xs text-primary">
                    27K Devlog Community
                  </span>
                  <span className="font-display text-base font-semibold">
                    @thats_yessir
                  </span>
                </div>
              </div>
              <Button
                variant="secondary"
                size="sm"
                className="min-h-10"
                nativeButton={false}
                render={
                  <a
                    href={PROFILE.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
              >
                <Instagram data-icon="inline-start" aria-hidden="true" />
                Follow
              </Button>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center justify-between rounded-lg border border-border/80 bg-card px-4 py-3 text-sm transition-colors hover:border-primary/50"
            >
              <span className="flex items-center gap-2.5 font-medium">
                <Linkedin className="size-4 text-primary" aria-hidden="true" />
                LinkedIn
              </span>
              <span className="font-mono text-xs text-muted-foreground">
                yessir001
              </span>
            </a>

            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
              className="flex min-h-11 items-center justify-between rounded-lg border border-border/80 bg-card px-4 py-3 text-sm transition-colors hover:border-primary/50"
            >
              <span className="flex items-center gap-2.5 font-medium">
                <Phone className="size-4 text-primary" aria-hidden="true" />
                Phone
              </span>
              <span className="font-mono text-xs text-muted-foreground">
                {PROFILE.phone}
              </span>
            </a>

            <a
              href={PROFILE.cvUrl}
              download
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center justify-between rounded-lg border border-border/80 bg-card px-4 py-3 text-sm transition-colors hover:border-primary/50"
            >
              <span className="flex items-center gap-2.5 font-medium">
                <FileDown className="size-4 text-primary" aria-hidden="true" />
                Curriculum Vitae
              </span>
              <span className="font-mono text-xs text-muted-foreground">
                Download PDF
              </span>
            </a>
          </div>
        </div>

        {/* Right: Quick Inquiry Form */}
        <Card className="border-border/80 lg:col-span-7">
          <CardHeader>
            <CardTitle className="text-xl">Quick Project Inquiry</CardTitle>
            <CardDescription>
              Have a game, AR prototype, or Unity systems role in mind? Send a message directly.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
              {submitted ? (
                <Alert>
                  <CheckCircle2 className="size-4 text-primary" aria-hidden="true" />
                  <AlertTitle>Inquiry ready</AlertTitle>
                  <AlertDescription>
                    Your default email client was opened with your message. You can also reach me directly at {PROFILE.email}.
                  </AlertDescription>
                </Alert>
              ) : null}

              <div className="flex flex-col gap-2">
                <Label htmlFor="contact-name">Name</Label>
                <Input
                  id="contact-name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setSubmitted(false);
                  }}
                  onBlur={() => handleBlur("name", name)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "contact-name-error" : undefined}
                  placeholder="Your name or studio"
                />
                {errors.name ? (
                  <p id="contact-name-error" className="text-xs text-destructive">
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="contact-email">Email</Label>
                <Input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setSubmitted(false);
                  }}
                  onBlur={() => handleBlur("email", email)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "contact-email-error" : undefined}
                  placeholder="you@studio.com"
                />
                {errors.email ? (
                  <p id="contact-email-error" className="text-xs text-destructive">
                    {errors.email}
                  </p>
                ) : null}
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="contact-message">Message</Label>
                <Textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    setSubmitted(false);
                  }}
                  onBlur={() => handleBlur("message", message)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? "contact-message-error" : undefined
                  }
                  placeholder="Tell me about your project, timeline, or role..."
                />
                {errors.message ? (
                  <p id="contact-message-error" className="text-xs text-destructive">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="min-h-11 w-full sm:w-fit"
              >
                <Send data-icon="inline-start" aria-hidden="true" />
                {isSubmitting ? "Preparing..." : "Send Inquiry"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
