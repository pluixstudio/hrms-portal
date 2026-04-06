import Link from "next/link"

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen flex">
      {/* Left branding panel */}
      <div className="hidden lg:flex lg:w-[45%] flex-col justify-between bg-foreground px-12 py-10 text-background relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-[0.04]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />
        </div>

        {/* Logo */}
        <Link href="/" className="relative flex items-center gap-3 w-fit group">
          <div className="flex size-9 items-center justify-center rounded-lg bg-background/10 border border-background/20 group-hover:bg-background/20 transition-colors">
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M10 2L3 7v11h14V7L10 2z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <path
                d="M7 18v-6h6v6"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <span className="text-lg font-semibold tracking-tight">PeopleOS</span>
        </Link>

        {/* Main content */}
        <div className="relative space-y-8">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-background/20 bg-background/10 px-3 py-1 text-xs font-medium text-background/80">
              <span className="size-1.5 rounded-full bg-emerald-400" />
              Trusted by 500+ companies
            </div>
            <h1 className="text-4xl font-bold leading-tight tracking-tight">
              Modern HR for
              <br />
              modern teams.
            </h1>
            <p className="text-base leading-relaxed text-background/60 max-w-sm">
              Streamline hiring, onboarding, payroll, and performance — all in
              one platform built for the way people work today.
            </p>
          </div>

          {/* Feature list */}
          <ul className="space-y-3">
            {[
              "Smart recruitment & applicant tracking",
              "Automated onboarding workflows",
              "Real-time performance reviews",
              "Payroll & benefits management",
            ].map((feature) => (
              <li key={feature} className="flex items-center gap-3 text-sm text-background/70">
                <div className="flex size-5 shrink-0 items-center justify-center rounded-full bg-background/10">
                  <svg
                    width="10"
                    height="10"
                    viewBox="0 0 10 10"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2 5l2 2 4-4"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                {feature}
              </li>
            ))}
          </ul>
        </div>

        {/* Testimonial */}
        <div className="relative rounded-xl border border-background/10 bg-background/5 p-5 space-y-3">
          <p className="text-sm leading-relaxed text-background/70 italic">
            &ldquo;PeopleOS cut our onboarding time by 60% and gave our HR team
            visibility they never had before. It&rsquo;s genuinely transformed how we
            operate.&rdquo;
          </p>
          <div className="flex items-center gap-3">
            <div className="flex size-8 items-center justify-center rounded-full bg-background/20 text-xs font-semibold">
              SL
            </div>
            <div>
              <p className="text-sm font-medium text-background/90">Sarah Lin</p>
              <p className="text-xs text-background/50">Head of People, Acme Inc.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex flex-1 flex-col items-center justify-center px-6 py-12 bg-background">
        {/* Mobile logo */}
        <Link href="/" className="lg:hidden flex items-center gap-2 mb-8 group">
          <div className="flex size-8 items-center justify-center rounded-lg bg-foreground text-background">
            <svg width="16" height="16" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M10 2L3 7v11h14V7L10 2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
              <path d="M7 18v-6h6v6" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
            </svg>
          </div>
          <span className="text-base font-semibold">PeopleOS</span>
        </Link>

        <div className="w-full max-w-sm">{children}</div>
      </div>
    </div>
  )
}
