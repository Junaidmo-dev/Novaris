'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'

const menus = [
  {
    label: 'Services',
    href: '/services',
    links: [
      ['Digital Experience & Application Modernization', '/services/digital-experience'],
      ['Data Engineering & Enterprise Analytics', '/services/data-engineering-analytics'],
      ['AI & Intelligent Automation', '/services/ai-intelligent-automation'],
      ['Cloud & Enterprise Transformation', '/services/cloud-transformation'],
      ['SAP & Enterprise Applications', '/services/sap-enterprise-applications'],
      ['IT Professional Services', '/services/it-professional-services'],
    ],
  },
  {
    label: 'Industries',
    href: '/industries',
    links: [
      ['Government & Municipal', '/industries/government-municipal'],
      ['Education & School Systems', '/industries/education'],
      ['Energy & Utilities', '/industries/energy-utilities'],
      ['Healthcare', '/industries/healthcare'],
      ['Manufacturing', '/industries/manufacturing'],
      ['Financial Services', '/industries/financial-services'],
      ['Retail & Consumer Goods', '/industries/retail'],
    ],
  },
  {
    label: 'Experience',
    href: '/experience',
    links: [
      ['Leadership Experience', '/experience'],
      ['Solution Demonstrations', '/demos'],
    ],
  },
  { label: 'Government', href: '/government' },
  {
    label: 'About Us',
    href: '/about',
    links: [
      ['Company Overview', '/about'],
      ['Leadership', '/about#leadership'],
      ['Delivery Methodology', '/delivery-methodology'],
      ['Technical Capabilities', '/technical-capabilities'],
      ['Security, Privacy & Accessibility', '/trust-security-accessibility'],
    ],
  },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const headerRef = useRef<HTMLElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  const closeAll = () => {
    setOpen(false)
    setOpenDropdown(null)
  }

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpenDropdown(null)
      }
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (openDropdown) {
          headerRef.current?.querySelector<HTMLButtonElement>('.nav-dropdown button[aria-expanded="true"]')?.focus()
        } else if (open) {
          menuButtonRef.current?.focus()
        }
        closeAll()
      }
    }
    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open, openDropdown])

  return (
    <header className="site-header" ref={headerRef}>
      <div className="header-inner container">
        <Link
          className="brand"
          href="/"
          aria-label="Novaris Consulting Group home"
          onClick={closeAll}
        >
          <Image
            src="/images/novaris-logo-full.webp"
            alt="Novaris Consulting Group"
            width={160}
            height={80}
            priority
            unoptimized
            className="h-11 w-auto object-contain"
          />
        </Link>

        <button
          ref={menuButtonRef}
          className="menu-toggle"
          type="button"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <X /> : <Menu />}
        </button>

        <nav
          id="primary-navigation"
          className={`primary-nav${open ? ' is-open' : ''}`}
          aria-label="Main navigation"
        >
          <Link href="/" className="nav-link" onClick={closeAll}>
            Home
          </Link>

          {menus.map((item) =>
            item.links ? (
              <div className="nav-dropdown relative" key={item.label}>
                <button
                  type="button"
                  className="nav-link inline-flex items-center gap-1"
                  aria-expanded={openDropdown === item.label}
                  aria-controls={`menu-${item.label.toLowerCase().replaceAll(' ', '-')}`}
                  onClick={() =>
                    setOpenDropdown((prev) => (prev === item.label ? null : item.label))
                  }
                >
                  {item.label}
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-4 w-4 transition-transform duration-150 ${
                      openDropdown === item.label ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openDropdown === item.label && (
                  <div id={`menu-${item.label.toLowerCase().replaceAll(' ', '-')}`} className={`nav-menu${item.label === 'Services' || item.label === 'Industries' ? ' nav-menu-mega' : ''}`}>
                    <Link href={item.href} onClick={closeAll}>
                      Overview <ArrowUpRight aria-hidden="true" />
                    </Link>
                    {item.links.map(([label, href]) => (
                      <Link href={href} key={href} onClick={closeAll}>
                        {label}
                        <ArrowUpRight aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link className="nav-link" href={item.href} key={item.label} onClick={closeAll}>
                {item.label}
              </Link>
            )
          )}

          <Link className="button button-small button-blue nav-cta" href="/contact" onClick={closeAll}>
            Discuss Your Project <ArrowUpRight aria-hidden="true" />
          </Link>
        </nav>
      </div>
    </header>
  )
}
