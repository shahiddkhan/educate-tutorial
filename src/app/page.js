"use client"

import { useState } from "react"

const PHONE = "8779009398"
const WA_LINK = `https://wa.me/91${PHONE}?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20admissions%20at%20Educate%20Tutorial.`

// ─── Navbar ──────────────────────────────────────────────────────────────────
function Navbar() {
  const [open, setOpen] = useState(false)
  const links = ["Home", "Classes", "Why Us", "Testimonials", "Contact"]

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2">
          <span className="bg-primary text-white font-heading font-bold text-lg px-2 py-1 rounded">
            ET
          </span>
          <span className="font-heading font-bold text-xl text-gray-800">
            Educate Tutorial
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex gap-6 font-body text-sm font-medium text-gray-600">
          {links.map((l) => (
            <li key={l}>
              <a
                href={`#${l.toLowerCase().replace(" ", "-")}`}
                className="hover:text-primary transition-colors"
              >
                {l}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden p-2 text-gray-600"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <ul className="md:hidden bg-white border-t px-4 py-3 flex flex-col gap-3 font-body text-sm text-gray-700">
          {links.map((l) => (
            <li key={l}>
              <a
                href={`#${l.toLowerCase().replace(" ", "-")}`}
                onClick={() => setOpen(false)}
                className="block hover:text-primary"
              >
                {l}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  )
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section
      id="home"
      className="bg-gradient-to-br from-orange-50 to-blue-50 py-16 px-4"
    >
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-10">
        {/* Text */}
        <div className="flex-1 text-center md:text-left">
          <span className="inline-block bg-orange-100 text-primary text-xs font-semibold px-3 py-1 rounded-full mb-4 font-body">
            Small Batch · Personal Attention
          </span>
          <h1 className="font-heading text-3xl md:text-4xl font-extrabold text-gray-800 leading-tight mb-4">
            Helping Students Build{" "}
            <span className="text-primary">Strong Academic</span> Foundations
          </h1>
          <p className="font-body text-gray-600 text-base mb-6 max-w-md mx-auto md:mx-0">
            Small batch tuition with personal attention for every student. Classes 6–10 · Maths & Science · Mumbai
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
            <a
              href={`tel:${PHONE}`}
              className="bg-primary text-white font-heading font-semibold px-6 py-3 rounded-lg hover:bg-orange-600 transition-colors text-center"
            >
              📞 Call Now
            </a>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 text-white font-heading font-semibold px-6 py-3 rounded-lg hover:bg-green-600 transition-colors text-center"
            >
              💬 WhatsApp Enquiry
            </a>
          </div>
        </div>

        {/* Placeholder Image */}
        <div className="flex-1 w-full max-w-sm mx-auto">
          <div className="bg-gray-200 rounded-xl h-60 flex items-center justify-center border-2 border-dashed border-gray-300">
            <p className="text-gray-400 text-sm font-body text-center px-4">
              Institute classroom photo here
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Classes ─────────────────────────────────────────────────────────────────
function Classes() {
  const classes = [
    {
      title: "Class 6–8 Foundation",
      desc: "Build conceptual clarity in Maths and Science from the ground up.",
      icon: "📚",
      color: "border-primary",
    },
    {
      title: "Class 9–10 Board Preparation",
      desc: "Focused preparation for SSC / CBSE board exams with mock tests.",
      icon: "🎯",
      color: "border-secondary",
    },
    {
      title: "Maths Special Batch",
      desc: "Dedicated Maths batch for students who need extra practice and support.",
      icon: "➕",
      color: "border-green-500",
    },
  ]

  return (
    <section id="classes" className="py-14 px-4 bg-white">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          badge="What We Offer"
          title="Classes Offered"
          sub="Select a batch that suits your child's grade and goal."
        />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-10">
          {classes.map((c) => (
            <a
              key={c.title}
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className={`border-t-4 ${c.color} bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer block`}
            >
              <div className="text-3xl mb-3">{c.icon}</div>
              <h3 className="font-heading font-bold text-gray-800 text-lg mb-2">
                {c.title}
              </h3>
              <p className="font-body text-gray-500 text-sm">{c.desc}</p>
              <span className="inline-block mt-4 text-sm text-secondary font-semibold font-body">
                Enquire →
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Why Us ───────────────────────────────────────────────────────────────────
function WhyUs() {
  const points = [
    { icon: "👥", title: "Small Batch Size", desc: "Maximum 15 students per batch so every child gets individual focus." },
    { icon: "🧑‍🏫", title: "Personal Attention", desc: "Teachers track each student's progress and address doubts personally." },
    { icon: "📝", title: "Regular Tests", desc: "Weekly and monthly tests to keep students exam-ready throughout the year." },
    { icon: "🏅", title: "Experienced Teacher", desc: "Over 10 years of experience in teaching school curriculum subjects." },
  ]

  return (
    <section id="why-us" className="py-14 px-4 bg-orange-50">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          badge="Why Parents Trust Us"
          title="Why Choose Us"
          sub="We focus on understanding, not just marks."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-10">
          {points.map((p) => (
            <div
              key={p.title}
              className="bg-white rounded-xl p-6 flex gap-4 shadow-sm"
            >
              <span className="text-3xl mt-1">{p.icon}</span>
              <div>
                <h3 className="font-heading font-bold text-gray-800 text-base mb-1">
                  {p.title}
                </h3>
                <p className="font-body text-gray-500 text-sm">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Testimonials ─────────────────────────────────────────────────────────────
function Testimonials() {
  const testimonials = [
    {
      name: "Priya Sharma",
      role: "Parent of Class 9 Student",
      text: "My daughter's Maths marks improved from 55 to 88 in just one semester. The small batch size really makes a difference.",
    },
    {
      name: "Rohan Mehta",
      role: "Class 10 Student",
      text: "The teacher explains concepts very clearly and always makes time for our doubts. I felt confident going into my board exams.",
    },
    {
      name: "Sunita Patil",
      role: "Parent of Class 7 Student",
      text: "Very affordable and personal. My son is no longer afraid of Maths. Highly recommend Educate Tutorial to all parents.",
    },
  ]

  return (
    <section id="testimonials" className="py-14 px-4 bg-white">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          badge="What Parents Say"
          title="Testimonials"
          sub="Real words from real parents and students."
        />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-10">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-blue-50 border border-blue-100 rounded-xl p-6"
            >
              <p className="font-body text-gray-600 text-sm mb-4 leading-relaxed">
                "{t.text}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center text-white font-heading font-bold text-sm">
                  {t.name[0]}
                </div>
                <div>
                  <p className="font-heading font-bold text-gray-800 text-sm">
                    {t.name}
                  </p>
                  <p className="font-body text-gray-400 text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Contact ──────────────────────────────────────────────────────────────────
function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", message: "" })
  const [sent, setSent] = useState(false)

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    const msg = `Hello, my name is ${form.name}. My phone: ${form.phone}. Message: ${form.message}`
    const url = `https://wa.me/91${PHONE}?text=${encodeURIComponent(msg)}`
    window.open(url, "_blank")
    setSent(true)
    setForm({ name: "", phone: "", message: "" })
  }

  return (
    <section id="contact" className="py-14 px-4 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          badge="Get In Touch"
          title="Contact Us"
          sub="Reach out for admissions, fees, or any queries."
        />

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Info */}
          <div className="space-y-5">
            <InfoCard icon="📞" label="Phone Number">
              <a href={`tel:${PHONE}`} className="text-primary font-semibold">
                {PHONE}
              </a>
            </InfoCard>
            <InfoCard icon="📍" label="Address">
              <p className="text-gray-500 text-sm">
                Address placeholder – Near XYZ School, Mumbai, Maharashtra
              </p>
            </InfoCard>
            <InfoCard icon="⏰" label="Batch Timings">
              <p className="text-gray-500 text-sm">
                Morning: 7:00 AM – 9:00 AM<br />
                Evening: 5:00 PM – 7:00 PM
              </p>
            </InfoCard>
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-500 text-white font-heading font-semibold px-5 py-3 rounded-lg hover:bg-green-600 transition-colors"
            >
              💬 WhatsApp Enquiry
            </a>
          </div>

          {/* Form */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            {sent ? (
              <div className="text-center py-10">
                <p className="text-2xl mb-2">✅</p>
                <p className="font-heading font-bold text-gray-800">Enquiry Sent!</p>
                <p className="text-sm text-gray-500 mt-1">
                  You were redirected to WhatsApp. We'll reply shortly.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-4 text-secondary text-sm underline"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="font-heading font-bold text-gray-800 text-lg mb-2">
                  Send an Enquiry
                </h3>
                <input
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 font-body text-sm focus:outline-none focus:border-primary"
                />
                <input
                  name="phone"
                  required
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Phone Number"
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 font-body text-sm focus:outline-none focus:border-primary"
                />
                <textarea
                  name="message"
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Your message (e.g. which class, subject, batch time...)"
                  rows={3}
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 font-body text-sm focus:outline-none focus:border-primary resize-none"
                />
                <button
                  type="submit"
                  className="w-full bg-primary text-white font-heading font-semibold py-3 rounded-lg hover:bg-orange-600 transition-colors"
                >
                  Send via WhatsApp
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-300 py-8 px-4">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-sm font-body">
        <div className="flex items-center gap-2">
          <span className="bg-primary text-white font-heading font-bold text-sm px-2 py-0.5 rounded">
            ET
          </span>
          <span className="font-heading font-semibold text-white">Educate Tutorial</span>
        </div>
        <p>
          📞{" "}
          <a href={`tel:${PHONE}`} className="hover:text-primary">
            {PHONE}
          </a>
        </p>
        <p className="text-gray-500 text-xs">
          © {new Date().getFullYear()} Educate Tutorial. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
function SectionHeader({ badge, title, sub }) {
  return (
    <div className="text-center">
      <span className="inline-block bg-orange-100 text-primary text-xs font-semibold px-3 py-1 rounded-full mb-3 font-body">
        {badge}
      </span>
      <h2 className="font-heading text-2xl md:text-3xl font-extrabold text-gray-800">
        {title}
      </h2>
      {sub && (
        <p className="font-body text-gray-500 text-sm mt-2">{sub}</p>
      )}
    </div>
  )
}

function InfoCard({ icon, label, children }) {
  return (
    <div className="flex gap-4 items-start bg-white rounded-xl p-4 shadow-sm">
      <span className="text-2xl mt-0.5">{icon}</span>
      <div>
        <p className="font-heading font-bold text-gray-700 text-sm mb-1">{label}</p>
        {children}
      </div>
    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Classes />
      <WhyUs />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  )
}
