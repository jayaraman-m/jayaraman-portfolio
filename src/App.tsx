import { useState, useEffect, useRef } from 'react'
import { profileImg } from './profileImage'
import { legendaryLogo } from './legendaryLogo'

// ── Icons (inline SVG components) ────────────────────────────────────────────

function IconMenu() {
  return (
    <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" viewBox="0 0 24 24">
      <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  )
}
function IconX() {
  return (
    <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" viewBox="0 0 24 24">
      <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  )
}
function IconArrow() {
  return (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
    </svg>
  )
}
function IconExternalLink() {
  return (
    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  )
}
function IconGithub() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  )
}
function IconLinkedIn() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" />
    </svg>
  )
}
function IconMail() {
  return (
    <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  )
}
function IconWhatsApp() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm5.8 14.15c-.24.67-1.39 1.29-1.92 1.37-.49.07-1.12.1-3.26-.78-2.58-1.07-4.22-3.7-4.35-3.87-.13-.18-1.05-1.4-1.05-2.67 0-1.27.67-1.9 1.01-2.26.24-.26.54-.33.72-.33.18 0 .36 0 .52.01.17.01.4.06.61.56.24.58.82 2.01.89 2.16.07.15.12.33.02.53-.1.2-.15.33-.3.51-.15.18-.32.4-.46.54-.15.15-.31.31-.13.62.18.31.79 1.3 1.7 2.11 1.17 1.04 2.15 1.36 2.46 1.51.31.15.49.13.67-.08.18-.21.78-.91.99-1.22.21-.31.42-.26.7-.15.28.11 1.78.84 2.09 1 .31.15.52.23.6.36.08.13.08.77-.16 1.44z" />
    </svg>
  )
}
function IconInstagram() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  )
}
function IconCode() {
  return (
    <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
    </svg>
  )
}
function IconSend() {
  return (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
  )
}
function IconCheck() {
  return (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}
function IconDownload() {
  return (
    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  )
}
function IconMonitor({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <rect x="2" y="3" width="20" height="14" rx="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" />
    </svg>
  )
}
function IconPalette({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" /><circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
      <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" /><circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
      <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
    </svg>
  )
}
function IconSmartphone({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <rect x="5" y="2" width="14" height="20" rx="2" /><line x1="12" y1="18" x2="12.01" y2="18" />
    </svg>
  )
}
function IconServer({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <rect x="2" y="2" width="20" height="8" rx="2" /><rect x="2" y="14" width="20" height="8" rx="2" />
      <line x1="6" y1="6" x2="6.01" y2="6" /><line x1="6" y1="18" x2="6.01" y2="18" />
    </svg>
  )
}
function IconDatabase({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
    </svg>
  )
}
function IconCloud({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
    </svg>
  )
}
function IconWrench({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </svg>
  )
}
function IconZap({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  )
}
function IconMapPin({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
    </svg>
  )
}
function IconGraduationCap({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c0 2 3 3 6 3s6-1 6-3v-5" />
    </svg>
  )
}
function IconBriefcase({ size = 19 }: { size?: number }) {
  return (
    <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  )
}
function IconGlobe({ size = 19 }: { size?: number }) {
  return (
    <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  )
}
function IconLayers({ size = 19 }: { size?: number }) {
  return (
    <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 17 12 22 22 17" /><polyline points="2 12 12 17 22 12" />
    </svg>
  )
}
function IconUsers({ size = 19 }: { size?: number }) {
  return (
    <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  )
}
function IconBuilding({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <rect x="4" y="2" width="16" height="20" rx="2" /><path d="M9 22v-4h6v4" />
      <path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01" />
    </svg>
  )
}

// ── Skill data ────────────────────────────────────────────────────────────────

const skillCategories = [
  {
    title: 'Frontend',
    icon: <IconMonitor size={21} />,
    color: '#A855F7',
    items: ['React', 'Next.js', 'Angular', 'Vue', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Vite', 'SCSS', 'Redux'],
  },
  {
    title: 'Backend',
    icon: <IconServer size={21} />,
    color: '#38BDF8',
    items: ['Node.js', 'Express', 'NestJS', 'Python', 'Django', 'FastAPI', 'Flask', 'Java', 'Spring Boot', 'Go', 'GraphQL'],
  },
  {
    title: 'Mobile',
    icon: <IconSmartphone size={21} />,
    color: '#EC4899',
    items: ['React Native', 'Flutter', 'iOS (Swift)', 'Android (Kotlin)', 'Ionic'],
  },
  {
    title: 'Databases',
    icon: <IconDatabase size={21} />,
    color: '#34D399',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Firebase', 'Supabase'],
  },
  {
    title: 'DevOps & Cloud',
    icon: <IconCloud size={21} />,
    color: '#F59E0B',
    items: ['Docker', 'Kubernetes', 'GitHub Actions', 'AWS', 'Azure', 'GCP', 'Terraform'],
  },
  {
    title: 'Design & Tools',
    icon: <IconWrench size={21} />,
    color: '#818CF8',
    items: ['Figma', 'Git', 'GitHub', 'WordPress', 'Shopify', 'Stripe'],
  },
]

const projects = [
  {
    title: 'Business Tamil Nadu',
    desc: 'Statewide business discovery platform to find trusted businesses, professionals and services across all 38 districts.',
    tags: ['React', 'Node.js', 'MongoDB', 'Tailwind CSS'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=700&h=420&fit=crop&auto=format',
    liveUrl: 'https://businesstamilnadu.vercel.app/',
    domain: 'businesstamilnadu.vercel.app',
    color: '#A855F7',
  },
  {
    title: 'DSR Civil Constructions',
    desc: 'Building contractor website for homes, villas, commercial buildings and industrial sheds across Tamil Nadu, in Tamil and English.',
    tags: ['React', 'TypeScript', 'Framer Motion', 'Tailwind CSS'],
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=700&h=420&fit=crop&auto=format',
    liveUrl: 'https://dsrcivilconstructions.in',
    domain: 'dsrcivilconstructions.in',
    color: '#38BDF8',
  },
  {
    title: 'GSD Events',
    desc: 'Wedding and event planners in Vijayamangalam — weddings, receptions, engagements and corporate events with gallery and enquiry.',
    tags: ['React', 'Vite'],
    image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=700&h=420&fit=crop&auto=format',
    liveUrl: 'https://gsd-events.vercel.app/',
    domain: 'gsd-events.vercel.app',
    color: '#EC4899',
  },
  {
    title: 'K7 Fitness Studio & Gym',
    desc: "Gym website with training programs, memberships, trainers and gallery under the tagline \"Train hard. Live strong.\"",
    tags: ['JavaScript', 'HTML', 'CSS'],
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=700&h=420&fit=crop&auto=format',
    liveUrl: 'https://k7fitness.vercel.app/',
    domain: 'k7fitness.vercel.app',
    color: '#34D399',
  },
]

// ── Developer Illustration ────────────────────────────────────────────────────

function DevIllustration() {
  return (
    <svg viewBox="0 0 480 420" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', maxWidth: 480 }}>
      {/* Desk surface */}
      <ellipse cx="240" cy="360" rx="210" ry="22" fill="rgba(37,99,235,0.07)" />

      {/* Monitor base */}
      <rect x="210" y="300" width="60" height="10" rx="5" fill="#94a3b8" />
      <rect x="225" y="290" width="30" height="14" rx="3" fill="#94a3b8" />

      {/* Monitor */}
      <rect x="80" y="100" width="320" height="200" rx="16" fill="#0F172A" />
      <rect x="88" y="108" width="304" height="184" rx="12" fill="#111827" />

      {/* Screen glow */}
      <rect x="96" y="116" width="288" height="168" rx="8" fill="url(#screenGrad)" />

      {/* Code lines on screen */}
      {[0,1,2,3,4,5,6].map((i) => (
        <g key={i}>
          <rect x={108 + (i%3)*8} y={132 + i*20} width={40 + (i*17)%70} height="6" rx="3" fill={i===2 ? '#38BDF8' : i===4 ? '#a78bfa' : 'rgba(255,255,255,0.15)'} opacity={0.9} />
          {i < 6 && <rect x={160 + (i%3)*4} y={132 + i*20} width={20 + (i*11)%40} height="6" rx="3" fill={i===1 ? '#34d399' : i===3 ? '#fbbf24' : 'rgba(255,255,255,0.08)'} opacity={0.8} />}
        </g>
      ))}

      {/* Cursor blink */}
      <rect x="108" y="272" width="2" height="14" rx="1" fill="#38BDF8" opacity="0.9">
        <animate attributeName="opacity" values="0.9;0;0.9" dur="1s" repeatCount="indefinite" />
      </rect>

      {/* Laptop base */}
      <rect x="130" y="298" width="220" height="12" rx="6" fill="#1e293b" />

      {/* Floating UI elements */}
      <g transform="translate(360 90)">
        <rect width="90" height="56" rx="12" fill="rgba(255,255,255,0.85)" stroke="rgba(37,99,235,0.2)" strokeWidth="1" />
        <circle cx="22" cy="20" r="10" fill="rgba(37,99,235,0.15)" />
        <rect x="38" y="14" width="38" height="5" rx="2.5" fill="#2563EB" opacity="0.5" />
        <rect x="38" y="23" width="26" height="4" rx="2" fill="#94a3b8" opacity="0.5" />
        <rect x="12" y="38" width="66" height="5" rx="2.5" fill="#38BDF8" opacity="0.35" />
        <animateTransform attributeName="transform" type="translate" values="360 90;360 78;360 90" dur="3.5s" repeatCount="indefinite" />
      </g>

      <g transform="translate(26 120)">
        <rect width="80" height="50" rx="12" fill="rgba(255,255,255,0.8)" stroke="rgba(56,189,248,0.25)" strokeWidth="1" />
        <rect x="12" y="12" width="56" height="5" rx="2.5" fill="#2563EB" opacity="0.4" />
        <rect x="12" y="22" width="40" height="4" rx="2" fill="#94a3b8" opacity="0.4" />
        <circle cx="52" cy="36" r="8" fill="rgba(56,189,248,0.2)" stroke="#38BDF8" strokeWidth="1.5" />
        <animateTransform attributeName="transform" type="translate" values="26 120;26 132;26 120" dur="4s" repeatCount="indefinite" />
      </g>

      {/* Person silhouette */}
      {/* Head */}
      <circle cx="240" cy="62" r="30" fill="#fde68a" />
      {/* Hair */}
      <path d="M213 52 Q218 28 240 26 Q262 28 267 52 Q258 38 240 36 Q222 38 213 52z" fill="#1e293b" />
      {/* Face features */}
      <circle cx="230" cy="62" r="3.5" fill="#1e293b" />
      <circle cx="250" cy="62" r="3.5" fill="#1e293b" />
      <path d="M232 74 Q240 80 248 74" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" fill="none" />
      {/* Glasses */}
      <rect x="222" y="56" width="14" height="10" rx="5" fill="none" stroke="#2563EB" strokeWidth="1.5" />
      <rect x="244" y="56" width="14" height="10" rx="5" fill="none" stroke="#2563EB" strokeWidth="1.5" />
      <line x1="236" y1="61" x2="244" y2="61" stroke="#2563EB" strokeWidth="1.5" />

      {/* Shirt / body */}
      <path d="M200 92 L280 92 L294 210 L186 210 Z" fill="#2563EB" />
      {/* Collar */}
      <path d="M228 92 L240 110 L252 92" fill="#f8fbff" />
      {/* Arms */}
      <path d="M200 100 L170 180 Q165 195 175 198 L196 198 L210 130z" fill="#fde68a" />
      <path d="M280 100 L310 180 Q315 195 305 198 L284 198 L270 130z" fill="#fde68a" />
      {/* Hands on keyboard */}
      <ellipse cx="180" cy="308" rx="22" ry="12" fill="#fde68a" />
      <ellipse cx="300" cy="308" rx="22" ry="12" fill="#fde68a" />

      <defs>
        <linearGradient id="screenGrad" x1="96" y1="116" x2="384" y2="284" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1e3a5f" />
          <stop offset="100%" stopColor="#0f1e3d" />
        </linearGradient>
      </defs>
    </svg>
  )
}

// ── Intersection observer hook ────────────────────────────────────────────────

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true) }, { threshold })
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])
  return { ref, inView }
}

// ── Animated section wrapper ──────────────────────────────────────────────────

function AnimSection({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const { ref, inView } = useInView()
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(36px)',
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  )
}

// ── Navbar ────────────────────────────────────────────────────────────────────

function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')

  const links = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Education', 'Contact']

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48)
      const scrollPos = window.scrollY + 140
      let current = 'home'
      for (const id of links.map((l) => l.toLowerCase())) {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= scrollPos) {
          current = id
        }
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id: string) => {
    setOpen(false)
    setActive(id.toLowerCase())
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        transition: 'all 0.4s ease',
        background: scrolled ? 'rgba(7, 5, 14, 0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(168, 85, 247, 0.22)' : 'none',
        boxShadow: scrolled ? '0 8px 32px rgba(0, 0, 0, 0.7)' : 'none',
      }}
    >
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72 }}>
        {/* Logo with Legendary One Brand Mark */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }} onClick={() => scrollTo('home')}>
          <div style={{ width: 40, height: 40, borderRadius: 12, overflow: 'hidden', border: '2px solid rgba(192, 132, 252, 0.75)', boxShadow: '0 0 16px rgba(168,85,247,0.45)', background: '#000000', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 3 }}>
            <img src={legendaryLogo} alt="Legendary One Logo" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
          </div>
          <span style={{ fontWeight: 700, fontSize: 18, color: '#FFFFFF' }}>Jayaraman<span style={{ color: '#C084FC' }}>.</span></span>
        </div>

        {/* Desktop links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 36 }} className="hidden-mobile">
          {links.map((l) => {
            const isActive = active === l.toLowerCase()
            return (
              <button
                key={l}
                onClick={() => scrollTo(l)}
                className="nav-link"
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: '6px 0',
                  position: 'relative',
                  color: isActive ? '#FFFFFF' : undefined,
                  fontWeight: isActive ? 600 : 500,
                  transition: 'color 0.2s ease',
                }}
              >
                {l}
                <span
                  style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    bottom: 0,
                    height: 2,
                    borderRadius: 2,
                    background: 'linear-gradient(90deg, #A855F7, #38BDF8)',
                    transform: isActive ? 'scaleX(1)' : 'scaleX(0)',
                    opacity: isActive ? 1 : 0,
                    transition: 'transform 0.25s ease, opacity 0.25s ease',
                  }}
                />
              </button>
            )
          })}
          <button className="btn-primary" style={{ padding: '10px 24px', fontSize: 14, background: 'linear-gradient(135deg, #7C3AED, #9333EA)', boxShadow: '0 6px 20px rgba(124,58,237,0.45)' }} onClick={() => scrollTo('contact')}>
            Let's Talk <IconArrow />
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#FFFFFF', display: 'none' }}
          className="show-mobile"
        >
          {open ? <IconX /> : <IconMenu />}
        </button>
      </div>

      {/* Mobile menu */}
      <div style={{
        overflow: 'hidden',
        maxHeight: open ? 480 : 0,
        transition: 'max-height 0.4s ease',
        background: 'rgba(10, 7, 20, 0.98)',
        backdropFilter: 'blur(20px)',
        borderBottom: open ? '1px solid rgba(168, 85, 247, 0.25)' : 'none',
      }}>
        <div style={{ padding: '16px 32px 24px', display: 'flex', flexDirection: 'column', gap: 4 }}>
          {links.map((l) => (
            <button key={l} onClick={() => scrollTo(l)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '12px 0', textAlign: 'left', fontWeight: 500, fontSize: 16, color: '#F1F5F9', borderBottom: '1px solid rgba(168, 85, 247, 0.12)', fontFamily: 'Poppins, sans-serif' }}>{l}</button>
          ))}
          <button className="btn-primary" style={{ marginTop: 12, justifyContent: 'center', background: 'linear-gradient(135deg, #7C3AED, #9333EA)' }} onClick={() => scrollTo('contact')}>Let's Talk <IconArrow /></button>
        </div>
      </div>
    </nav>
  )
}

// ── Professional Interactive Background Components ───────────────────────────

function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId: number
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth)
    let height = (canvas.height = canvas.parentElement?.clientHeight || window.innerHeight)

    const handleResize = () => {
      if (!canvas) return
      width = canvas.width = canvas.parentElement?.clientWidth || window.innerWidth
      height = canvas.height = canvas.parentElement?.clientHeight || window.innerHeight
    }
    window.addEventListener('resize', handleResize)

    const particleCount = Math.min(Math.floor(width / 24), 52)
    const particles: Array<{
      x: number
      y: number
      vx: number
      vy: number
      radius: number
      color: string
      alpha: number
    }> = []

    const colors = ['#A855F7', '#C084FC', '#7C3AED', '#6366F1', '#38BDF8', '#D946EF']

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        radius: Math.random() * 1.8 + 1.2,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.45 + 0.35,
      })
    }

    let mouseX = -1000
    let mouseY = -1000

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouseX = e.clientX - rect.left
      mouseY = e.clientY - rect.top
    }

    const handleMouseLeave = () => {
      mouseX = -1000
      mouseY = -1000
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseleave', handleMouseLeave)

    const maxDist = 120

    const render = () => {
      ctx.clearRect(0, 0, width, height)

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]

        const dx = mouseX - p.x
        const dy = mouseY - p.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < 115) {
          const force = (115 - dist) / 115
          p.x -= (dx / dist) * force * 1.15
          p.y -= (dy / dist) * force * 1.15
        }

        p.x += p.vx
        p.y += p.vy

        if (p.x < 0) p.x = width
        if (p.x > width) p.x = 0
        if (p.y < 0) p.y = height
        if (p.y > height) p.y = 0

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.globalAlpha = p.alpha
        ctx.fill()

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j]
          const dist2 = Math.hypot(p.x - p2.x, p.y - p2.y)
          if (dist2 < maxDist) {
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.strokeStyle = '#A855F7'
            ctx.globalAlpha = (1 - dist2 / maxDist) * 0.22
            ctx.lineWidth = 1
            ctx.stroke()
          }
        }
      }

      ctx.globalAlpha = 1
      animationFrameId = requestAnimationFrame(render)
    }

    render()

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 1,
      }}
    />
  )
}

function SectionAnimatedBackground({
  variant = 'section',
}: {
  glyph1?: string
  glyph2?: string
  glyph3?: string
  variant?: 'hero' | 'section'
}) {
  if (variant === 'hero') {
    return (
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
        {/* Calm, refined ambient spotlight */}
        <div
          className="aurora-orb-1 hero-blob"
          style={{
            width: 680,
            height: 680,
            background: 'radial-gradient(circle, rgba(124, 58, 237, 0.28) 0%, rgba(99, 102, 241, 0.12) 45%, transparent 72%)',
            top: '-18%',
            right: '-10%',
          }}
        />
        <div
          className="aurora-orb-2 hero-blob"
          style={{
            width: 520,
            height: 520,
            background: 'radial-gradient(circle, rgba(56, 189, 248, 0.12) 0%, rgba(124, 58, 237, 0.08) 45%, transparent 72%)',
            bottom: '-14%',
            left: '-10%',
          }}
        />

        {/* Crisp low-opacity architectural grid */}
        <div
          className="tech-grid-pattern"
          style={{
            position: 'absolute',
            inset: 0,
            maskImage: 'radial-gradient(ellipse at 50% 45%, black 35%, transparent 82%)',
            WebkitMaskImage: 'radial-gradient(ellipse at 50% 45%, black 35%, transparent 82%)',
            opacity: 0.45,
          }}
        />

        {/* Single subtle interactive canvas (Hero only — fast on mobile) */}
        <div style={{ position: 'absolute', inset: 0, opacity: 0.45 }}>
          <ParticleCanvas />
        </div>
      </div>
    )
  }

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
      {/* Hairline section divider glow */}
      <div style={{ position: 'absolute', top: 0, left: '12%', right: '12%', height: 1, background: 'linear-gradient(90deg, transparent, rgba(168, 85, 247, 0.2), transparent)' }} />
      {/* Whisper-soft ambient glow so content stays crisp and readable */}
      <div
        style={{
          position: 'absolute',
          width: 640,
          height: 360,
          top: '-8%',
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'radial-gradient(ellipse, rgba(124, 58, 237, 0.09) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />
      <div
        className="tech-grid-pattern"
        style={{
          position: 'absolute',
          inset: 0,
          maskImage: 'radial-gradient(ellipse at 50% 0%, black 0%, transparent 65%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 50% 0%, black 0%, transparent 65%)',
          opacity: 0.16,
        }}
      />
    </div>
  )
}

// ── Hero ──────────────────────────────────────────────────────────────────────

function Hero() {
  const [typed, setTyped] = useState('')
  const roles = ['AI Full Stack Developer', 'React & Next.js Developer', 'Web & Mobile Engineer']
  const roleRef = useRef(0)
  const charRef = useRef(0)
  const dirRef = useRef<'fwd' | 'bwd'>('fwd')

  useEffect(() => {
    const tick = () => {
      const role = roles[roleRef.current]
      if (dirRef.current === 'fwd') {
        charRef.current++
        setTyped(role.slice(0, charRef.current))
        if (charRef.current === role.length) { dirRef.current = 'bwd'; return 1800 }
      } else {
        charRef.current--
        setTyped(role.slice(0, charRef.current))
        if (charRef.current === 0) { dirRef.current = 'fwd'; roleRef.current = (roleRef.current + 1) % roles.length }
      }
      return dirRef.current === 'fwd' ? 80 : 45
    }
    let id: ReturnType<typeof setTimeout>
    const loop = () => { const delay = tick(); id = setTimeout(loop, delay) }
    id = setTimeout(loop, 200)
    return () => clearTimeout(id)
  }, [])

  const socialLinks = [
    { icon: <IconGithub />, label: 'GitHub', href: 'https://github.com/jayaraman-m', color: '#FFFFFF', glow: 'rgba(255,255,255,0.4)' },
    { icon: <IconLinkedIn />, label: 'LinkedIn', href: 'https://www.linkedin.com/in/jayaraman-m-dev/', color: '#38BDF8', glow: 'rgba(56,189,248,0.5)' },
    { icon: <IconWhatsApp />, label: 'WhatsApp', href: 'https://wa.me/919043780339', color: '#25D366', glow: 'rgba(37,211,102,0.5)' },
    { icon: <IconInstagram />, label: 'Instagram', href: 'https://instagram.com/_jayaraman.m_07', color: '#E1306C', glow: 'rgba(225,48,108,0.5)' },
    { icon: <IconMail />, label: 'Email', href: 'mailto:vetrijayaram339@gmail.com', color: '#C084FC', glow: 'rgba(192,132,252,0.5)' },
  ]

  return (
    <section id="home" className="animated-dark-mesh" style={{ minHeight: '100vh', position: 'relative', display: 'flex', alignItems: 'center', overflow: 'hidden', paddingTop: 72, color: '#F8FAFC' }}>
      {/* Calm, Linear-inspired Ambient Background */}
      <SectionAnimatedBackground variant="hero" />

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '80px 32px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center', width: '100%', position: 'relative', zIndex: 2 }} className="hero-grid">
        {/* Text side */}
        <div style={{ animation: 'fadeInUp 0.8s ease forwards' }}>
          <a
            href="https://www.legendaryone.in/"
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(168, 85, 247, 0.12)', border: '1px solid rgba(168, 85, 247, 0.3)', borderRadius: 50, padding: '6px 20px', marginBottom: 28, backdropFilter: 'blur(10px)', boxShadow: '0 0 20px rgba(168,85,247,0.2)', textDecoration: 'none' }}
          >
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#22c55e', animation: 'pulse-ring 2.5s ease infinite', boxShadow: '0 0 10px #22c55e' }} />
            <span style={{ fontSize: 12.5, fontWeight: 600, color: '#C084FC', letterSpacing: '0.04em' }}>AI FULL STACK DEVELOPER @ LEGENDARY ONE</span>
          </a>

          <h1 style={{ fontSize: 'clamp(2.4rem, 5vw, 4rem)', fontWeight: 800, lineHeight: 1.12, letterSpacing: '-0.03em', marginBottom: 16, color: '#FFFFFF' }}>
            Hi, I'm{' '}
            <span className="gradient-text-violet">Jayaraman</span>
          </h1>

          <div style={{ fontSize: 'clamp(1.1rem, 2.5vw, 1.5rem)', fontWeight: 600, color: '#E2E8F0', marginBottom: 24, minHeight: 40, display: 'flex', alignItems: 'center', gap: 4 }}>
            <span className="gradient-text-violet">{typed}</span>
            <span className="animate-blink" style={{ color: '#C084FC', fontWeight: 300 }}>|</span>
          </div>

          <p style={{ fontSize: 'clamp(0.95rem, 1.5vw, 1.1rem)', color: '#94A3B8', lineHeight: 1.8, maxWidth: 520, marginBottom: 40 }}>
            AI Full Stack Developer at Legendary One building scalable web applications, mobile platforms, and AI-powered digital products for real-world clients.
          </p>

          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            <button
              className="btn-primary"
              style={{ background: 'linear-gradient(135deg, #7C3AED, #9333EA)', boxShadow: '0 8px 24px rgba(124, 58, 237, 0.45)' }}
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View Projects <IconArrow />
            </button>
            <button
              className="btn-outline"
              style={{ color: '#C084FC', borderColor: 'rgba(168, 85, 247, 0.5)', background: 'rgba(14, 10, 26, 0.6)' }}
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Contact Me <IconMail />
            </button>
          </div>

          {/* Social quick links with dynamic color-shifting hover */}
          <div style={{ display: 'flex', gap: 14, marginTop: 40, alignItems: 'center', flexWrap: 'wrap' }}>
            <span style={{ fontSize: 13, color: '#94A3B8', fontWeight: 500 }}>Find me on</span>
            {socialLinks.map(({ icon, label, href, color, glow }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: '50%',
                  background: 'rgba(14, 10, 26, 0.85)',
                  backdropFilter: 'blur(10px)',
                  border: '1.5px solid rgba(168, 85, 247, 0.25)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#C084FC',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  textDecoration: 'none',
                  boxShadow: '0 4px 14px rgba(0, 0, 0, 0.4)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = `linear-gradient(135deg, rgba(22, 14, 42, 0.95), ${color}33)`
                  e.currentTarget.style.color = color
                  e.currentTarget.style.borderColor = color
                  e.currentTarget.style.transform = 'translateY(-4px) scale(1.08)'
                  e.currentTarget.style.boxShadow = `0 8px 24px rgba(0, 0, 0, 0.6), 0 0 20px ${glow}`
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(14, 10, 26, 0.85)'
                  e.currentTarget.style.color = '#C084FC'
                  e.currentTarget.style.borderColor = 'rgba(168, 85, 247, 0.25)'
                  e.currentTarget.style.transform = 'translateY(0) scale(1)'
                  e.currentTarget.style.boxShadow = '0 4px 14px rgba(0, 0, 0, 0.4)'
                }}
              >
                {icon}
              </a>
            ))}
          </div>
        </div>

        {/* Illustration side */}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', animation: 'float 4s ease-in-out infinite', position: 'relative' }} className="hero-illustration">
          {/* Decorative rotating dashed rings */}
          <div style={{ position: 'absolute', width: 440, height: 440, borderRadius: '50%', border: '1.5px dashed rgba(168, 85, 247, 0.35)', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', animation: 'spin-slow 24s linear infinite', pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', width: 360, height: 360, borderRadius: '50%', border: '1px solid rgba(192, 132, 252, 0.3)', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(168, 85, 247, 0.35) 0%, rgba(99, 102, 241, 0.15) 50%, transparent 70%)', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', filter: 'blur(24px)', pointerEvents: 'none' }} />

          {/* Floating badge top-left with interactive hover */}
          <div
            style={{
              position: 'absolute',
              top: '10%',
              left: -32,
              borderRadius: 30,
              padding: '10px 18px',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              background: 'rgba(14, 10, 26, 0.88)',
              backdropFilter: 'blur(16px)',
              boxShadow: '0 12px 30px rgba(0, 0, 0, 0.6), 0 0 20px rgba(168, 85, 247, 0.25)',
              border: '1.5px solid rgba(168, 85, 247, 0.35)',
              zIndex: 10,
              transition: 'all 0.3s ease',
              cursor: 'pointer',
            }}
            className="animate-float-slow"
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#38BDF8'
              e.currentTarget.style.boxShadow = '0 16px 36px rgba(0, 0, 0, 0.7), 0 0 28px rgba(56, 189, 248, 0.45)'
              e.currentTarget.style.transform = 'translateY(-4px) scale(1.05)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(168, 85, 247, 0.35)'
              e.currentTarget.style.boxShadow = '0 12px 30px rgba(0, 0, 0, 0.6), 0 0 20px rgba(168, 85, 247, 0.25)'
              e.currentTarget.style.transform = 'translateY(0) scale(1)'
            }}
          >
            <span style={{ color: '#38BDF8', display: 'flex', alignItems: 'center' }}><IconZap size={18} /></span>
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#FFFFFF', lineHeight: 1.2 }}>Clean Code</div>
              <div style={{ fontSize: 10, color: '#38BDF8', fontWeight: 600 }}>& Fast UI</div>
            </div>
          </div>

          {/* Floating badge bottom-right with interactive hover */}
          <div
            style={{
              position: 'absolute',
              bottom: '12%',
              right: -28,
              borderRadius: 30,
              padding: '10px 18px',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              background: 'rgba(14, 10, 26, 0.88)',
              backdropFilter: 'blur(16px)',
              boxShadow: '0 12px 30px rgba(0, 0, 0, 0.6), 0 0 20px rgba(236, 72, 153, 0.25)',
              border: '1.5px solid rgba(236, 72, 153, 0.35)',
              zIndex: 10,
              transition: 'all 0.3s ease',
              cursor: 'pointer',
            }}
            className="animate-float-alt"
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#EC4899'
              e.currentTarget.style.boxShadow = '0 16px 36px rgba(0, 0, 0, 0.7), 0 0 28px rgba(236, 72, 153, 0.45)'
              e.currentTarget.style.transform = 'translateY(-4px) scale(1.05)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(236, 72, 153, 0.35)'
              e.currentTarget.style.boxShadow = '0 12px 30px rgba(0, 0, 0, 0.6), 0 0 20px rgba(236, 72, 153, 0.25)'
              e.currentTarget.style.transform = 'translateY(0) scale(1)'
            }}
          >
            <span style={{ color: '#EC4899', display: 'flex', alignItems: 'center' }}><IconPalette size={18} /></span>
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#FFFFFF', lineHeight: 1.2 }}>UI / UX Design</div>
              <div style={{ fontSize: 10, color: '#EC4899', fontWeight: 600 }}>Pixel-Perfect</div>
            </div>
          </div>

          {/* Profile photo with vibrant glowing ring */}
          <div
            style={{
              position: 'relative',
              zIndex: 2,
              width: 320,
              height: 320,
              borderRadius: '50%',
              padding: 6,
              background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.8), rgba(99, 102, 241, 0.6), rgba(236, 72, 153, 0.6))',
              boxShadow: '0 25px 60px rgba(0, 0, 0, 0.8), 0 0 40px rgba(168, 85, 247, 0.35)',
            }}
          >
            <div style={{ width: '100%', height: '100%', borderRadius: '50%', overflow: 'hidden', background: '#0F172A' }}>
              <img src={profileImg} alt="Jayaraman" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{ position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, opacity: 0.6, zIndex: 2 }}>
        <span style={{ fontSize: 11, fontWeight: 500, color: '#94A3B8', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Scroll</span>
        <div style={{ width: 1.5, height: 48, background: 'linear-gradient(to bottom, #C084FC, transparent)', borderRadius: 2, animation: 'float 2s ease-in-out infinite' }} />
      </div>
    </section>
  )
}

// ── Waving Developer Vector Illustration (About Me) ──────────────────────────

function WavingDeveloperIllustration() {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: 340,
        margin: '0 auto 20px',
        borderRadius: 24,
        padding: '16px 12px',
        background: 'rgba(14, 9, 28, 0.72)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        border: `1.5px solid ${isHovered ? 'rgba(192, 132, 252, 0.6)' : 'rgba(168, 85, 247, 0.25)'}`,
        boxShadow: isHovered
          ? '0 16px 40px rgba(0,0,0,0.7), 0 0 30px rgba(168,85,247,0.35)'
          : '0 8px 24px rgba(0,0,0,0.4), 0 0 15px rgba(168,85,247,0.15)',
        transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
        textAlign: 'center',
        cursor: 'pointer',
      }}
    >
      <svg
        viewBox="0 0 380 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', height: 'auto', display: 'block' }}
      >
        <defs>
          <linearGradient id="aboutVestGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#6D28D9" />
          </linearGradient>

          <linearGradient id="aboutSkinGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FCD34D" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>

          <linearGradient id="targetHalo" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.05" />
          </linearGradient>

          <filter id="aboutSoftGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Ambient Room Lighting */}
        <ellipse cx="190" cy="180" rx="140" ry="90" fill="#7C3AED" opacity="0.12" filter="url(#aboutSoftGlow)" />

        {/* ── Floor Baseline Line ── */}
        <line x1="20" y1="315" x2="360" y2="315" stroke="#3B156E" strokeWidth="2.5" strokeOpacity="0.8" />
        <line x1="120" y1="315" x2="310" y2="315" stroke="#A855F7" strokeWidth="2" strokeOpacity="0.8" />

        {/* ── Minimalist Clouds Floating in Background ── */}
        <g style={{ animation: 'cloud-drift 5s ease-in-out infinite alternate' }}>
          {/* Top Left Cloud */}
          <path
            d="M10 108 C10 88, 38 82, 54 94 C68 82, 98 88, 94 108 C94 114, 10 114, 10 108 Z"
            fill="#DDD6FE"
            opacity="0.9"
          />
        </g>
        <g style={{ animation: 'cloud-drift 6s ease-in-out infinite alternate 1s' }}>
          {/* Lower Target Cloud */}
          <path
            d="M130 252 C130 238, 150 232, 162 240 C172 232, 192 238, 190 252 C190 258, 130 258, 130 252 Z"
            fill="#C4B5FD"
            opacity="0.85"
          />
        </g>

        {/* ── Goal Bullseye Target (Precision & Clean Architecture) ── */}
        {/* Tripod Stand */}
        <line x1="100" y1="225" x2="70" y2="315" stroke="#241042" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="100" y1="225" x2="130" y2="315" stroke="#241042" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="82" y1="275" x2="118" y2="275" stroke="#2D1554" strokeWidth="2" strokeLinecap="round" />

        {/* Target Concentric Circles */}
        <circle cx="100" cy="165" r="70" fill="#100824" stroke="#3B1A6E" strokeWidth="2" />
        <circle cx="100" cy="165" r="48" fill="#180D34" stroke="#7C3AED" strokeWidth="1.8" />
        <circle cx="100" cy="165" r="26" fill="#25124A" stroke="#A855F7" strokeWidth="2.2" filter="url(#aboutSoftGlow)" />
        <circle cx="100" cy="165" r="7" fill="#C084FC" />

        {/* Arrow in Bullseye */}
        <line x1="152" y1="113" x2="100" y2="165" stroke="#EDE9FE" strokeWidth="3" strokeLinecap="round" />
        <polygon points="144,122 154,112 160,126" fill="#8B5CF6" />
        <polygon points="150,116 160,106 166,120" fill="#A855F7" />

        {/* ── Confident Standing Developer (Center-Right) ── */}
        <g style={{ animation: 'dev-breathe-subtle 4s ease-in-out infinite' }}>
          {/* Legs & Boots in Stepped Stance */}
          {/* Straight Left Leg in Vibrant Violet */}
          <rect x="194" y="165" width="40" height="135" rx="10" fill="#7C3AED" stroke="#9333EA" strokeWidth="1" />
          {/* Left Boot on Floor */}
          <path d="M190 295 C190 285, 206 285, 232 285 L234 315 L190 315 Z" fill="#100720" stroke="#7C3AED" strokeWidth="1.2" />
          <rect x="190" y="308" width="44" height="7" rx="2" fill="#2E1065" />

          {/* Stepped Casual Right Leg */}
          <path d="M228 168 L272 210 L300 274 L260 286 L238 226 Z" fill="#7C3AED" stroke="#9333EA" strokeWidth="1" />
          {/* Right Boot Stepped */}
          <g transform="translate(242, 270)">
            <path d="M4 14 L42 22 L52 38 L4 38 Z" fill="#6D28D9" stroke="#A855F7" strokeWidth="1.2" filter="url(#aboutSoftGlow)" />
            <rect x="4" y="34" width="48" height="6" rx="2" fill="#2E1065" />
          </g>

          {/* Torso in Crisp White/Lavender Tee */}
          <path d="M198 94 C198 88, 252 88, 252 94 L258 170 L194 170 Z" fill="#EDE9FE" />

          {/* Left Arm on Hip (Vibrant Violet Sleeve + Yellow Hand) */}
          <path d="M198 94 Q146 106 162 160" stroke="#7C3AED" strokeWidth="26" strokeLinecap="round" fill="none" />
          {/* Left Hand on Waist */}
          <g transform="translate(176, 142)">
            <path d="M0 0 L-10 12 L-6 24 L4 20 Z" fill="url(#aboutSkinGrad)" stroke="#D97706" strokeWidth="0.8" />
            <line x1="-8" y1="14" x2="-4" y2="24" stroke="#D97706" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="-5" y1="16" x2="-1" y2="25" stroke="#D97706" strokeWidth="1.5" strokeLinecap="round" />
          </g>

          {/* Head & Collar */}
          <g>
            {/* Dark Navy Collar */}
            <path d="M210 94 Q226 100 242 94" stroke="#0F081D" strokeWidth="5" strokeLinecap="round" fill="none" />

            {/* Cute Rounded Yellow Head */}
            <ellipse cx="226" cy="74" rx="16" ry="13" fill="url(#aboutSkinGrad)" stroke="#D97706" strokeWidth="0.8" />

            {/* Dark Hair Tuft */}
            <circle cx="240" cy="65" r="7" fill="#0B061A" />
            <circle cx="234" cy="58" r="5" fill="#0B061A" />

            {/* Eyes & Warm Welcoming Smile */}
            <circle cx="221" cy="72" r="1.8" fill="#0B061A" />
            <circle cx="229" cy="72" r="1.8" fill="#0B061A" />
            <path d="M221 78 Q226 83 231 78" stroke="#7C2D12" strokeWidth="1.8" fill="none" strokeLinecap="round" />

            {/* Glowing Neon Earbud */}
            <circle cx="238" cy="76" r="3.2" fill="#C084FC" filter="url(#aboutSoftGlow)" />
          </g>

          {/* Raised Right Arm in Dark Navy Sleeve */}
          {/* Upper Arm */}
          <path d="M252 94 L304 126" stroke="#0B061A" strokeWidth="22" strokeLinecap="round" />
          {/* Forearm */}
          <path d="M304 126 L292 68" stroke="#0B061A" strokeWidth="18" strokeLinecap="round" />

          {/* ── Large Stylized Yellow Waving Hand ── */}
          <g style={{ transformOrigin: '292px 68px', animation: isHovered ? 'dev-waving-hand 0.8s ease-in-out infinite' : 'dev-waving-hand 2s ease-in-out infinite' }}>
            <g transform="translate(268, 8)">
              {/* Palm */}
              <path d="M12 48 C6 36, 16 26, 30 26 C44 26, 52 36, 46 48 Z" fill="url(#aboutSkinGrad)" stroke="#D97706" strokeWidth="1" />
              {/* Thumb */}
              <rect x="0" y="30" width="8" height="18" rx="4" fill="url(#aboutSkinGrad)" stroke="#D97706" strokeWidth="0.8" transform="rotate(-32 0 30)" />
              {/* 4 Distinct Long Fingers */}
              <rect x="14" y="6" width="7.5" height="24" rx="3.8" fill="url(#aboutSkinGrad)" stroke="#D97706" strokeWidth="0.8" />
              <rect x="24" y="2" width="7.5" height="28" rx="3.8" fill="url(#aboutSkinGrad)" stroke="#D97706" strokeWidth="0.8" />
              <rect x="34" y="6" width="7.5" height="24" rx="3.8" fill="url(#aboutSkinGrad)" stroke="#D97706" strokeWidth="0.8" />
              <rect x="44" y="14" width="7" height="18" rx="3.5" fill="url(#aboutSkinGrad)" stroke="#D97706" strokeWidth="0.8" />

              {/* Motion Sparkles */}
              <path d="M-6 8 C-10 16 -10 24 -6 32" stroke="#C084FC" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.8" />
              <path d="M56 4 C62 12 62 24 56 32" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.8" />
            </g>
          </g>
        </g>

        {/* ── Cute Fluttering Bumblebee / Firefly Companion ── */}
        <g transform="translate(262, 32)" style={{ animation: 'bee-hover 2.8s ease-in-out infinite' }}>
          {/* Bee Body */}
          <ellipse cx="0" cy="0" rx="7" ry="5.5" fill="#FCD34D" stroke="#0B061A" strokeWidth="1" />
          <line x1="-2" y1="-5.5" x2="-2" y2="5.5" stroke="#0B061A" strokeWidth="2.2" />
          <line x1="2.5" y1="-5.5" x2="2.5" y2="5.5" stroke="#0B061A" strokeWidth="2.2" />
          <circle cx="6" cy="0" r="2.5" fill="#0B061A" />

          {/* Rapid Fluttering Translucent Wings */}
          <g style={{ animation: 'bee-wings-flutter 0.22s ease-in-out infinite alternate' }}>
            <ellipse cx="-4" cy="-7" rx="5" ry="7" fill="#EDE9FE" opacity="0.9" stroke="#C084FC" strokeWidth="0.8" />
            <ellipse cx="3" cy="-7" rx="5" ry="7" fill="#EDE9FE" opacity="0.9" stroke="#C084FC" strokeWidth="0.8" />
          </g>
        </g>

        {/* Floating Greeting Speech Bubble */}
        <g style={{ animation: 'code-bubble-bob 3.2s ease-in-out infinite' }}>
          <rect x="220" y="8" width="86" height="24" rx="12" fill="rgba(14, 10, 26, 0.9)" stroke="#C084FC" strokeWidth="1.2" filter="url(#aboutSoftGlow)" />
          <text x="230" y="24" fill="#F8FAFC" fontSize="10.5" fontFamily="sans-serif" fontWeight="700">Hi! Welcome 👋</text>
        </g>
      </svg>

      <div style={{ fontSize: 12, fontWeight: 600, color: '#C084FC', marginTop: 4 }}>
        ✦ AI Full Stack Developer
      </div>
    </div>
  )
}

// ── About (Who I Am - Dark Aesthetic with Dynamic Mouse-Interactive Color Shifts) ──

function About() {
  const stats = [
    { value: '4+', label: 'Live Sites', color: '#A855F7' },
    { value: '6', label: 'Tech Domains', color: '#38BDF8' },
    { value: 'AIML', label: 'JKKM 24–26', color: '#EC4899' },
  ]

  const details = [
    { icon: <IconMapPin size={18} />, label: 'Location', text: 'India, Tamil Nadu', color: '#38BDF8' },
    { icon: <IconGraduationCap size={18} />, label: 'Education', text: 'JKKM — AIML Department (2024–2026)', color: '#A855F7' },
    { icon: <IconBriefcase size={18} />, label: 'Current Role', text: 'AI Full Stack Developer @ Legendary One', color: '#34D399' },
    { icon: <IconGlobe size={18} />, label: 'Languages', text: 'Tamil, English', color: '#EC4899' },
  ]

  const whatIDo = [
    { icon: <IconMonitor size={22} />, title: 'Web Development', desc: 'Building responsive, fast websites', color: '#A855F7', glow: 'rgba(168, 85, 247, 0.35)' },
    { icon: <IconPalette size={22} />, title: 'UI Design', desc: 'Crafting beautiful interfaces', color: '#EC4899', glow: 'rgba(236, 72, 153, 0.35)' },
    { icon: <IconSmartphone size={22} />, title: 'Mobile-First', desc: 'Optimized for all screens', color: '#38BDF8', glow: 'rgba(56, 189, 248, 0.35)' },
    { icon: <IconZap size={22} />, title: 'Performance', desc: 'Fast, optimized code', color: '#34D399', glow: 'rgba(52, 211, 153, 0.35)' },
  ]

  return (
    <section id="about" className="animated-dark-mesh" style={{ padding: '120px 32px', position: 'relative', overflow: 'hidden', color: '#F8FAFC' }}>
      {/* High-end Professional Animated Background */}
      <SectionAnimatedBackground glyph1="✦ Problem Solver" glyph2='{ Passion: "Coding" }' glyph3="01 Architecture" />

      <div style={{ maxWidth: 1280, margin: '0 auto', position: 'relative', zIndex: 2 }}>
        <AnimSection>
          <div style={{ textAlign: 'center', marginBottom: 72 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(168,85,247,0.12)', border: '1px solid rgba(168,85,247,0.3)', borderRadius: 50, padding: '6px 20px', marginBottom: 16, backdropFilter: 'blur(10px)', boxShadow: '0 0 20px rgba(168,85,247,0.2)' }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: '#C084FC', letterSpacing: '0.04em' }}>✦ ABOUT ME</span>
            </div>
            <h2 className="section-title" style={{ color: '#FFFFFF' }}>
              Who I <span className="gradient-text">Am</span>
            </h2>
            <p style={{ fontSize: 16, color: '#94A3B8', marginTop: 12, maxWidth: 520, margin: '12px auto 0' }}>
              A quick snapshot of who I am, what I build, and where I work.
            </p>
          </div>
        </AnimSection>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 64, alignItems: 'center' }} className="about-grid">
          {/* Profile card with interactive glow */}
          <AnimSection delay={100}>
            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', inset: -16, borderRadius: 32, background: 'linear-gradient(135deg, rgba(147,51,234,0.3), rgba(99,102,241,0.2), rgba(236,72,153,0.15))', filter: 'blur(16px)', opacity: 0.8 }} />
              
              <div
                style={{
                  borderRadius: 28,
                  padding: 36,
                  position: 'relative',
                  background: 'rgba(14, 10, 26, 0.82)',
                  backdropFilter: 'blur(20px)',
                  WebkitBackdropFilter: 'blur(20px)',
                  border: '1.5px solid rgba(168, 85, 247, 0.28)',
                  boxShadow: '0 24px 60px rgba(0, 0, 0, 0.7), 0 0 35px rgba(147, 51, 234, 0.18)',
                }}
              >
                {/* Waving Developer Illustration */}
                <WavingDeveloperIllustration />

                <h3 style={{ fontSize: 24, fontWeight: 700, color: '#FFFFFF', marginBottom: 4 }}>Jayaraman M</h3>
                <p style={{ fontSize: 14, color: '#C084FC', fontWeight: 600, marginBottom: 20 }}>AI Full Stack Developer @ Legendary One</p>
                <div style={{ height: 1, background: 'linear-gradient(90deg, rgba(168,85,247,0.35), transparent)', marginBottom: 20 }} />

                {/* Interactive Detail items with Dynamic Color Changing while mouse is over */}
                {details.map(({ icon, label, text, color }) => (
                  <div
                    key={label}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 14,
                      padding: '12px 16px',
                      borderRadius: 14,
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid rgba(255, 255, 255, 0.06)',
                      marginBottom: 10,
                      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                      cursor: 'pointer',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = `linear-gradient(135deg, ${color}28, rgba(147, 51, 234, 0.22))`
                      e.currentTarget.style.borderColor = color
                      e.currentTarget.style.boxShadow = `0 4px 20px ${color}40, 0 0 12px ${color}30`
                      e.currentTarget.style.transform = 'translateX(6px)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)'
                      e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.06)'
                      e.currentTarget.style.boxShadow = 'none'
                      e.currentTarget.style.transform = 'translateX(0)'
                    }}
                  >
                    <span style={{ color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{icon}</span>
                    <div style={{ overflow: 'hidden' }}>
                      <div style={{ fontSize: 11, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600 }}>{label}</div>
                      <div style={{ fontSize: 13.5, color: '#F1F5F9', fontWeight: 600, marginTop: 1 }}>{text}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Stats row with interactive mouse hover effect */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginTop: 16 }}>
                {stats.map(({ value, label, color }) => (
                  <div
                    key={label}
                    style={{
                      borderRadius: 18,
                      padding: '18px 12px',
                      textAlign: 'center',
                      background: 'rgba(14, 10, 26, 0.78)',
                      backdropFilter: 'blur(16px)',
                      border: '1.5px solid rgba(147, 51, 234, 0.22)',
                      boxShadow: '0 6px 20px rgba(0, 0, 0, 0.4)',
                      transition: 'all 0.3s ease',
                      cursor: 'pointer',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = `linear-gradient(135deg, rgba(24, 16, 44, 0.95), ${color}24)`
                      e.currentTarget.style.borderColor = color
                      e.currentTarget.style.boxShadow = `0 10px 28px rgba(0, 0, 0, 0.6), 0 0 22px ${color}55`
                      e.currentTarget.style.transform = 'translateY(-4px)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(14, 10, 26, 0.78)'
                      e.currentTarget.style.borderColor = 'rgba(147, 51, 234, 0.22)'
                      e.currentTarget.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.4)'
                      e.currentTarget.style.transform = 'translateY(0)'
                    }}
                  >
                    <div className="gradient-text" style={{ fontSize: 24, fontWeight: 800 }}>{value}</div>
                    <div style={{ fontSize: 11, color: '#94A3B8', fontWeight: 500, marginTop: 4 }}>{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </AnimSection>

          {/* Text side & What I Do */}
          <AnimSection delay={200}>
            <div>
              <h3 style={{ fontSize: 'clamp(1.5rem, 3.2vw, 2.2rem)', fontWeight: 800, color: '#FFFFFF', marginBottom: 20, lineHeight: 1.3 }}>
                Passionate about creating <span className="gradient-text">beautiful digital experiences</span>
              </h3>
              <p style={{ fontSize: 16, color: '#94A3B8', lineHeight: 1.85, marginBottom: 24 }}>
                I am an AI Full Stack Developer who enjoys building fast, scalable, and user-focused digital products — from modern front-end interfaces to robust back-end APIs and cloud deployments.
              </p>
              <p style={{ fontSize: 16, color: '#94A3B8', lineHeight: 1.85, marginBottom: 36 }}>
                Currently working at{' '}
                <a
                  href="https://www.legendaryone.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#C084FC', fontWeight: 600, textDecoration: 'none', borderBottom: '1px solid rgba(192,132,252,0.45)' }}
                >
                  Legendary One
                </a>{' '}
                since November 2025, I contribute to live client websites, business discovery platforms, and scalable full-stack solutions across Tamil Nadu and beyond.
              </p>

              {/* What I do - Interactive Dynamic Color Changing Cards */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                {whatIDo.map(({ icon, title, desc, color, glow }) => (
                  <div
                    key={title}
                    style={{
                      display: 'flex',
                      gap: 14,
                      alignItems: 'flex-start',
                      padding: 20,
                      borderRadius: 18,
                      background: 'rgba(14, 10, 26, 0.75)',
                      backdropFilter: 'blur(16px)',
                      border: '1.5px solid rgba(147, 51, 234, 0.2)',
                      boxShadow: '0 6px 20px rgba(0, 0, 0, 0.4)',
                      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                      cursor: 'pointer',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = `linear-gradient(135deg, rgba(22, 14, 42, 0.95), ${color}26)`
                      e.currentTarget.style.borderColor = color
                      e.currentTarget.style.boxShadow = `0 14px 36px rgba(0, 0, 0, 0.6), 0 0 28px ${glow}`
                      e.currentTarget.style.transform = 'translateY(-4px) scale(1.02)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(14, 10, 26, 0.75)'
                      e.currentTarget.style.borderColor = 'rgba(147, 51, 234, 0.2)'
                      e.currentTarget.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.4)'
                      e.currentTarget.style.transform = 'translateY(0) scale(1)'
                    }}
                  >
                    <div style={{ width: 42, height: 42, borderRadius: 12, background: `${color}16`, border: `1px solid ${color}35`, color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{icon}</div>
                    <div>
                      <div style={{ fontSize: 15, fontWeight: 700, color: '#F8FAFC' }}>{title}</div>
                      <div style={{ fontSize: 12.5, color: '#94A3B8', marginTop: 4, lineHeight: 1.5 }}>{desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </AnimSection>
        </div>
      </div>
    </section>
  )
}

// ── Skills ────────────────────────────────────────────────────────────────────

function Skills() {
  return (
    <section id="skills" className="animated-dark-mesh" style={{ padding: '120px 32px', position: 'relative', overflow: 'hidden', color: '#F8FAFC' }}>
      {/* High-end Professional Animated Background */}
      <SectionAnimatedBackground glyph1="⚡ Full Stack" glyph2='{ AI: "Production Ready" }' glyph3="☁️ Cloud & DevOps" />

      <div style={{ maxWidth: 1280, margin: '0 auto', position: 'relative', zIndex: 2 }}>
        <AnimSection>
          <div style={{ textAlign: 'center', marginBottom: 72 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(168,85,247,0.12)', border: '1px solid rgba(168,85,247,0.3)', borderRadius: 50, padding: '6px 20px', marginBottom: 16, backdropFilter: 'blur(10px)', boxShadow: '0 0 20px rgba(168,85,247,0.2)' }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: '#C084FC', letterSpacing: '0.04em' }}>✦ TECH STACK</span>
            </div>
            <h2 className="section-title" style={{ color: '#FFFFFF' }}>Skills & <span className="gradient-text">Technologies</span></h2>
            <p style={{ fontSize: 16, color: '#94A3B8', marginTop: 14, maxWidth: 560, margin: '14px auto 0' }}>
              End-to-end engineering stack spanning frontend, backend, mobile, databases, cloud DevOps, and design tools.
            </p>
          </div>
        </AnimSection>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 22 }}>
          {skillCategories.map(({ title, icon, color, items }, i) => (
            <AnimSection key={title} delay={i * 70}>
              <div
                style={{
                  borderRadius: 22,
                  padding: '28px 26px',
                  height: '100%',
                  background: 'rgba(14, 10, 26, 0.82)',
                  backdropFilter: 'blur(18px)',
                  border: '1.5px solid rgba(147, 51, 234, 0.22)',
                  boxShadow: '0 8px 28px rgba(0, 0, 0, 0.45)',
                  transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = `linear-gradient(135deg, rgba(20, 14, 38, 0.96), ${color}1F)`
                  e.currentTarget.style.borderColor = color
                  e.currentTarget.style.boxShadow = `0 16px 40px rgba(0, 0, 0, 0.65), 0 0 28px ${color}40`
                  e.currentTarget.style.transform = 'translateY(-5px)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(14, 10, 26, 0.82)'
                  e.currentTarget.style.borderColor = 'rgba(147, 51, 234, 0.22)'
                  e.currentTarget.style.boxShadow = '0 8px 28px rgba(0, 0, 0, 0.45)'
                  e.currentTarget.style.transform = 'translateY(0)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 20 }}>
                  <div style={{ width: 46, height: 46, borderRadius: 14, background: `${color}1A`, border: `1px solid ${color}45`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0, boxShadow: `0 0 16px ${color}28` }}>
                    {icon}
                  </div>
                  <div>
                    <h3 style={{ fontSize: 18, fontWeight: 700, color: '#FFFFFF', lineHeight: 1.2 }}>{title}</h3>
                    <span style={{ fontSize: 11.5, color: '#94A3B8', fontWeight: 500 }}>{items.length} technologies</span>
                  </div>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {items.map((tech) => (
                    <span
                      key={tech}
                      style={{
                        fontSize: 12.5,
                        fontWeight: 600,
                        padding: '6px 13px',
                        borderRadius: 10,
                        background: 'rgba(255, 255, 255, 0.04)',
                        color: '#E2E8F0',
                        border: `1px solid ${color}30`,
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </AnimSection>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Projects ──────────────────────────────────────────────────────────────────

function Projects() {
  return (
    <section id="projects" className="animated-dark-mesh" style={{ padding: '120px 32px', position: 'relative', overflow: 'hidden', color: '#F8FAFC' }}>
      {/* High-end Professional Animated Background */}
      <SectionAnimatedBackground glyph1="🚀 Live Projects" glyph2='{ Quality: "Production" }' glyph3="✦ Interactive" />

      <div style={{ maxWidth: 1280, margin: '0 auto', position: 'relative', zIndex: 2 }}>
        <AnimSection>
          <div style={{ textAlign: 'center', marginBottom: 72 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(168,85,247,0.12)', border: '1px solid rgba(168,85,247,0.3)', borderRadius: 50, padding: '6px 20px', marginBottom: 16, backdropFilter: 'blur(10px)', boxShadow: '0 0 20px rgba(168,85,247,0.2)' }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: '#C084FC', letterSpacing: '0.04em' }}>✦ PORTFOLIO</span>
            </div>
            <h2 className="section-title" style={{ color: '#FFFFFF' }}>Featured <span className="gradient-text">Projects</span></h2>
            <p style={{ fontSize: 16, color: '#94A3B8', marginTop: 14, maxWidth: 520, margin: '14px auto 0' }}>A selection of projects that demonstrate my skills and passion for front-end development.</p>
          </div>
        </AnimSection>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 28 }} className="projects-grid">
          {projects.map(({ title, desc, tags, image, liveUrl, domain, color }, i) => (
            <AnimSection key={title} delay={i * 100}>
              <div
                className="project-card"
                style={{
                  borderRadius: 24,
                  overflow: 'hidden',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  background: 'rgba(14, 10, 26, 0.82)',
                  backdropFilter: 'blur(20px)',
                  border: '1.5px solid rgba(147, 51, 234, 0.22)',
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.5)',
                  transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = `linear-gradient(135deg, rgba(20, 14, 38, 0.95), ${color}22)`
                  e.currentTarget.style.borderColor = color
                  e.currentTarget.style.boxShadow = `0 20px 48px rgba(0, 0, 0, 0.7), 0 0 35px ${color}45`
                  e.currentTarget.style.transform = 'translateY(-8px)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(14, 10, 26, 0.82)'
                  e.currentTarget.style.borderColor = 'rgba(147, 51, 234, 0.22)'
                  e.currentTarget.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.5)'
                  e.currentTarget.style.transform = 'translateY(0)'
                }}
              >
                {/* Image */}
                <div style={{ position: 'relative', height: 220, overflow: 'hidden', background: '#0F172A' }}>
                  <img src={image} alt={title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                    onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.08)' }}
                    onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)' }}
                  />
                  <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(to top, rgba(14, 10, 26, 0.92) 0%, ${color}35 55%, transparent 100%)` }} />
                  <div style={{ position: 'absolute', top: 14, left: 14, background: 'rgba(14, 10, 26, 0.85)', backdropFilter: 'blur(10px)', border: `1px solid ${color}50`, borderRadius: 50, padding: '5px 12px', fontSize: 11, fontWeight: 600, color: '#E2E8F0', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 8px #22c55e' }} />
                    {domain}
                  </div>
                  <div style={{ position: 'absolute', top: 14, right: 14, background: 'rgba(14, 10, 26, 0.85)', backdropFilter: 'blur(10px)', border: `1px solid ${color}50`, borderRadius: 50, padding: '5px 12px', fontSize: 11, fontWeight: 700, color, boxShadow: `0 0 14px ${color}40` }}>
                    <IconCode />
                  </div>
                </div>

                {/* Content */}
                <div style={{ padding: 28, display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14 }}>
                    {tags.map((tag) => (
                      <span key={tag} style={{ fontSize: 11, fontWeight: 600, padding: '4px 12px', borderRadius: 50, background: `${color}18`, color, border: `1px solid ${color}35` }}>{tag}</span>
                    ))}
                  </div>
                  <h3 style={{ fontSize: 20, fontWeight: 700, color: '#FFFFFF', marginBottom: 10 }}>{title}</h3>
                  <p style={{ fontSize: 14, color: '#94A3B8', lineHeight: 1.7, marginBottom: 22, flex: 1 }}>{desc}</p>

                  <div style={{ display: 'flex', gap: 10 }}>
                    <a
                      href={liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary"
                      style={{ padding: '11px 22px', fontSize: 13.5, width: '100%', justifyContent: 'center', background: 'linear-gradient(135deg, #7C3AED, #9333EA)', boxShadow: '0 6px 20px rgba(124, 58, 237, 0.4)' }}
                    >
                      View Project <IconExternalLink />
                    </a>
                  </div>
                </div>
              </div>
            </AnimSection>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Developer Workstation & Sleeping Cat Vector Illustration ─────────────────

function DeveloperWorkstationIllustration() {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: 580,
        margin: '0 auto',
        borderRadius: 28,
        padding: '24px 20px',
        background: 'rgba(12, 8, 24, 0.85)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: `1.5px solid ${isHovered ? 'rgba(192, 132, 252, 0.6)' : 'rgba(147, 51, 234, 0.25)'}`,
        boxShadow: isHovered
          ? '0 24px 60px rgba(0, 0, 0, 0.8), 0 0 40px rgba(168, 85, 247, 0.35)'
          : '0 12px 36px rgba(0, 0, 0, 0.5), 0 0 20px rgba(147, 51, 234, 0.15)',
        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        transform: isHovered ? 'translateY(-6px)' : 'translateY(0)',
        overflow: 'hidden',
      }}
    >
      {/* Ambient background glow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at 45% 45%, rgba(147, 51, 234, 0.25) 0%, rgba(56, 189, 248, 0.08) 50%, transparent 75%)',
          pointerEvents: 'none',
          opacity: isHovered ? 1 : 0.7,
          transition: 'opacity 0.4s ease',
        }}
      />

      {/* Floating Status Badges */}
      <div
        className="animate-float-slow"
        style={{
          position: 'absolute',
          top: 20,
          left: 20,
          zIndex: 10,
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          background: 'rgba(10, 7, 20, 0.88)',
          border: '1px solid rgba(168, 85, 247, 0.4)',
          borderRadius: 50,
          padding: '5px 12px',
          boxShadow: '0 4px 14px rgba(0, 0, 0, 0.6), 0 0 10px rgba(168, 85, 247, 0.3)',
        }}
      >
        <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#22c55e', animation: 'pulse-ring 2s infinite' }} />
        <span style={{ fontSize: 11, fontWeight: 700, color: '#F8FAFC', letterSpacing: '0.02em' }}>Focused Coding</span>
      </div>

      <div
        className="animate-float-alt"
        style={{
          position: 'absolute',
          top: 20,
          right: 20,
          zIndex: 10,
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          background: 'rgba(10, 7, 20, 0.88)',
          border: '1px solid rgba(236, 72, 153, 0.4)',
          borderRadius: 50,
          padding: '5px 12px',
          boxShadow: '0 4px 14px rgba(0, 0, 0, 0.6), 0 0 10px rgba(236, 72, 153, 0.3)',
        }}
      >
        <span style={{ fontSize: 13 }}>🐾</span>
        <span style={{ fontSize: 11, fontWeight: 700, color: '#F472B6' }}>Coding Companion</span>
      </div>

      {/* Main Flat-Vector Side-Profile Art SVG */}
      <svg
        viewBox="0 0 540 440"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', height: 'auto', display: 'block', position: 'relative', zIndex: 2 }}
      >
        <defs>
          <linearGradient id="vestGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#6D28D9" />
          </linearGradient>

          <linearGradient id="shirtGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0B061A" />
            <stop offset="100%" stopColor="#170C30" />
          </linearGradient>

          <linearGradient id="skinGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FCD34D" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>

          <linearGradient id="pantsGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E9D5FF" />
            <stop offset="100%" stopColor="#DDD6FE" />
          </linearGradient>

          <linearGradient id="bootGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7C3AED" />
            <stop offset="100%" stopColor="#4C1D95" />
          </linearGradient>

          <linearGradient id="catBodyGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#24123E" />
            <stop offset="100%" stopColor="#100720" />
          </linearGradient>

          <linearGradient id="screenBeam" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#A855F7" stopOpacity="0" />
          </linearGradient>

          <filter id="softGlow2" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>

          <filter id="subtleGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Ambient Room Glow */}
        <ellipse cx="260" cy="220" rx="180" ry="110" fill="#7C3AED" opacity="0.12" filter="url(#softGlow2)" />

        {/* ── Floor Baseline Line ── */}
        <line x1="20" y1="390" x2="520" y2="390" stroke="#4C1D95" strokeWidth="2.5" strokeOpacity="0.7" />
        <line x1="100" y1="390" x2="440" y2="390" stroke="#A855F7" strokeWidth="2" strokeOpacity="0.8" filter="url(#subtleGlow)" />

        {/* ── Minimalist Desk & Laptop ── */}

        {/* Desk Legs */}
        <line x1="120" y1="210" x2="120" y2="390" stroke="#2E1065" strokeWidth="3" strokeLinecap="round" />
        <line x1="290" y1="210" x2="290" y2="390" stroke="#2E1065" strokeWidth="3" strokeLinecap="round" />

        {/* Desk Top Surface */}
        <rect x="108" y="206" width="192" height="8" rx="3" fill="#1B0C36" stroke="#7C3AED" strokeWidth="1.5" strokeOpacity="0.8" filter="url(#subtleGlow)" />

        {/* Screen Ambient Light Ray to Developer */}
        <polygon points="144,204 112,112 250,150 250,204" fill="url(#screenBeam)" style={{ animation: 'screen-ambient-pulse 3s ease-in-out infinite' }} />

        {/* Laptop on Desk */}
        {/* Laptop Base */}
        <rect x="135" y="202" width="105" height="4" rx="1.5" fill="#3B1E6D" stroke="#A855F7" strokeWidth="1" />
        {/* Laptop Screen (tilted open at 68 degrees) */}
        <polygon points="144,203 112,110 116,108 148,203" fill="#0C071C" stroke="#38BDF8" strokeWidth="1.8" filter="url(#subtleGlow)" />
        {/* Glowing Screen Inner */}
        <polygon points="143,198 115,113 117,112 145,198" fill="#38BDF8" opacity="0.8" />

        {/* Floating Code Speech Bubble `</>` */}
        <g style={{ animation: 'code-bubble-bob 3.2s ease-in-out infinite' }}>
          {/* Bubble Background */}
          <rect x="156" y="85" width="42" height="26" rx="8" fill="#F8FAFC" stroke="#C084FC" strokeWidth="1.5" filter="url(#subtleGlow)" />
          {/* Tail */}
          <polygon points="166,111 174,111 168,118" fill="#F8FAFC" />
          {/* Code Text `</>` */}
          <text x="164" y="102" fill="#6D28D9" fontSize="13" fontFamily="monospace" fontWeight="800">&lt;/&gt;</text>
        </g>

        {/* Secondary Floating Code Particle */}
        <g style={{ animation: 'code-bubble-bob 3.8s ease-in-out infinite 0.8s' }}>
          <rect x="210" y="60" width="62" height="20" rx="10" fill="rgba(14, 10, 26, 0.88)" stroke="#38BDF8" strokeWidth="1" />
          <text x="218" y="74" fill="#38BDF8" fontSize="9.5" fontFamily="monospace" fontWeight="bold">&#123; React ✦ &#125;</text>
        </g>

        {/* ── Modern Minimalist Chair (Side View) ── */}

        {/* Chair Legs (Geometric Crossed Eiffel Design) */}
        <line x1="390" y1="285" x2="340" y2="390" stroke="#1E1038" strokeWidth="3" strokeLinecap="round" />
        <line x1="435" y1="285" x2="475" y2="390" stroke="#1E1038" strokeWidth="3" strokeLinecap="round" />
        <line x1="365" y1="340" x2="455" y2="340" stroke="#2D1754" strokeWidth="2" strokeLinecap="round" />

        {/* Crisp Curved White/Platinum Chair Shell */}
        <path
          d="M472 145 C485 210 478 280 442 288 L338 288 C334 288 332 284 336 280 L345 274 L436 274 C454 265 458 208 446 150 Z"
          fill="#FFFFFF"
          stroke="#E2E8F0"
          strokeWidth="1.5"
          filter="url(#subtleGlow)"
        />

        {/* ── The Developer (Side Profile Facing Left) ── */}

        <g style={{ animation: 'dev-breathe-subtle 4s ease-in-out infinite' }}>
          {/* Back Leg (Depth Perspective) */}
          <path d="M375 280 L395 340 L350 380" stroke="#1E103C" strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <rect x="330" y="365" width="45" height="25" rx="8" fill="#4C1D95" />

          {/* Front Legs in Lavender Pants */}
          {/* Thigh (Horizontal) */}
          <rect x="310" y="228" width="130" height="42" rx="14" fill="url(#pantsGrad)" stroke="#A78BFA" strokeWidth="1" />
          {/* Knee & Shin (Vertical Downward) */}
          <rect x="292" y="235" width="46" height="135" rx="16" fill="url(#pantsGrad)" stroke="#A78BFA" strokeWidth="1" />

          {/* Chunky Futuristic Purple Boot */}
          <g transform="translate(262, 355)">
            <path d="M0 25 C0 15, 10 15, 25 15 L78 15 C86 15, 90 20, 90 28 L90 35 L0 35 Z" fill="url(#bootGrad)" stroke="#A855F7" strokeWidth="1.5" filter="url(#subtleGlow)" />
            {/* Boot Sole Detail */}
            <rect x="0" y="30" width="90" height="5" rx="2" fill="#2E1065" />
            <line x1="48" y1="15" x2="48" y2="35" stroke="#2E1065" strokeWidth="2" />
          </g>

          {/* Torso in Dark Tech Longsleeve & Vibrant Violet Vest */}
          {/* Dark Navy Inner Tech Undershirt */}
          <path d="M380 135 C380 135, 435 145, 435 240 L390 240 Z" fill="url(#shirtGrad)" />

          {/* Vibrant Purple Vest / Hoodie */}
          <path
            d="M385 148 C385 148, 430 156, 430 238 L368 238 C368 215, 368 180, 385 148 Z"
            fill="url(#vestGrad)"
            stroke="#A855F7"
            strokeWidth="1.5"
            filter="url(#subtleGlow)"
          />

          {/* Stylized Modern Head (Side Profile) */}
          {/* Head Profile Shape */}
          <g transform="translate(372, 85)">
            {/* Neck */}
            <rect x="18" y="44" width="18" height="24" rx="6" fill="url(#skinGrad)" />
            {/* Head Silhouette facing left */}
            <path
              d="M38 18 C38 4, 18 4, 6 18 C-4 30, 4 48, 20 48 C32 48, 38 38, 38 18 Z"
              fill="url(#skinGrad)"
              stroke="#D97706"
              strokeWidth="1"
            />
            {/* Cute Stylized Smile & Eye */}
            <circle cx="12" cy="24" r="2.2" fill="#1E0B36" />
            <path d="M8 32 Q12 36 16 32" stroke="#1E0B36" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            {/* Modern Stylish Hair Puff */}
            <circle cx="36" cy="14" r="7" fill="#0B061A" />
            <circle cx="38" cy="24" r="6" fill="#0B061A" />
            <circle cx="34" cy="32" r="5" fill="#0B061A" />
            <path d="M28 8 Q36 2 40 12" stroke="#0B061A" strokeWidth="4" strokeLinecap="round" />
            {/* Glowing Violet Wireless Earbud */}
            <circle cx="26" cy="28" r="3.5" fill="#C084FC" filter="url(#subtleGlow)" />
          </g>

          {/* Long Stylized Arms & Typing Hands */}
          {/* Upper Arm (Angled Forward-Down) */}
          <path d="M405 160 L335 198" stroke="#0B061A" strokeWidth="26" strokeLinecap="round" />

          {/* Forearm (Reaching to Keyboard) */}
          <path d="M335 198 L245 204" stroke="#0B061A" strokeWidth="22" strokeLinecap="round" />

          {/* Stylized Yellow Hands with Animated Typing Fingers */}
          <g style={{ transformOrigin: '240px 200px', animation: 'dev-typing-hands 0.75s ease-in-out infinite alternate' }}>
            {/* Hand Palm */}
            <path d="M250 196 L226 198 L208 204 L220 212 L250 208 Z" fill="url(#skinGrad)" stroke="#D97706" strokeWidth="1" />
            {/* Stylized Typing Fingers */}
            <path d="M208 204 L196 204" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" style={{ animation: 'dev-fingers-subtle 0.35s ease-in-out infinite alternate' }} />
            <path d="M212 208 L202 210" stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round" style={{ animation: 'dev-fingers-subtle 0.45s ease-in-out infinite alternate 0.15s' }} />
            <path d="M218 212 L210 215" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
            {/* Little neon typing sparks */}
            <circle cx="192" cy="202" r="1.5" fill="#38BDF8" opacity="0.8" />
            <circle cx="198" cy="208" r="1.5" fill="#F472B6" opacity="0.8" />
          </g>
        </g>

        {/* ── The Curled-up Sleeping Cat (Under the Desk) ── */}

        {/* Soft Glowing Cushion / Floor Rug */}
        <rect x="135" y="380" width="40" height="12" rx="6" fill="#7C3AED" filter="url(#subtleGlow)" />

        <g transform="translate(40, 310)">
          {/* Cat Group with Peaceful Breathing Rhythm */}
          <g style={{ transformOrigin: '50px 70px', animation: 'cat-peaceful-sleep 3.2s ease-in-out infinite' }}>
            {/* Curled-up Dark Violet Cat Body */}
            <path
              d="M20 78 C15 48, 65 38, 105 48 C125 54, 130 78, 115 80 C80 82, 35 82, 20 78 Z"
              fill="url(#catBodyGrad)"
              stroke="#7C3AED"
              strokeWidth="1.2"
              strokeOpacity="0.8"
              filter="url(#subtleGlow)"
            />

            {/* Back Spine Curve Highlight */}
            <path d="M35 55 C65 44, 95 48, 110 65" stroke="#A855F7" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.6" fill="none" />

            {/* Cat Head Tucked in Sleeping Pose */}
            <ellipse cx="32" cy="68" rx="16" ry="12" fill="#170A2E" stroke="#7C3AED" strokeWidth="1" />

            {/* Cute Pointed Cat Ears (with Twitch Keyframe) */}
            <g style={{ transformOrigin: '32px 65px', animation: 'cat-ear-twitch 5s ease-in-out infinite' }}>
              <polygon points="22,60 18,46 30,56" fill="#170A2E" stroke="#7C3AED" strokeWidth="1" />
              <polygon points="22,58 20,50 28,56" fill="#FDA4AF" />

              <polygon points="34,56 42,46 42,60" fill="#170A2E" stroke="#7C3AED" strokeWidth="1" />
              <polygon points="36,56 40,50 40,58" fill="#FDA4AF" />
            </g>

            {/* Peaceful Sleeping Eyes `v v` */}
            <path d="M22 69 L25 71 L28 69" stroke="#C084FC" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <circle cx="31" cy="71" r="1.2" fill="#FDA4AF" />

            {/* Whiskers */}
            <line x1="16" y1="70" x2="8" y2="69" stroke="#E2E8F0" strokeWidth="1" strokeOpacity="0.8" />
            <line x1="16" y1="73" x2="9" y2="76" stroke="#E2E8F0" strokeWidth="1" strokeOpacity="0.8" />

            {/* Tucked Paws */}
            <ellipse cx="38" cy="78" rx="8" ry="4" fill="#2E1654" stroke="#A855F7" strokeWidth="1" />
          </g>

          {/* Animated Curling Tail */}
          <path
            d="M115 78 C128 76, 134 68, 130 60 C128 56, 122 58, 124 62 C126 66, 122 72, 112 76 Z"
            fill="#24123E"
            stroke="#A855F7"
            strokeWidth="1"
            style={{ transformOrigin: '115px 78px', animation: 'cat-tail-wag 3s ease-in-out infinite' }}
          />

          {/* Floating `zZ` / Purr Note */}
          <g style={{ animation: 'code-bubble-bob 3.5s ease-in-out infinite 0.5s' }}>
            <text x="45" y="44" fill="#C084FC" fontSize="11" fontFamily="monospace" fontWeight="bold">z</text>
            <text x="54" y="34" fill="#E879F9" fontSize="13" fontFamily="monospace" fontWeight="bold">Z</text>
          </g>
        </g>
      </svg>

      {/* Bottom caption / Tagline */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12, padding: '0 8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ fontSize: 13, color: '#A855F7' }}>✦</span>
          <span style={{ fontSize: 12, fontWeight: 600, color: '#C084FC' }}>Clean Code & Pixel-Perfect Systems</span>
        </div>
        <span style={{ fontSize: 11, color: '#94A3B8', fontFamily: 'monospace' }}>React • Vite • Tailwind</span>
      </div>
    </div>
  )
}

// ── Experience ────────────────────────────────────────────────────────────────

function Experience() {
  const highlights = [
    { icon: <IconBriefcase size={20} />, title: 'Production Work', desc: 'Real client & agency projects', color: '#A855F7' },
    { icon: <IconGlobe size={20} />, title: 'Web & SaaS Apps', desc: 'Scalable digital solutions', color: '#38BDF8' },
    { icon: <IconLayers size={20} />, title: 'Modern UI/UX', desc: 'Responsive & pixel-perfect', color: '#EC4899' },
    { icon: <IconUsers size={20} />, title: 'Team Delivery', desc: 'Collaboration & Git workflow', color: '#34D399' },
  ]

  const responsibilities = [
    'Developing responsive, full-stack web applications and AI-powered digital products tailored for startups and growing businesses.',
    'Collaborating with design and engineering teams to ship production-ready websites, platforms, APIs, and SaaS features.',
    'Maintaining clean architecture across frontend, backend, databases, Git workflows, and cloud deployments.',
  ]

  return (
    <section id="experience" className="animated-dark-mesh" style={{ padding: '120px 32px', position: 'relative', overflow: 'hidden', color: '#F8FAFC' }}>
      {/* High-end Professional Animated Background */}
      <SectionAnimatedBackground glyph1="💼 Legendary One" glyph2='{ Role: "AI Full Stack" }' glyph3="⚡ Production" />

      <div style={{ maxWidth: 1280, margin: '0 auto', position: 'relative', zIndex: 2 }}>
        <AnimSection>
          <div style={{ textAlign: 'center', marginBottom: 72 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(168,85,247,0.12)', border: '1px solid rgba(168,85,247,0.3)', borderRadius: 50, padding: '6px 20px', marginBottom: 16, backdropFilter: 'blur(10px)', boxShadow: '0 0 20px rgba(168,85,247,0.2)' }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: '#C084FC', letterSpacing: '0.04em' }}>✦ MY JOURNEY</span>
            </div>
            <h2 className="section-title" style={{ color: '#FFFFFF' }}>Work <span className="gradient-text">Experience</span></h2>
            <p style={{ fontSize: 16, color: '#94A3B8', marginTop: 12, maxWidth: 560, margin: '12px auto 0' }}>
              Shipping production-ready web platforms and AI-powered solutions as an AI Full Stack Developer at Legendary One.
            </p>
          </div>
        </AnimSection>

        {/* 2-Column Split Grid: Left = Developer Workstation + Grooming Cat, Right = Experience Timeline & Highlights */}
        <div className="experience-grid">
          {/* Left Side: Developer System Workstation + Cat Grooming Animation */}
          <AnimSection delay={100}>
            <DeveloperWorkstationIllustration />
          </AnimSection>

          {/* Right Side: Experience Timeline Details & Highlights */}
          <AnimSection delay={200}>
            <div>
              {/* Timeline item */}
              <div style={{ display: 'flex', gap: 20 }}>
                {/* Timeline line */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
                  <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'linear-gradient(135deg, #7C3AED, #9333EA)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFFFFF', boxShadow: '0 8px 24px rgba(168,85,247,0.4)', flexShrink: 0 }}>
                    <IconBriefcase size={19} />
                  </div>
                  <div style={{ flex: 1, width: 2, background: 'linear-gradient(to bottom, #A855F7, rgba(168,85,247,0.1))', marginTop: 8, minHeight: 60 }} />
                </div>

                {/* Card with interactive mouse hover */}
                <div
                  style={{
                    borderRadius: 22,
                    padding: '28px 30px',
                    flex: 1,
                    background: 'rgba(14, 10, 26, 0.85)',
                    backdropFilter: 'blur(20px)',
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.5)',
                    marginBottom: 20,
                    border: '1.5px solid rgba(168, 85, 247, 0.32)',
                    transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'linear-gradient(135deg, rgba(22, 14, 42, 0.96), rgba(168, 85, 247, 0.18))'
                    e.currentTarget.style.borderColor = '#C084FC'
                    e.currentTarget.style.boxShadow = '0 16px 48px rgba(0, 0, 0, 0.7), 0 0 35px rgba(168, 85, 247, 0.38)'
                    e.currentTarget.style.transform = 'translateY(-4px)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(14, 10, 26, 0.85)'
                    e.currentTarget.style.borderColor = 'rgba(168, 85, 247, 0.32)'
                    e.currentTarget.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.5)'
                    e.currentTarget.style.transform = 'translateY(0)'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
                    <div>
                      <h3 style={{ fontSize: 19, fontWeight: 700, color: '#FFFFFF', lineHeight: 1.3 }}>AI Full Stack Developer</h3>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginTop: 4 }}>
                        <a
                          href="https://www.legendaryone.in/"
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            fontSize: 14.5,
                            color: '#C084FC',
                            fontWeight: 600,
                            textDecoration: 'none',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 5,
                            transition: 'color 0.2s ease',
                          }}
                          onMouseEnter={(e) => { e.currentTarget.style.color = '#E9D5FF' }}
                          onMouseLeave={(e) => { e.currentTarget.style.color = '#C084FC' }}
                        >
                          Legendary One <IconExternalLink />
                        </a>
                        <span style={{ color: 'rgba(148,163,184,0.5)', fontSize: 12 }}>•</span>
                        <span style={{ fontSize: 12.5, color: '#94A3B8', fontWeight: 500 }}>Joined 25 Nov 2025</span>
                      </div>
                    </div>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '5px 14px', borderRadius: 50, background: 'rgba(34,197,94,0.12)', fontSize: 12, fontWeight: 600, color: '#4ADE80', border: '1px solid rgba(34,197,94,0.35)', whiteSpace: 'nowrap' }}>
                      <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 8px #22c55e' }} />
                      Nov 2025 — Present
                    </div>
                  </div>

                  <p style={{ fontSize: 14, color: '#CBD5E1', lineHeight: 1.75, marginBottom: 14 }}>
                    Working as an AI Full Stack Developer at <strong style={{ color: '#FFFFFF', fontWeight: 600 }}>Legendary One</strong> — a web, mobile, and digital solutions agency building modern websites, e-commerce platforms, custom software, and SaaS products for businesses and startups.
                  </p>

                  <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 18px', display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {responsibilities.map((item) => (
                      <li key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 13.5, color: '#94A3B8', lineHeight: 1.65 }}>
                        <span style={{ color: '#A855F7', marginTop: 2, flexShrink: 0, fontWeight: 700 }}>▸</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 18 }}>
                    {['React', 'Next.js', 'TypeScript', 'Node.js', 'Python', 'MongoDB', 'PostgreSQL', 'Tailwind CSS', 'Docker', 'AWS'].map((s) => (
                      <span key={s} style={{ fontSize: 11.5, fontWeight: 600, padding: '3px 11px', borderRadius: 50, background: 'rgba(168,85,247,0.14)', color: '#E2E8F0', border: '1px solid rgba(168,85,247,0.3)' }}>{s}</span>
                    ))}
                  </div>

                  <a
                    href="https://www.legendaryone.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 7,
                      fontSize: 12.5,
                      fontWeight: 600,
                      color: '#C084FC',
                      textDecoration: 'none',
                      padding: '7px 14px',
                      borderRadius: 10,
                      background: 'rgba(168,85,247,0.1)',
                      border: '1px solid rgba(168,85,247,0.3)',
                      transition: 'all 0.25s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(168,85,247,0.24)'
                      e.currentTarget.style.borderColor = '#C084FC'
                      e.currentTarget.style.color = '#FFFFFF'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(168,85,247,0.1)'
                      e.currentTarget.style.borderColor = 'rgba(168,85,247,0.3)'
                      e.currentTarget.style.color = '#C084FC'
                    }}
                  >
                    Visit legendaryone.in <IconExternalLink />
                  </a>
                </div>
              </div>

              {/* Balanced 2x2 Highlights Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12, marginTop: 8, paddingLeft: 64 }}>
                {highlights.map(({ icon, title, desc, color }) => (
                  <div
                    key={title}
                    style={{
                      padding: '15px 16px',
                      borderRadius: 16,
                      background: 'rgba(14, 10, 26, 0.78)',
                      backdropFilter: 'blur(16px)',
                      border: '1.5px solid rgba(147, 51, 234, 0.2)',
                      boxShadow: '0 6px 20px rgba(0, 0, 0, 0.4)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = `linear-gradient(135deg, rgba(22, 14, 42, 0.95), ${color}28)`
                      e.currentTarget.style.borderColor = color
                      e.currentTarget.style.boxShadow = `0 12px 32px rgba(0, 0, 0, 0.6), 0 0 24px ${color}55`
                      e.currentTarget.style.transform = 'translateY(-3px) scale(1.02)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(14, 10, 26, 0.78)'
                      e.currentTarget.style.borderColor = 'rgba(147, 51, 234, 0.2)'
                      e.currentTarget.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.4)'
                      e.currentTarget.style.transform = 'translateY(0) scale(1)'
                    }}
                  >
                    <div style={{ width: 40, height: 40, borderRadius: 11, background: `${color}16`, border: `1px solid ${color}35`, color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{icon}</div>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: 13.5, fontWeight: 700, color: '#F8FAFC' }}>{title}</div>
                      <div style={{ fontSize: 11.5, color: '#94A3B8', marginTop: 2 }}>{desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </AnimSection>
        </div>
      </div>
    </section>
  )
}

// ── Education ─────────────────────────────────────────────────────────────────

function Education() {
  const items = [
    { icon: <IconGraduationCap size={22} />, degree: 'Bachelor of Technology (AIML)', field: 'Artificial Intelligence & Machine Learning Department', institution: 'JKKM', year: '2024 — 2026', grade: 'AIML Batch', color: '#A855F7' },
    { icon: <IconBuilding size={20} />, degree: 'Higher Secondary Certificate', field: 'Science (Mathematics, Physics, CS)', institution: 'GHSS, Tamil Nadu', year: '2018 — 2020', grade: 'Distinction', color: '#EC4899' },
  ]

  return (
    <section id="education" className="animated-dark-mesh" style={{ padding: '120px 32px', position: 'relative', overflow: 'hidden', color: '#F8FAFC' }}>
      {/* High-end Professional Animated Background */}
      <SectionAnimatedBackground glyph1="🎓 AIML Engineering" glyph2='{ Focus: "AI & Web Systems" }' glyph3="✦ Distinction" />

      <div style={{ maxWidth: 1280, margin: '0 auto', position: 'relative', zIndex: 2 }}>
        <AnimSection>
          <div style={{ textAlign: 'center', marginBottom: 72 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(168,85,247,0.12)', border: '1px solid rgba(168,85,247,0.3)', borderRadius: 50, padding: '6px 20px', marginBottom: 16, backdropFilter: 'blur(10px)', boxShadow: '0 0 20px rgba(168,85,247,0.2)' }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: '#C084FC', letterSpacing: '0.04em' }}>✦ ACADEMIC BACKGROUND</span>
            </div>
            <h2 className="section-title" style={{ color: '#FFFFFF' }}>My <span className="gradient-text">Education</span></h2>
          </div>
        </AnimSection>

        <div style={{ maxWidth: 760, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 24 }}>
          {items.map(({ icon, degree, field, institution, year, grade, color }, i) => (
            <AnimSection key={degree} delay={i * 120}>
              <div style={{ display: 'flex', gap: 24 }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
                  <div style={{ width: 48, height: 48, borderRadius: '50%', background: `${color}18`, border: `2px solid ${color}50`, color, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 16px ${color}28` }}>{icon}</div>
                  {i < items.length - 1 && <div style={{ flex: 1, width: 2, background: `linear-gradient(to bottom, ${color}60, transparent)`, marginTop: 8, minHeight: 60 }} />}
                </div>

                <div
                  style={{
                    flex: 1,
                    borderRadius: 24,
                    padding: '28px 32px',
                    background: 'rgba(14, 10, 26, 0.8)',
                    backdropFilter: 'blur(20px)',
                    border: `1.5px solid ${color}35`,
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.45)',
                    transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
                    cursor: 'pointer',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = `linear-gradient(135deg, rgba(22, 14, 42, 0.95), ${color}26)`
                    e.currentTarget.style.borderColor = color
                    e.currentTarget.style.boxShadow = `0 16px 44px rgba(0, 0, 0, 0.65), 0 0 32px ${color}50`
                    e.currentTarget.style.transform = 'translateX(6px)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(14, 10, 26, 0.8)'
                    e.currentTarget.style.borderColor = `${color}35`
                    e.currentTarget.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.45)'
                    e.currentTarget.style.transform = 'translateX(0)'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, marginBottom: 8 }}>
                    <div>
                      <h3 style={{ fontSize: 18, fontWeight: 700, color: '#FFFFFF' }}>{degree}</h3>
                      <p style={{ fontSize: 14, color, fontWeight: 600, marginTop: 3 }}>{field}</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ padding: '4px 14px', borderRadius: 50, background: `${color}18`, fontSize: 12, fontWeight: 600, color, border: `1px solid ${color}40` }}>{year}</div>
                      <div style={{ fontSize: 12, color: '#22c55e', fontWeight: 600, marginTop: 6, display: 'flex', alignItems: 'center', gap: 4, justifyContent: 'flex-end', textShadow: '0 0 8px rgba(34,197,94,0.4)' }}>
                        <IconCheck /> {grade}
                      </div>
                    </div>
                  </div>
                  <p style={{ fontSize: 14, color: '#94A3B8', marginTop: 4 }}>{institution}</p>
                </div>
              </div>
            </AnimSection>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Contact ───────────────────────────────────────────────────────────────────

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSending(true)
    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name}`)
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`)
    window.location.href = `mailto:vetrijayaram339@gmail.com?subject=${subject}&body=${body}`
    setTimeout(() => { setSending(false); setSent(true) }, 400)
  }

  const whatsappHref = `https://wa.me/919043780339?text=${encodeURIComponent(
    form.name || form.message
      ? `Hi Jayaraman, I'm ${form.name || 'visiting your portfolio'}. ${form.message}`
      : "Hi Jayaraman, I saw your portfolio and would like to connect!"
  )}`

  const inputStyle = {
    width: '100%',
    padding: '14px 18px',
    borderRadius: 14,
    border: '1.5px solid rgba(168,85,247,0.25)',
    background: 'rgba(255,255,255,0.04)',
    fontSize: 15,
    color: '#FFFFFF',
    fontFamily: 'Poppins, sans-serif',
    outline: 'none',
    transition: 'all 0.25s ease',
    boxSizing: 'border-box' as const,
  }

  const contactList = [
    { icon: <IconMail />, label: 'Email', value: 'vetrijayaram339@gmail.com', color: '#C084FC', href: 'mailto:vetrijayaram339@gmail.com' },
    { icon: <IconWhatsApp />, label: 'WhatsApp', value: '+91 90437 80339', color: '#25D366', href: 'https://wa.me/919043780339' },
    { icon: <IconInstagram />, label: 'Instagram', value: '@_jayaraman.m_07', color: '#E1306C', href: 'https://instagram.com/_jayaraman.m_07' },
    { icon: <IconLinkedIn />, label: 'LinkedIn', value: 'linkedin.com/in/jayaraman-m-dev', color: '#38BDF8', href: 'https://www.linkedin.com/in/jayaraman-m-dev/' },
    { icon: <IconGithub />, label: 'GitHub', value: 'github.com/jayaraman-m', color: '#F1F5F9', href: 'https://github.com/jayaraman-m' },
  ]

  return (
    <section id="contact" className="animated-dark-mesh" style={{ padding: '120px 32px', position: 'relative', overflow: 'hidden', color: '#F8FAFC' }}>
      {/* High-end Professional Animated Background */}
      <SectionAnimatedBackground glyph1="✉️ Inbox Open" glyph2='{ Response: "Quick" }' glyph3="✦ Let's Collaborate" />

      <div style={{ maxWidth: 1280, margin: '0 auto', position: 'relative', zIndex: 2 }}>
        <AnimSection>
          <div style={{ textAlign: 'center', marginBottom: 72 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(168,85,247,0.12)', border: '1px solid rgba(168,85,247,0.3)', borderRadius: 50, padding: '6px 20px', marginBottom: 16, backdropFilter: 'blur(10px)', boxShadow: '0 0 20px rgba(168,85,247,0.2)' }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: '#C084FC', letterSpacing: '0.04em' }}>✦ GET IN TOUCH</span>
            </div>
            <h2 className="section-title" style={{ color: '#FFFFFF' }}>Let's <span className="gradient-text">Connect</span></h2>
            <p style={{ fontSize: 16, color: '#94A3B8', marginTop: 14, maxWidth: 480, margin: '14px auto 0' }}>Have a project in mind or want to collaborate? I'd love to hear from you.</p>
          </div>
        </AnimSection>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 56, alignItems: 'start', maxWidth: 1000, margin: '0 auto' }} className="contact-grid">
          {/* Left: Contact info */}
          <AnimSection delay={100}>
            <div>
              <h3 style={{ fontSize: 22, fontWeight: 700, color: '#FFFFFF', marginBottom: 8 }}>Ready to start something great?</h3>
              <p style={{ fontSize: 15, color: '#94A3B8', lineHeight: 1.7, marginBottom: 36 }}>Whether you have a project idea, a question, or just want to say hello — my inbox is always open.</p>

              {contactList.map(({ icon, label, value, color, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                    padding: '14px 20px',
                    borderRadius: 16,
                    background: 'rgba(14, 10, 26, 0.78)',
                    backdropFilter: 'blur(16px)',
                    border: '1.5px solid rgba(147, 51, 234, 0.2)',
                    boxShadow: '0 4px 16px rgba(0, 0, 0, 0.35)',
                    marginBottom: 12,
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    cursor: 'pointer',
                    textDecoration: 'none',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = `linear-gradient(135deg, rgba(22, 14, 42, 0.95), ${color}28)`
                    e.currentTarget.style.borderColor = color
                    e.currentTarget.style.boxShadow = `0 10px 28px rgba(0, 0, 0, 0.6), 0 0 24px ${color}50`
                    e.currentTarget.style.transform = 'translateX(6px)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(14, 10, 26, 0.78)'
                    e.currentTarget.style.borderColor = 'rgba(147, 51, 234, 0.2)'
                    e.currentTarget.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.35)'
                    e.currentTarget.style.transform = 'translateX(0)'
                  }}
                >
                  <div style={{ width: 42, height: 42, borderRadius: 12, background: `${color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', color, flexShrink: 0, border: `1px solid ${color}35`, boxShadow: `0 0 12px ${color}25` }}>{icon}</div>
                  <div>
                    <div style={{ fontSize: 11.5, fontWeight: 600, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{label}</div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: '#F8FAFC', marginTop: 2 }}>{value}</div>
                  </div>
                </a>
              ))}
            </div>
          </AnimSection>

          {/* Right: Form */}
          <AnimSection delay={200}>
            <div
              style={{
                borderRadius: 28,
                padding: 40,
                background: 'rgba(14, 10, 26, 0.85)',
                backdropFilter: 'blur(20px)',
                boxShadow: '0 24px 60px rgba(0, 0, 0, 0.7), 0 0 35px rgba(147, 51, 234, 0.18)',
                border: '1.5px solid rgba(168, 85, 247, 0.28)',
              }}
            >
              {sent ? (
                <div style={{ textAlign: 'center', padding: '40px 0' }}>
                  <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'linear-gradient(135deg, #22c55e, #16a34a)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', fontSize: 36, color: 'white', boxShadow: '0 0 25px rgba(34,197,94,0.5)' }}>✓</div>
                  <h3 style={{ fontSize: 22, fontWeight: 700, color: '#FFFFFF', marginBottom: 10 }}>Email Draft Opened!</h3>
                  <p style={{ color: '#94A3B8', fontSize: 15, lineHeight: 1.7 }}>
                    Your email app should open with your message pre-filled to <strong style={{ color: '#E2E8F0' }}>vetrijayaram339@gmail.com</strong>. You can also message me directly on WhatsApp.
                  </p>
                  <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginTop: 24 }}>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary"
                      style={{ background: 'linear-gradient(135deg, #16a34a, #22c55e)' }}
                    >
                      <IconWhatsApp /> Send via WhatsApp
                    </a>
                    <button className="btn-outline" style={{ color: '#C084FC', borderColor: 'rgba(168,85,247,0.45)', background: 'rgba(255,255,255,0.04)' }} onClick={() => { setSent(false); setForm({ name: '', email: '', message: '' }) }}>Send Another</button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div style={{ marginBottom: 20 }}>
                    <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#CBD5E1', marginBottom: 8 }}>Your Name</label>
                    <input type="text" placeholder="Jayaraman" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required
                      style={inputStyle}
                      onFocus={(e) => { e.target.style.borderColor = '#C084FC'; e.target.style.boxShadow = '0 0 0 3px rgba(168,85,247,0.25), 0 0 16px rgba(168,85,247,0.3)' }}
                      onBlur={(e) => { e.target.style.borderColor = 'rgba(168,85,247,0.25)'; e.target.style.boxShadow = 'none' }}
                    />
                  </div>
                  <div style={{ marginBottom: 20 }}>
                    <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#CBD5E1', marginBottom: 8 }}>Email Address</label>
                    <input type="email" placeholder="you@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required
                      style={inputStyle}
                      onFocus={(e) => { e.target.style.borderColor = '#C084FC'; e.target.style.boxShadow = '0 0 0 3px rgba(168,85,247,0.25), 0 0 16px rgba(168,85,247,0.3)' }}
                      onBlur={(e) => { e.target.style.borderColor = 'rgba(168,85,247,0.25)'; e.target.style.boxShadow = 'none' }}
                    />
                  </div>
                  <div style={{ marginBottom: 28 }}>
                    <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#CBD5E1', marginBottom: 8 }}>Message</label>
                    <textarea placeholder="Tell me about your project or just say hello..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required rows={5}
                      style={{ ...inputStyle, resize: 'vertical', minHeight: 130 }}
                      onFocus={(e) => { e.target.style.borderColor = '#C084FC'; e.target.style.boxShadow = '0 0 0 3px rgba(168,85,247,0.25), 0 0 16px rgba(168,85,247,0.3)' }}
                      onBlur={(e) => { e.target.style.borderColor = 'rgba(168,85,247,0.25)'; e.target.style.boxShadow = 'none' }}
                    />
                  </div>
                  <button className="btn-primary" type="submit" style={{ width: '100%', justifyContent: 'center', opacity: sending ? 0.7 : 1, background: 'linear-gradient(135deg, #7C3AED, #9333EA)', boxShadow: '0 8px 24px rgba(124, 58, 237, 0.45)', marginBottom: 12 }} disabled={sending}>
                    {sending ? '⏳ Opening Email...' : <><IconSend /> Send via Email</>}
                  </button>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline"
                    style={{ width: '100%', justifyContent: 'center', color: '#4ADE80', borderColor: 'rgba(34, 197, 94, 0.4)', background: 'rgba(34, 197, 94, 0.08)' }}
                  >
                    <IconWhatsApp /> Quick Message on WhatsApp
                  </a>
                </form>
              )}
            </div>
          </AnimSection>
        </div>
      </div>
    </section>
  )
}

// ── Footer ────────────────────────────────────────────────────────────────────

function Footer() {
  const footerSocials = [
    { icon: <IconGithub />, label: 'GitHub', href: 'https://github.com/jayaraman-m', color: '#FFFFFF', glow: 'rgba(255,255,255,0.4)' },
    { icon: <IconLinkedIn />, label: 'LinkedIn', href: 'https://www.linkedin.com/in/jayaraman-m-dev/', color: '#38BDF8', glow: 'rgba(56,189,248,0.5)' },
    { icon: <IconWhatsApp />, label: 'WhatsApp', href: 'https://wa.me/919043780339', color: '#25D366', glow: 'rgba(37,211,102,0.5)' },
    { icon: <IconInstagram />, label: 'Instagram', href: 'https://instagram.com/_jayaraman.m_07', color: '#E1306C', glow: 'rgba(225,48,108,0.5)' },
    { icon: <IconMail />, label: 'Email', href: 'mailto:vetrijayaram339@gmail.com', color: '#C084FC', glow: 'rgba(192,132,252,0.5)' },
  ]

  return (
    <footer style={{ background: '#05030A', padding: '56px 32px 32px', position: 'relative', overflow: 'hidden', borderTop: '1px solid rgba(168, 85, 247, 0.22)' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 1, background: 'linear-gradient(90deg, transparent, #A855F7, #6366F1, #EC4899, transparent)' }} />
      <div style={{ position: 'absolute', top: -100, right: -100, width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(168,85,247,0.18) 0%, transparent 70%)' }} />

      <div style={{ maxWidth: 1280, margin: '0 auto', position: 'relative' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr', gap: 48, marginBottom: 48 }} className="footer-grid">
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
              <div style={{ width: 40, height: 40, borderRadius: 12, overflow: 'hidden', border: '2px solid rgba(192, 132, 252, 0.75)', boxShadow: '0 0 16px rgba(168,85,247,0.45)', background: '#000000', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 3 }}>
                <img src={legendaryLogo} alt="Legendary One Logo" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
              </div>
              <span style={{ fontWeight: 700, fontSize: 18, color: 'white' }}>Jayaraman<span style={{ color: '#C084FC' }}>.</span></span>
            </div>
            <p style={{ fontSize: 14, color: '#94A3B8', lineHeight: 1.8, maxWidth: 280 }}>
              AI Full Stack Developer at Legendary One building scalable web applications, mobile platforms, and modern digital products.
            </p>
            <div style={{ display: 'flex', gap: 12, marginTop: 24, flexWrap: 'wrap' }}>
              {footerSocials.map(({ icon, label, href, color, glow }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(168,85,247,0.25)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#94A3B8',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    textDecoration: 'none',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = `linear-gradient(135deg, rgba(22, 14, 42, 0.95), ${color}30)`
                    e.currentTarget.style.color = color
                    e.currentTarget.style.borderColor = color
                    e.currentTarget.style.transform = 'translateY(-3px) scale(1.08)'
                    e.currentTarget.style.boxShadow = `0 6px 18px rgba(0,0,0,0.6), 0 0 16px ${glow}`
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.05)'
                    e.currentTarget.style.color = '#94A3B8'
                    e.currentTarget.style.borderColor = 'rgba(168,85,247,0.25)'
                    e.currentTarget.style.transform = 'translateY(0) scale(1)'
                    e.currentTarget.style.boxShadow = 'none'
                  }}
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 style={{ fontSize: 14, fontWeight: 700, color: 'white', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 20 }}>Navigation</h4>
            {['Home', 'About', 'Skills', 'Projects', 'Experience', 'Education', 'Contact'].map((l) => (
              <div key={l} style={{ marginBottom: 12 }}>
                <button onClick={() => document.getElementById(l.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 14, color: '#94A3B8', fontFamily: 'Poppins, sans-serif', padding: 0, transition: 'color 0.2s', display: 'flex', alignItems: 'center', gap: 6 }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = '#C084FC' }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = '#94A3B8' }}
                >
                  <span style={{ fontSize: 10, color: '#C084FC' }}>▸</span> {l}
                </button>
              </div>
            ))}
          </div>

          {/* Tech stack */}
          <div>
            <h4 style={{ fontSize: 14, fontWeight: 700, color: 'white', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 20 }}>Tech Stack</h4>
            {['React / Next.js', 'Node.js / Python', 'TypeScript', 'PostgreSQL / MongoDB', 'Docker / AWS', 'Tailwind CSS'].map((t) => (
              <div key={t} style={{ marginBottom: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#A855F7', boxShadow: '0 0 6px #A855F7' }} />
                <span style={{ fontSize: 14, color: '#94A3B8' }}>{t}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ height: 1, background: 'rgba(255,255,255,0.07)', marginBottom: 24 }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <p style={{ fontSize: 13, color: '#64748B' }}>© 2026 <span style={{ color: '#C084FC', fontWeight: 600 }}>Jayaraman.M</span>. All Rights Reserved.</p>
          <p style={{ fontSize: 13, color: '#64748B' }}>Designed & Built with <span style={{ color: '#EC4899' }}>♥</span> by <span style={{ color: '#C084FC', fontWeight: 600 }}>Jayaraman.M</span></p>
        </div>
      </div>
    </footer>
  )
}

// ── App ───────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <>
      <style>{`
        @media (max-width: 768px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .hero-illustration { display: none !important; }
          .about-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          .projects-grid { grid-template-columns: 1fr !important; }
          .contact-grid { grid-template-columns: 1fr !important; gap: 36px !important; }
          .footer-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
        @media (min-width: 769px) {
          .show-mobile { display: none !important; }
        }
      `}</style>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Contact />
      <Footer />
    </>
  )
}
