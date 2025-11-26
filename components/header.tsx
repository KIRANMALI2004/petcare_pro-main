import { Button } from "@/components/ui/button"
import { Heart, Menu } from "lucide-react"
import Link from "next/link"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <a href="/" className="flex items-center space-x-2">
          {/* <Heart className="h-8 w-8 text-accent" /> */}
          <img src="/logo3.jpg" alt="" className="h-10 rounded-3xl" />
          <span className="text-xl font-bold text-foreground">PetCare Pro</span>
        </a>

        <nav className="hidden md:flex items-center space-x-6">
          <a href="/info" className="text-foreground hover:text-accent transition-colors">
            LifeTrack
          </a>
          <a href="/Feeding" className="text-foreground hover:text-accent transition-colors">
            Feeding
          </a>
          {/* <a href="/Training" className="text-foreground hover:text-accent transition-colors">
            Training
          </a> */}
          <a href="/Caring" className="text-foreground hover:text-accent transition-colors">
            Caring
          </a>
          <a href="/breeds" className="text-foreground hover:text-accent transition-colors">
            Breeds
          </a>
          <Link href='/breeds'>
          <Button variant="default" className="bg-accent hover:bg-accent/90 text-accent-foreground">
            Get Started
          </Button>
          </Link>
        </nav>

        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="h-6 w-6" />
        </Button>
      </div>
    </header>
  )
}
