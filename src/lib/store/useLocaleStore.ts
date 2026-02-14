import { create } from "zustand"

interface LocaleState {
  country: string
  currency: string
  rates: Record<string, number>
  setCountry: (country: string) => void
  setCurrency: (currency: string) => void
  fetchRates: () => Promise<void>
  convert: (amount: number) => number
}

export const useLocaleStore = create<LocaleState>((set, get) => ({
  country: "US",
  currency: "USD",
  rates: { USD: 1 },

  setCountry: (country) => {
    localStorage.setItem("country", country)
    set({ country })
  },

  setCurrency: (currency) => {
    localStorage.setItem("currency", currency)
    set({ currency })
  },

  fetchRates: async () => {
    try {
      const cached = localStorage.getItem("fx_rates")
      if (cached) {
        set({ rates: JSON.parse(cached) })
        return
      }

      const res = await fetch("https://open.er-api.com/v6/latest/USD")
      const data = await res.json()

      localStorage.setItem("fx_rates", JSON.stringify(data.rates))
      set({ rates: data.rates })
    } catch (err) {
      console.error("FX fetch failed", err)
    }
  },

  convert: (amount: number) => {
    const { currency, rates } = get()
    const rate = rates[currency] ?? 1
    return amount * rate
  },
}))
