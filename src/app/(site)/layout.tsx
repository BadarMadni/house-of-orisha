import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { SmoothScroll } from "@/components/providers/SmoothScroll"
import { CartProvider } from "@/components/cart/CartProvider"
import { CartDrawer } from "@/components/cart/CartDrawer"

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      <SmoothScroll>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </SmoothScroll>
      <CartDrawer />
    </CartProvider>
  )
}
