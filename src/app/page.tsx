"use client"

import Logo from "@/components/Logo"
import PageContainer from "@/components/PageContainer"
import LandingPageFeatureCard from "@/components/LandingPageFeatureCard"
import Link from "next/link"
import { useState } from "react"
import {
  FiCheck,
  FiFileText,
  FiLinkedin,
  FiMail,
  FiMenu,
  FiMic,
  FiSearch,
  FiUsers,
  FiX,
} from "react-icons/fi"

const navLinks = [
  { label: "Benefits you get", href: "#features" },
  { label: "Introduction", href: "#about" },
  { label: "Pricing", href: "#pricing" },
]

const highlights = [
  "Check your resume and fix weak spots in seconds.",
  "Write cover letters and cold emails that sound natural, not robotic.",
  "Optimize your LinkedIn and find jobs that match your skills.",
  "Practice interview questions so you feel confident on the big day.",
]

const featureItems = [
  { name: "Cover Letter Generator", icon: FiFileText, description: "Generate tailored cover letters instantly" },
  { name: "Resume Analyzer", icon: FiSearch, description: "Get AI feedback on your resume" },
  { name: "Job Matcher", icon: FiUsers, description: "Find roles that match your profile" },
  { name: "Interview Prep", icon: FiMic, description: "Practice with AI-generated interview questions" },
  { name: "LinkedIn Generator", icon: FiLinkedin, description: "Craft an optimized LinkedIn profile" },
  { name: "Cold Email Generator", icon: FiMail, description: "Write outreach emails that get replies" },
]

const plans = [
  {
    name: "Free",
    price: "$0",
    description: "Start writing better applications today.",
    features: [
      { label: "Unlimited Cover Letters", included: true },
      { label: "Resume Analyzer", included: false },
      { label: "Job Matcher", included: false },
      { label: "Interview Prep", included: false },
      { label: "LinkedIn Generator", included: false },
      { label: "Cold Email Generator", included: false },
    ],
    cta: "Start for free",
    href: "/signup",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$5",
    description: "The complete AI career toolkit.",
    features: [
      { label: "Unlimited Cover Letters", included: true },
      { label: "Resume Analyzer", included: true },
      { label: "Job Matcher", included: true },
      { label: "Interview Prep", included: true },
      { label: "LinkedIn Generator", included: true },
      { label: "Cold Email Generator", included: true },
    ],
    cta: "Get Pro",
    href: "/signup",
    highlighted: true,
  },
]

const footerLinks = [
  {
    title: "Product",
    links: [
      { label: "Benefits", href: "#features" },
      { label: "Introduction", href: "#about" },
      { label: "Pricing", href: "#pricing" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Login", href: "/login" },
      { label: "Sign up", href: "/signup" },
      { label: "Redeem code", href: "/redeem" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms of Service", href: "/terms" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Refund Policy", href: "/refund" },
    ],
  },
]

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="min-h-screen w-full">
      {/* NAVBAR */}
      <nav className="flex flex-row justify-between w-full items-center p-4 md:px-8">
        <Logo />

        {/* Desktop links */}
        <ul className="hidden md:flex flex-row gap-8 items-center">
          {navLinks.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>{item.label}</Link>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex flex-row gap-6 items-center">
          <Link href="/login">Login</Link>
          <Link
            href="/signup"
            className="bg-blue-500 hover:bg-blue-700 text-white px-4 py-3 rounded-xl"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <FiX size={26} /> : <FiMenu size={26} />}
        </button>
      </nav>

      {/* Mobile menu panel */}
      {menuOpen && (
        <div className="md:hidden border-b px-4 pb-4 flex flex-col gap-4">
          {navLinks.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </Link>
          ))}
          <Link href="/login" onClick={() => setMenuOpen(false)}>
            Login
          </Link>
          <Link
            href="/signup"
            onClick={() => setMenuOpen(false)}
            className="bg-blue-500 hover:bg-blue-700 text-white px-4 py-3 rounded-xl text-center"
          >
            Get Started
          </Link>
        </div>
      )}

      {/* HERO */}
      <section className="flex flex-col justify-center mt-6 sm:mt-10 min-h-[60vh] lg:min-h-[70vh]" id="intro">
        <PageContainer>
          <div className="flex flex-col gap-8 items-center">
            <div className="flex flex-col items-center text-center gap-4">
              <h1 className="text-3xl sm:text-4xl lg:text-6xl font-semibold">
                Stop stressing over job applications. Let&apos;s land your dream role together.
              </h1>
              <p className="max-w-2xl text-sm sm:text-base">
                Job hunting is exhausting, and you shouldn&apos;t have to do it alone. Whether you need an honest
                resume review, a killer cold email, or someone to practice interview questions with, I&apos;ve got
                your back.
              </p>

              <div className="flex flex-row flex-wrap justify-center gap-2 items-center">
                <Link
                  href="/signup"
                  className="bg-gray-800 shadow-md text-white px-4 py-2 hover:bg-white hover:text-gray-900 border rounded-xl"
                >
                  Get Started Free
                </Link>
                <Link href="/" className="border shadow-md px-4 py-2 rounded-xl">
                  Watch Demo
                </Link>
              </div>
            </div>

            <div className="max-w-4xl w-full mx-auto rounded-2xl bg-gray-100 overflow-hidden shadow-md p-2 sm:p-4">
              <img
                src="/hero.PNG"
                className="w-full max-w-3xl mx-auto h-auto max-h-96 object-contain shadow-2xl"
                alt="CV Genie dashboard preview"
              />
            </div>
          </div>
        </PageContainer>
      </section>

      {/* FEATURES */}
      <section id="features" className="mt-16 sm:mt-24">
        <PageContainer>
          <div className="text-center flex flex-col items-center gap-4">
            <h2 className="text-3xl sm:text-4xl lg:text-6xl font-semibold">Everything you need to stand out.</h2>
            <p className="max-w-2xl text-sm sm:text-base">
              Pick a tool below to polish your profile, write better applications, and land more interviews.
            </p>
          </div>
          <ul className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {featureItems.map((item, index) => (
              <li key={index}>
                <LandingPageFeatureCard name={item.name} icon={item.icon} description={item.description} />
              </li>
            ))}
          </ul>
        </PageContainer>
      </section>

      {/* ABOUT */}
      <section id="about" className="mt-16 sm:mt-24">
        <PageContainer>
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-semibold text-center">What CV-Genie is about.</h2>
          <div className="mt-5 max-w-3xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold tracking-tight mb-4 text-center">
              Job hunting made simple.
            </h3>

            <p className="text-zinc-600 mb-6 leading-relaxed">
              Applying for jobs shouldn&apos;t feel overwhelming. <strong>CV Genie</strong> is a clean, all-in-one AI
              workspace built to help you apply faster and get more interviews. Instead of using boring templates or
              spending hours staring at a blank page, you get simple tools that actually help:
            </p>

            <ul className="space-y-3 mb-6">
              {highlights.map((item, index) => (
                <li key={index} className="flex items-start gap-2.5 text-zinc-700 text-sm md:text-base">
                  <span className="text-blue-600 font-bold mt-0.5">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p className="text-zinc-800 font-medium text-sm border-t border-zinc-100 pt-4">
              No complicated setups. Just the tools you need to land your next job.
            </p>
          </div>
        </PageContainer>
      </section>

      {/* PRICING */}
      <section id="pricing" className="mt-16 sm:mt-24">
        <PageContainer>
          <div className="text-center flex flex-col items-center gap-4">
            <h2 className="text-3xl sm:text-4xl lg:text-6xl font-semibold">Simple, honest pricing.</h2>
            <p className="max-w-2xl text-sm sm:text-base">
              Start free. Upgrade only when you need the full toolkit.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative rounded-2xl p-6 sm:p-8 flex flex-col gap-4 bg-white ${
                  plan.highlighted ? "border-2 border-blue-500 shadow-lg" : "border"
                }`}
              >
                {plan.highlighted && (
                  <span className="absolute -top-3 left-6 bg-blue-500 text-white text-xs px-3 py-1 rounded-full">
                    Most Popular
                  </span>
                )}

                <h3 className="text-xl font-semibold">{plan.name}</h3>
                <p className="text-sm text-gray-500">{plan.description}</p>
                <p className="text-4xl font-bold">
                  {plan.price}
                  <span className="text-base font-normal text-gray-500">/month</span>
                </p>

                <ul className="flex flex-col gap-3 mt-2 text-sm">
                  {plan.features.map((feature) => (
                    <li
                      key={feature.label}
                      className={`flex items-center gap-2 ${feature.included ? "" : "text-gray-400"}`}
                    >
                      {feature.included ? (
                        <FiCheck className="text-green-600 shrink-0" />
                      ) : (
                        <FiX className="text-gray-400 shrink-0" />
                      )}
                      {feature.label}
                    </li>
                  ))}
                </ul>

                <Link
                  href={plan.href}
                  className={`mt-auto text-center rounded-xl px-4 py-3 ${
                    plan.highlighted
                      ? "bg-blue-500 hover:bg-blue-700 text-white"
                      : "border hover:bg-gray-100"
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </PageContainer>
      </section>

      {/* FOOTER */}
      <footer className="border-t mt-16 sm:mt-24">
        <PageContainer>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 py-10 sm:py-12">
            <div className="flex flex-col gap-3">
              <Logo />
              <p className="text-sm text-gray-500 max-w-xs">
                Your AI career partner: resume, cover letters, interview prep, and outreach in one place.
              </p>
            </div>

            {footerLinks.map((group) => (
              <div key={group.title} className="flex flex-col gap-3">
                <h4 className="font-semibold">{group.title}</h4>
                <ul className="flex flex-col gap-2 text-sm text-gray-500">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className="hover:text-gray-900">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t py-6 flex flex-col sm:flex-row justify-between gap-2 text-sm text-gray-500">
            <p>© {new Date().getFullYear()} CV Genie. All rights reserved.</p>
            <p>Built by Hasnat Ahmed</p>
          </div>
        </PageContainer>
      </footer>
    </div>
  )
}