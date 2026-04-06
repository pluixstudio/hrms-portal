"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowLeft, ArrowRight, Check, Loader2, PartyPopper } from "lucide-react"
import { cn } from "@/lib/utils"

// ─── Types ────────────────────────────────────────────────────────────────────

interface StepConfig {
  id: number
  title: string
  description: string
}

const STEPS: StepConfig[] = [
  { id: 1, title: "Personal details", description: "Tell us a bit about yourself" },
  { id: 2, title: "Work information", description: "Help us set up your workspace" },
  { id: 3, title: "Profile setup", description: "Personalize your account" },
  { id: 4, title: "Preferences", description: "Customize your experience" },
]

// ─── Step components ──────────────────────────────────────────────────────────

interface StepProps {
  data: OnboardingData
  onChange: (key: keyof OnboardingData, value: string) => void
  errors: Record<string, string>
}

interface OnboardingData {
  firstName: string
  lastName: string
  phone: string
  dateOfBirth: string
  department: string
  jobTitle: string
  startDate: string
  employeeId: string
  bio: string
  timezone: string
  avatar: string
  language: string
  notifications: string
  theme: string
}

function Step1({ data, onChange, errors }: StepProps) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label htmlFor="firstName">First name</Label>
          <Input
            id="firstName"
            placeholder="Jane"
            value={data.firstName}
            onChange={(e) => onChange("firstName", e.target.value)}
            aria-invalid={!!errors.firstName || undefined}
          />
          {errors.firstName && <p className="text-xs text-destructive">{errors.firstName}</p>}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="lastName">Last name</Label>
          <Input
            id="lastName"
            placeholder="Smith"
            value={data.lastName}
            onChange={(e) => onChange("lastName", e.target.value)}
            aria-invalid={!!errors.lastName || undefined}
          />
          {errors.lastName && <p className="text-xs text-destructive">{errors.lastName}</p>}
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="phone">Phone number</Label>
        <Input
          id="phone"
          type="tel"
          placeholder="+1 (555) 000-0000"
          value={data.phone}
          onChange={(e) => onChange("phone", e.target.value)}
        />
        <p className="text-xs text-muted-foreground">Used for urgent notifications and 2FA</p>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="dateOfBirth">Date of birth</Label>
        <Input
          id="dateOfBirth"
          type="date"
          value={data.dateOfBirth}
          onChange={(e) => onChange("dateOfBirth", e.target.value)}
          className="text-sm"
        />
        <p className="text-xs text-muted-foreground">Used to celebrate your birthday with your team</p>
      </div>
    </div>
  )
}

function Step2({ data, onChange, errors }: StepProps) {
  const departments = [
    "Engineering", "Product", "Design", "Marketing", "Sales",
    "Human Resources", "Finance", "Legal", "Operations", "Customer Success",
  ]

  return (
    <div className="space-y-4">
      <div className="space-y-1.5">
        <Label htmlFor="department">Department</Label>
        <select
          id="department"
          value={data.department}
          onChange={(e) => onChange("department", e.target.value)}
          className={cn(
            "flex h-9 w-full rounded-lg border border-input bg-transparent px-3 py-1 text-sm shadow-xs transition-colors focus-visible:outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50",
            !data.department && "text-muted-foreground"
          )}
          aria-invalid={!!errors.department || undefined}
        >
          <option value="" disabled>Select your department</option>
          {departments.map((d) => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>
        {errors.department && <p className="text-xs text-destructive">{errors.department}</p>}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="jobTitle">Job title</Label>
        <Input
          id="jobTitle"
          placeholder="e.g. Senior Product Manager"
          value={data.jobTitle}
          onChange={(e) => onChange("jobTitle", e.target.value)}
          aria-invalid={!!errors.jobTitle || undefined}
        />
        {errors.jobTitle && <p className="text-xs text-destructive">{errors.jobTitle}</p>}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="startDate">Start date</Label>
        <Input
          id="startDate"
          type="date"
          value={data.startDate}
          onChange={(e) => onChange("startDate", e.target.value)}
          className="text-sm"
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="employeeId">
          Employee ID{" "}
          <span className="font-normal text-muted-foreground">(optional)</span>
        </Label>
        <Input
          id="employeeId"
          placeholder="e.g. EMP-0042"
          value={data.employeeId}
          onChange={(e) => onChange("employeeId", e.target.value)}
        />
      </div>
    </div>
  )
}

function Step3({ data, onChange }: StepProps) {
  const initials = [data.firstName, data.lastName]
    .map((n) => n?.[0]?.toUpperCase() ?? "")
    .join("") || "?"

  const avatarColors = [
    { bg: "bg-slate-800", label: "Slate" },
    { bg: "bg-indigo-600", label: "Indigo" },
    { bg: "bg-violet-600", label: "Violet" },
    { bg: "bg-rose-600", label: "Rose" },
    { bg: "bg-amber-600", label: "Amber" },
    { bg: "bg-emerald-600", label: "Emerald" },
  ]

  const timezones = [
    "UTC-8 (Pacific Time)",
    "UTC-7 (Mountain Time)",
    "UTC-6 (Central Time)",
    "UTC-5 (Eastern Time)",
    "UTC+0 (GMT / London)",
    "UTC+1 (Central European)",
    "UTC+2 (Eastern European)",
    "UTC+3 (Moscow)",
    "UTC+5:30 (India)",
    "UTC+8 (China / Singapore)",
    "UTC+9 (Japan / Korea)",
    "UTC+10 (Australia East)",
    "UTC+12 (New Zealand)",
  ]

  return (
    <div className="space-y-6">
      {/* Avatar picker */}
      <div className="space-y-3">
        <Label>Profile avatar</Label>
        <div className="flex items-center gap-4">
          <div
            className={cn(
              "flex size-14 items-center justify-center rounded-2xl text-xl font-bold text-white shrink-0",
              data.avatar || "bg-slate-800"
            )}
          >
            {initials}
          </div>
          <div className="space-y-1.5">
            <p className="text-xs text-muted-foreground">Choose a color for your initials</p>
            <div className="flex gap-1.5 flex-wrap">
              {avatarColors.map(({ bg, label }) => (
                <button
                  key={bg}
                  type="button"
                  onClick={() => onChange("avatar", bg)}
                  aria-label={label}
                  className={cn(
                    "size-6 rounded-full transition-all",
                    bg,
                    data.avatar === bg
                      ? "ring-2 ring-offset-2 ring-foreground scale-110"
                      : "hover:scale-110"
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bio */}
      <div className="space-y-1.5">
        <Label htmlFor="bio">
          Bio{" "}
          <span className="font-normal text-muted-foreground">(optional)</span>
        </Label>
        <textarea
          id="bio"
          placeholder="Tell your team a bit about yourself…"
          value={data.bio}
          onChange={(e) => onChange("bio", e.target.value)}
          maxLength={200}
          rows={3}
          className="flex w-full rounded-lg border border-input bg-transparent px-3 py-2 text-sm shadow-xs transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 resize-none"
        />
        <p className="text-right text-xs text-muted-foreground">
          {data.bio.length}/200
        </p>
      </div>

      {/* Timezone */}
      <div className="space-y-1.5">
        <Label htmlFor="timezone">Timezone</Label>
        <select
          id="timezone"
          value={data.timezone}
          onChange={(e) => onChange("timezone", e.target.value)}
          className="flex h-9 w-full rounded-lg border border-input bg-transparent px-3 py-1 text-sm shadow-xs transition-colors focus-visible:outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <option value="">Select your timezone</option>
          {timezones.map((tz) => (
            <option key={tz} value={tz}>{tz}</option>
          ))}
        </select>
      </div>
    </div>
  )
}

function Step4({ data, onChange }: StepProps) {
  const languages = ["English (US)", "English (UK)", "Français", "Deutsch", "Español", "日本語", "中文", "Português"]

  return (
    <div className="space-y-6">
      {/* Language */}
      <div className="space-y-1.5">
        <Label htmlFor="language">Display language</Label>
        <select
          id="language"
          value={data.language}
          onChange={(e) => onChange("language", e.target.value)}
          className="flex h-9 w-full rounded-lg border border-input bg-transparent px-3 py-1 text-sm shadow-xs transition-colors focus-visible:outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          {languages.map((l) => (
            <option key={l} value={l}>{l}</option>
          ))}
        </select>
      </div>

      {/* Notifications */}
      <div className="space-y-2">
        <Label>Email notifications</Label>
        <div className="space-y-2">
          {[
            { value: "all", label: "All notifications", desc: "Receive every update and alert" },
            { value: "important", label: "Important only", desc: "Only critical alerts and mentions" },
            { value: "none", label: "None", desc: "No email notifications" },
          ].map(({ value, label, desc }) => (
            <button
              key={value}
              type="button"
              onClick={() => onChange("notifications", value)}
              className={cn(
                "w-full flex items-start gap-3 rounded-lg border p-3.5 text-left transition-all",
                data.notifications === value
                  ? "border-foreground bg-foreground/5"
                  : "border-border hover:border-foreground/30"
              )}
            >
              <div className={cn(
                "mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full border-2 transition-all",
                data.notifications === value
                  ? "border-foreground bg-foreground"
                  : "border-muted-foreground"
              )}>
                {data.notifications === value && (
                  <div className="size-1.5 rounded-full bg-background" />
                )}
              </div>
              <div>
                <p className="text-sm font-medium leading-none">{label}</p>
                <p className="mt-1 text-xs text-muted-foreground">{desc}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Theme */}
      <div className="space-y-2">
        <Label>Appearance</Label>
        <div className="grid grid-cols-3 gap-2">
          {[
            { value: "light", label: "Light", icon: "☀️" },
            { value: "dark", label: "Dark", icon: "🌙" },
            { value: "system", label: "System", icon: "💻" },
          ].map(({ value, label, icon }) => (
            <button
              key={value}
              type="button"
              onClick={() => onChange("theme", value)}
              className={cn(
                "flex flex-col items-center gap-2 rounded-lg border p-3 transition-all",
                data.theme === value
                  ? "border-foreground bg-foreground/5"
                  : "border-border hover:border-foreground/30"
              )}
            >
              <span className="text-xl">{icon}</span>
              <span className="text-xs font-medium">{label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── Main component ───────────────────────────────────────────────────────────

const DEFAULT_DATA: OnboardingData = {
  firstName: "",
  lastName: "",
  phone: "",
  dateOfBirth: "",
  department: "",
  jobTitle: "",
  startDate: "",
  employeeId: "",
  bio: "",
  timezone: "",
  avatar: "bg-slate-800",
  language: "English (US)",
  notifications: "important",
  theme: "system",
}

export default function OnboardingPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [data, setData] = useState<OnboardingData>(DEFAULT_DATA)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)
  const [complete, setComplete] = useState(false)

  function handleChange(key: keyof OnboardingData, value: string) {
    setData((d) => ({ ...d, [key]: value }))
    if (errors[key]) setErrors((e) => { const next = { ...e }; delete next[key]; return next })
  }

  function validateStep(s: number) {
    const e: Record<string, string> = {}
    if (s === 1) {
      if (!data.firstName.trim()) e.firstName = "Required"
      if (!data.lastName.trim()) e.lastName = "Required"
    }
    if (s === 2) {
      if (!data.department) e.department = "Please select a department"
      if (!data.jobTitle.trim()) e.jobTitle = "Required"
    }
    return e
  }

  function handleNext() {
    const errs = validateStep(step)
    if (Object.keys(errs).length) { setErrors(errs); return }
    setErrors({})
    setStep((s) => Math.min(s + 1, STEPS.length))
  }

  async function handleFinish() {
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1500))
    setLoading(false)
    setComplete(true)
  }

  // ── Complete screen ──────────────────────────────────────────────────────────
  if (complete) {
    return (
      <div className="space-y-8 text-center">
        <div className="space-y-4">
          <div className="flex justify-center">
            <div className="flex size-20 items-center justify-center rounded-3xl border border-border bg-muted">
              <PartyPopper className="size-9 text-foreground" />
            </div>
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight">
              Welcome to PeopleOS,{" "}
              {data.firstName || "there"}!
            </h1>
            <p className="text-base text-muted-foreground leading-relaxed max-w-sm mx-auto">
              Your profile is all set. You&apos;re ready to explore your workspace and connect with your team.
            </p>
          </div>
        </div>

        {/* Summary card */}
        <div className="rounded-xl border border-border bg-card p-5 text-left space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Your profile</p>
          <div className="flex items-center gap-3">
            <div className={cn("flex size-12 items-center justify-center rounded-xl text-base font-bold text-white shrink-0", data.avatar)}>
              {[data.firstName, data.lastName].map((n) => n?.[0]?.toUpperCase() ?? "").join("") || "?"}
            </div>
            <div>
              <p className="font-semibold">{data.firstName} {data.lastName}</p>
              <p className="text-sm text-muted-foreground">{data.jobTitle || "Team member"} {data.department && `· ${data.department}`}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 pt-1">
            {[
              { label: "Timezone", value: data.timezone || "Not set" },
              { label: "Language", value: data.language },
              { label: "Notifications", value: { all: "All", important: "Important", none: "None" }[data.notifications] },
              { label: "Theme", value: data.theme.charAt(0).toUpperCase() + data.theme.slice(1) },
            ].map(({ label, value }) => (
              <div key={label} className="space-y-0.5">
                <p className="text-xs text-muted-foreground">{label}</p>
                <p className="text-sm font-medium">{value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <Button className="w-full h-9" onClick={() => router.push("/dashboard")}>
            Go to dashboard
            <ArrowRight className="size-4" />
          </Button>
          <Button variant="ghost" className="w-full h-9 text-muted-foreground" onClick={() => router.push("/profile")}>
            Edit profile settings
          </Button>
        </div>
      </div>
    )
  }

  const currentStep = STEPS[step - 1]
  const progress = ((step - 1) / STEPS.length) * 100

  const stepProps: StepProps = { data, onChange: handleChange, errors }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-1">
        <p className="text-sm font-medium text-muted-foreground">
          Step {step} of {STEPS.length}
        </p>
        <h1 className="text-2xl font-semibold tracking-tight">{currentStep.title}</h1>
        <p className="text-sm text-muted-foreground">{currentStep.description}</p>
      </div>

      {/* Progress bar */}
      <div className="space-y-3">
        <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
          <div
            className="h-full rounded-full bg-foreground transition-all duration-500 ease-out"
            style={{ width: `${progress + (1 / STEPS.length) * 100}%` }}
          />
        </div>

        {/* Step indicators */}
        <div className="flex items-center justify-between">
          {STEPS.map((s) => (
            <div key={s.id} className="flex flex-col items-center gap-1">
              <div
                className={cn(
                  "flex size-7 items-center justify-center rounded-full border-2 text-xs font-semibold transition-all",
                  s.id < step
                    ? "border-foreground bg-foreground text-background"
                    : s.id === step
                    ? "border-foreground bg-background text-foreground"
                    : "border-border bg-background text-muted-foreground"
                )}
              >
                {s.id < step ? <Check className="size-3.5" /> : s.id}
              </div>
              <span className={cn(
                "hidden sm:block text-xs font-medium",
                s.id === step ? "text-foreground" : "text-muted-foreground"
              )}>
                {s.title.split(" ")[0]}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Step content */}
      <div className="rounded-xl border border-border bg-card p-6">
        {step === 1 && <Step1 {...stepProps} />}
        {step === 2 && <Step2 {...stepProps} />}
        {step === 3 && <Step3 {...stepProps} />}
        {step === 4 && <Step4 {...stepProps} />}
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <Button
          variant="ghost"
          onClick={() => setStep((s) => Math.max(s - 1, 1))}
          disabled={step === 1}
          className="gap-1.5"
        >
          <ArrowLeft className="size-4" />
          Back
        </Button>

        <span className="text-xs text-muted-foreground">
          {step === STEPS.length ? "Almost done!" : `${STEPS.length - step} step${STEPS.length - step !== 1 ? "s" : ""} remaining`}
        </span>

        {step < STEPS.length ? (
          <Button onClick={handleNext} className="gap-1.5">
            Continue
            <ArrowRight className="size-4" />
          </Button>
        ) : (
          <Button onClick={handleFinish} disabled={loading} className="gap-1.5">
            {loading ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Setting up…
              </>
            ) : (
              <>
                Finish setup
                <Check className="size-4" />
              </>
            )}
          </Button>
        )}
      </div>
    </div>
  )
}
