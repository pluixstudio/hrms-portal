"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Eye, EyeOff, Loader2, ShieldCheck, Check, X } from "lucide-react"
import { cn } from "@/lib/utils"

function getStrength(pw: string) {
  if (!pw) return null
  const score = [/[A-Z]/.test(pw), /[a-z]/.test(pw), /\d/.test(pw), /[^A-Za-z0-9]/.test(pw), pw.length >= 8].filter(Boolean).length
  if (score <= 2) return "weak" as const
  if (score <= 3) return "fair" as const
  return "strong" as const
}

const strengthConfig = {
  weak: { label: "Weak", color: "bg-red-500", width: "w-1/3" },
  fair: { label: "Fair", color: "bg-amber-500", width: "w-2/3" },
  strong: { label: "Strong", color: "bg-emerald-500", width: "w-full" },
}

export default function ResetPasswordPage() {
  const router = useRouter()
  const [showNew, setShowNew] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [form, setForm] = useState({ password: "", confirm: "" })

  const strength = getStrength(form.password)
  const match = form.confirm ? form.password === form.confirm : null

  function validate() {
    const e: Record<string, string> = {}
    if (!form.password) e.password = "Required"
    else if (form.password.length < 8) e.password = "Must be at least 8 characters"
    if (!form.confirm) e.confirm = "Required"
    else if (form.password !== form.confirm) e.confirm = "Passwords do not match"
    return e
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setErrors({})
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1200))
    setLoading(false)
    setDone(true)
  }

  if (done) {
    return (
      <div className="space-y-6 text-center">
        <div className="flex justify-center">
          <div className="flex size-16 items-center justify-center rounded-2xl border border-border bg-muted">
            <ShieldCheck className="size-7 text-foreground" />
          </div>
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold tracking-tight">Password updated</h1>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Your password has been successfully reset. You can now sign in with your new password.
          </p>
        </div>
        <Button className="w-full h-9" onClick={() => router.push("/login")}>
          Continue to sign in
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-1.5">
        <h1 className="text-2xl font-semibold tracking-tight">Set new password</h1>
        <p className="text-sm text-muted-foreground">
          Choose a strong password you haven&apos;t used before.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div className="space-y-1.5">
          <Label htmlFor="password">New password</Label>
          <div className="relative">
            <Input
              id="password"
              type={showNew ? "text" : "password"}
              placeholder="Min. 8 characters"
              autoComplete="new-password"
              value={form.password}
              onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
              aria-invalid={!!errors.password || undefined}
              className="pr-10"
            />
            <button
              type="button"
              onClick={() => setShowNew((v) => !v)}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              aria-label={showNew ? "Hide password" : "Show password"}
            >
              {showNew ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            </button>
          </div>

          {/* Strength meter */}
          {form.password && strength && (
            <div className="space-y-1.5">
              <div className="h-1 w-full rounded-full bg-muted overflow-hidden">
                <div
                  className={cn(
                    "h-full rounded-full transition-all duration-500",
                    strengthConfig[strength].color,
                    strengthConfig[strength].width
                  )}
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">
                  Strength:{" "}
                  <span className={cn(
                    "font-medium",
                    strength === "weak" && "text-red-500",
                    strength === "fair" && "text-amber-500",
                    strength === "strong" && "text-emerald-500"
                  )}>
                    {strengthConfig[strength].label}
                  </span>
                </span>
                <ul className="flex gap-2">
                  {[
                    { test: /[A-Z]/.test(form.password), label: "uppercase" },
                    { test: /\d/.test(form.password), label: "number" },
                    { test: form.password.length >= 8, label: "8+ chars" },
                  ].map(({ test, label }) => (
                    <li key={label} className="flex items-center gap-0.5 text-xs">
                      {test ? <Check className="size-3 text-emerald-500" /> : <X className="size-3 text-muted-foreground" />}
                      <span className={test ? "text-emerald-600" : "text-muted-foreground"}>{label}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
          {errors.password && <p className="text-xs text-destructive">{errors.password}</p>}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="confirm">Confirm new password</Label>
          <div className="relative">
            <Input
              id="confirm"
              type={showConfirm ? "text" : "password"}
              placeholder="Re-enter your password"
              autoComplete="new-password"
              value={form.confirm}
              onChange={(e) => setForm((f) => ({ ...f, confirm: e.target.value }))}
              aria-invalid={!!errors.confirm || undefined}
              className={cn(
                "pr-10",
                match === true && "border-emerald-500 focus-visible:border-emerald-500 focus-visible:ring-emerald-500/30",
                match === false && "border-destructive"
              )}
            />
            <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-1">
              {form.confirm && (
                match ? (
                  <Check className="size-3.5 text-emerald-500" />
                ) : (
                  <X className="size-3.5 text-destructive" />
                )
              )}
              <button
                type="button"
                onClick={() => setShowConfirm((v) => !v)}
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label={showConfirm ? "Hide password" : "Show password"}
              >
                {showConfirm ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
          </div>
          {errors.confirm && <p className="text-xs text-destructive">{errors.confirm}</p>}
        </div>

        <Button type="submit" className="w-full h-9" disabled={loading}>
          {loading && <Loader2 className="size-4 animate-spin" />}
          {loading ? "Updating password…" : "Update password"}
        </Button>
      </form>

      <p className="text-center text-sm text-muted-foreground">
        Remember your password?{" "}
        <Link href="/login" className="font-medium text-foreground hover:underline underline-offset-4">
          Sign in
        </Link>
      </p>
    </div>
  )
}
