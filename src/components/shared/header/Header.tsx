"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { useLocaleStore } from "@/lib/store/useLocaleStore"

import { VegenLogo } from '@/components/ui/vegen-logo'
import Navbar, { MobileMenu, navlinks } from './Navbar'
import NavActions from './NavActions'
import LanguageCurrencySelect from '../LanguageCurrencySelect'

export function CurrencyInitializer() {
  const fetchRates = useLocaleStore((s) => s.fetchRates)

  useEffect(() => {
    fetchRates()
  }, [fetchRates])

  return null
}

const Header = () => {
  const [show, setShow] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY

      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        // scrolling down → hide
        setShow(false)
      } else {
        // scrolling up → show
        setShow(true)
      }

      setLastScrollY(currentScrollY)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [lastScrollY])

  return (
    <motion.header
      initial={{ y: -120 }}
      animate={{ y: show ? 0 : -120 }}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className="fixed top-0 left-0 right-0 z-50 w-full bg-background"
    >
      <div className="container flex items-center justify-between max-w-7xl mx-auto shadow-2xl p-4 lg:px-2">
        <div className="flex items-center gap-3">
          <MobileMenu items={navlinks} />
          <VegenLogo />
        </div>

        <div className="flex items-center gap-6">
          <LanguageCurrencySelect />
          <Navbar />

          <div className="max-sm:hidden">
            <NavActions />
          </div>
        </div>
      </div>
    </motion.header>
  )
}

export default Header
