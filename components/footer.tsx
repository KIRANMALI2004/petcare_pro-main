import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Heart, Mail, Phone, MapPin, Facebook, Twitter, Instagram } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Heart className="h-8 w-8 text-accent" />
              <span className="text-xl font-bold text-card-foreground">PetCare Pro</span>
            </div>
            <p className="text-muted-foreground text-pretty">
              Expert care guidance for dogs and cats, tailored to your pet's unique breed characteristics.
            </p>
            <div className="flex space-x-4">
              <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-accent">
                <Facebook className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-accent">
                <Twitter className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-accent">
                <Instagram className="h-5 w-5" />
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-card-foreground">Services</h3>
            <ul className="space-y-2">
              <li>
                <a href="#feeding" className="text-muted-foreground hover:text-accent transition-colors">
                  Feeding Guides
                </a>
              </li>
              <li>
                <a href="#training" className="text-muted-foreground hover:text-accent transition-colors">
                  Training Programs
                </a>
              </li>
              <li>
                <a href="#caring" className="text-muted-foreground hover:text-accent transition-colors">
                  Health Care
                </a>
              </li>
              <li>
                <a href="#breeds" className="text-muted-foreground hover:text-accent transition-colors">
                  Breed Information
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-card-foreground">Contact</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>+91 8012345679</span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span>support@petcare.com</span>
              </div>
              {/* <div className="flex items-center space-x-2 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>Available Nationwide</span>
              </div> */}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-card-foreground">Newsletter</h3>
            <p className="text-muted-foreground text-pretty">
              Get weekly tips and breed-specific care advice delivered to your inbox.
            </p>
            <div className="flex space-x-2">
              <Input placeholder="Enter your email" className="bg-input border-border text-card-foreground" />
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">Subscribe</Button>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 text-center">
          <p className="text-muted-foreground">
            © 2024 PetCare Pro. All rights reserved. Made with for pets and their families.
          </p>
        </div>
      </div>
    </footer>
  )
}
