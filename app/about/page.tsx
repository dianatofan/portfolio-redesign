import { Header } from "@/components/header"
import { About } from "@/components/about"
import { Footer } from "@/components/footer"

export const metadata = {
    title: "About - Diana Tofan",
    description:
        "Diana Tofan is a product designer at Tactile Games who designs in code. Before that: Google, Famly and Maersk.",
    alternates: { canonical: "/about" },
}

export default function AboutPage() {
    return (
        <main>
            <Header />
            <About />
            <Footer />
        </main>
    )
}
