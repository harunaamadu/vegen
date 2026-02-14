"use client"

import React, { useEffect } from "react"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
import { useLocaleStore } from "@/lib/store/useLocaleStore"

const countries = [
  { code: "US", label: "US", flag: "🇺🇸", currency: "USD" },
  { code: "UK", label: "UK", flag: "🇬🇧", currency: "GBP" },
  { code: "ES", label: "ES", flag: "🇪🇸", currency: "EUR" },
  { code: "GH", label: "GH", flag: "🇬🇭", currency: "GHS" },
]

const currencies = [
  { code: "USD", symbol: "$" },
  { code: "GBP", symbol: "£" },
  { code: "EUR", symbol: "€" },
  { code: "GHS", symbol: "₵" },
]

const LanguageCurrencySelect = () => {
  const { country, currency, setCountry, setCurrency } = useLocaleStore()

  // Auto detect on first load
  useEffect(() => {
    const savedCountry = localStorage.getItem("country")
    const savedCurrency = localStorage.getItem("currency")

    if (savedCountry && savedCurrency) return

    const locale = navigator.language.toUpperCase()

    if (locale.includes("GB")) {
      setCountry("UK")
      setCurrency("GBP")
    } else if (locale.includes("ES")) {
      setCountry("ES")
      setCurrency("EUR")
    } else if (locale.includes("GH")) {
      setCountry("GH")
      setCurrency("GHS")
    } else {
      setCountry("US")
      setCurrency("USD")
    }
  }, [setCountry, setCurrency])

  return (
    <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-300">

      {/* Country */}
      <Select
        value={country}
        onValueChange={(value) => {
          const selected = countries.find((c) => c.code === value)
          if (!selected) return
          setCountry(selected.code)
          setCurrency(selected.currency)
        }}
      >
        <SelectTrigger className="h-8 w-fit border-none shadow-none px-1 focus:ring-0">
          <SelectValue />
        </SelectTrigger>

        <SelectContent align="end">
          {countries.map((c) => (
            <SelectItem key={c.code} value={c.code}>
              <span className="flex items-center gap-2">
                <span>{c.flag}</span>
                <span>{c.label}</span>
              </span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <span className="text-gray-400">|</span>

      {/* Currency */}
      <Select
        value={currency}
        onValueChange={(value) => setCurrency(value)}
      >
        <SelectTrigger className="h-8 w-fit border-none shadow-none px-1 focus:ring-0">
          <SelectValue />
        </SelectTrigger>

        <SelectContent align="end">
          {currencies.map((c) => (
            <SelectItem key={c.code} value={c.code}>
              {c.code}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

export default LanguageCurrencySelect
