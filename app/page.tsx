import Hero from "@/components/hero"
import Features from "@/components/features"
import HowItWorks from "@/components/how-it-works"
import Security from "@/components/security"
import WalletConnect from "@/components/wallet-connect"
import Footer from "@/components/footer"

export const metadata = {
  title: "Quantum Finance - Secure Your Digital Future",
  description: "Secure asset management with quantum-grade encryption. Decentralized, transparent, and fast.",
  openGraph: {
    title: "Quantum Finance - Secure Your Digital Future",
    description: "Secure asset management with quantum-grade encryption.",
    url: "https://quantum-finance.example.com",
    type: "website",
  },
}

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Hero />
      <Features />
      <HowItWorks />
      <Security />
      <WalletConnect />
      <Footer />
    </main>
  )
}
