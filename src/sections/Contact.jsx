import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { HiCheck, HiClipboardCopy } from 'react-icons/hi'
import { HiArrowUpRight } from 'react-icons/hi2'
import { CrumpleReveal } from '../components/PaperCrumpleSection'

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [copied, setCopied] = useState(false)

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const copyEmail = () => {
    navigator.clipboard?.writeText('kavinprasanth2306@gmail.com')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const openMail = (subject, body) => {
    const to = 'kavinprasanth2306@gmail.com'
    const ua = navigator.userAgent || ''
    const isAndroid = /android/i.test(ua)
    const query = [
      subject ? `subject=${encodeURIComponent(subject)}` : '',
      body ? `body=${encodeURIComponent(body)}` : '',
    ]
      .filter(Boolean)
      .join('&')

    if (isAndroid) {
      window.location.href = `intent://compose?to=${to}${
        query ? '&' + query : ''
      }#Intent;scheme=mailto;package=com.google.android.gm;end`
      setTimeout(() => {
        window.location.href = `mailto:${to}${query ? '?' + query : ''}`
      }, 500)
    } else {
      window.location.href = `mailto:${to}${query ? '?' + query : ''}`
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const to = 'kavinprasanth2306@gmail.com'
    const rawSubject = `Portfolio Contact from ${formData.name}`
    const rawBody = `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`

    if (window.innerWidth < 768) {
      openMail(rawSubject, rawBody)
    } else {
      const gmailUrl = `https://mail.google.com/mail/u/0/?view=cm&fs=1&tf=cm&to=${to}&su=${encodeURIComponent(
        rawSubject
      )}&body=${encodeURIComponent(rawBody)}`
      window.open(gmailUrl, '_blank', 'width=680,height=600,scrollbars=yes')
    }
  }

  const openGmail = () => {
    if (window.innerWidth < 768) {
      openMail()
    } else {
      window.open(
        'https://mail.google.com/mail/u/0/?view=cm&fs=1&tf=cm&to=kavinprasanth2306@gmail.com',
        '_blank',
        'width=680,height=600,scrollbars=yes'
      )
    }
  }

  return (
    <footer id="contact" className="pt-20 md:pt-32 pb-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-16 md:pb-24 border-b border-[var(--border)]">
        {/* Left: Editorial Statement + Direct Links */}
        <div className="lg:col-span-6 flex flex-col justify-between">
          <div>
            <p className="section-index mb-3">05 / CONTACT</p>
            <h2 className="font-display text-4xl sm:text-6xl md:text-7xl font-bold uppercase tracking-tight text-[var(--fg)] leading-[0.92]">
              Let&apos;s build
              <br />
              <span className="text-[var(--fg-muted)] font-medium">something real.</span>
            </h2>
            <p className="mt-6 text-sm md:text-base text-[var(--fg-muted)] max-w-md leading-relaxed">
              Open to software engineering &amp; AppSec internships, full-stack product builds, and
              security assessments. Drop a note and I&apos;ll respond promptly.
            </p>

            {/* Explicit Hiring Logistics */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-2.5 max-w-lg">
              {[
                { k: 'TARGET ROLE', v: 'SWE / AppSec Intern' },
                { k: 'GRADUATION', v: 'B.Tech CSE · 2029' },
                { k: 'AVAILABILITY', v: 'Remote / Relocation' },
              ].map((item) => (
                <div
                  key={item.k}
                  className="px-3.5 py-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]"
                >
                  <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[var(--fg-muted)]">
                    {item.k}
                  </p>
                  <p className="font-mono text-[11px] font-semibold text-[var(--fg)] mt-0.5">
                    {item.v}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 space-y-5 relative">
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={openGmail}
                data-cursor-text="slide in!"
                className="px-4 sm:px-5 py-3 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] hover:bg-[var(--inv-bg)] hover:text-[var(--inv-fg)] font-mono text-[11px] sm:text-xs tracking-wide transition-colors break-all sm:break-normal"
              >
                kavinprasanth2306@gmail.com
              </button>
              <button
                onClick={copyEmail}
                data-cursor-text={copied ? 'copied!' : 'copy'}
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] hover:border-[var(--border-strong)] hover:bg-[var(--inv-bg)] hover:text-[var(--inv-fg)] font-mono text-[11px] uppercase tracking-wider text-[var(--fg)] transition-colors"
                aria-label="Copy email address"
              >
                {copied ? <HiCheck size={14} /> : <HiClipboardCopy size={14} />}
                <span>{copied ? 'Copied!' : 'Copy Email'}</span>
              </button>
              {copied && (
                <span className="px-3 py-1.5 rounded-full bg-[var(--inv-bg)] text-[var(--inv-fg)] font-mono text-[10px] uppercase tracking-wider shadow-md">
                  Copied to clipboard!
                </span>
              )}
            </div>

            <div className="flex items-center gap-3">
              <a
                href="https://github.com/kavinprasanth2306-a11y"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-text="github"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--border)] font-mono text-[11px] uppercase tracking-wider text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] transition-colors"
              >
                <FaGithub size={14} /> GitHub
              </a>
              <a
                href="https://linkedin.com/in/Kavinprasanthkm"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-text="linkedin"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--border)] font-mono text-[11px] uppercase tracking-wider text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] transition-colors"
              >
                <FaLinkedinIn size={14} /> LinkedIn
              </a>
            </div>
          </div>
        </div>

        {/* Right: Minimal Monochrome Form */}
        <div className="lg:col-span-6">
          <CrumpleReveal dir={-1}>
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 md:p-8 flex flex-col gap-5"
            >
          <div>
            <label
              htmlFor="name"
              className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--fg-muted)] block mb-2"
            >
              01 · Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="Your name"
              className="w-full px-4 py-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] text-[var(--fg)] placeholder:text-[var(--fg-faint)] focus:outline-none focus:border-[var(--fg)] transition-colors text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--fg-muted)] block mb-2"
            >
              02 · Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="you@domain.com"
              className="w-full px-4 py-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] text-[var(--fg)] placeholder:text-[var(--fg-faint)] focus:outline-none focus:border-[var(--fg)] transition-colors text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="message"
              className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--fg-muted)] block mb-2"
            >
              03 · Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={4}
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell me about the role, project, or idea..."
              className="w-full px-4 py-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] text-[var(--fg)] placeholder:text-[var(--fg-faint)] focus:outline-none focus:border-[var(--fg)] transition-colors text-sm resize-none"
            />
          </div>

          <button
            type="submit"
            data-cursor-text="send it!"
            className="mt-1 w-full py-4 rounded-full bg-[var(--inv-bg)] text-[var(--inv-fg)] font-mono text-xs uppercase tracking-[0.18em] font-semibold flex items-center justify-center gap-2 hover:opacity-90 active:scale-[0.99] transition-all"
          >
            Send Message <HiArrowUpRight size={15} />
          </button>
            </form>
          </CrumpleReveal>
        </div>
      </div>

      {/* Bottom Legal / Meta Bar */}
      <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--fg-muted)]">
        <span>&copy; {new Date().getFullYear()} Kavinprasanth KM</span>
        <span>Coimbatore · Tamil Nadu · India</span>
        <span>kavinprasanth.in</span>
      </div>
    </footer>
  )
}
