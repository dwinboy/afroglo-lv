'use client'

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { usePathname } from 'next/navigation'
import { en } from '@/i18n/en'
import { lt } from '@/i18n/lt'

type Locale = 'en' | 'lt'

interface I18nContextType {
  locale:    Locale
  t:         typeof en
  setLocale: (locale: Locale) => void
}

const translations = { en, lt }

const I18nContext = createContext<I18nContextType | undefined>(undefined)

/**
 * Pages published in one language only (the hairstyle landing pages) fix the
 * locale from their URL, so the navbar and footer match the page from the
 * first server render. Everywhere else the visitor's saved choice wins.
 */
function localeFromPath(pathname: string | null): Locale | null {
  if (!pathname) return null
  if (pathname === '/lt' || pathname.startsWith('/lt/')) return 'lt'
  if (pathname === '/hairstyles' || pathname.startsWith('/hairstyles/')) return 'en'
  return null
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const forced = localeFromPath(usePathname())
  const [locale, setLocaleState] = useState<Locale>(() => forced ?? 'en')

  // Saved preference, read once — unless the landing URL fixes the language.
  useEffect(() => {
    if (localeFromPath(window.location.pathname)) return
    const saved = localStorage.getItem('afroglow_locale') as Locale | null
    if (saved && (saved === 'en' || saved === 'lt')) {
      setLocaleState(saved)
    }
  }, [])

  // Navigating onto a language-specific page switches to its language.
  useEffect(() => {
    if (forced) setLocaleState(forced)
  }, [forced])

  // <html lang> follows the locale, for screen readers and translate prompts.
  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  const setLocale = useCallback((newLocale: Locale) => {
    setLocaleState(newLocale)
    localStorage.setItem('afroglow_locale', newLocale)
  }, [])

  const value: I18nContextType = {
    locale,
    t: translations[locale] as typeof en,
    setLocale,
  }

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used within I18nProvider')
  return ctx
}
