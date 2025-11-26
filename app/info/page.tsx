import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { CheckCircle, Smartphone, Wifi, Shield, Download, Copy, QrCode, AlertTriangle } from "lucide-react"
import Link from "next/link"

export default function NFCPetGuide() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <header className="container mx-auto px-4 py-12 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 text-balance">How to Write an NFC Tag → Pet Profile Link</h1>
        <p className="text-xl text-muted-foreground mb-8 text-pretty">
          Make any collar tappable — link an NFC tag to a pet profile
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="https://play.google.com/store/apps/details?id=com.wakdev.wdnfc&pli=1">
          <Button size="lg" className="bg-primary cursor-pointer w-40 hover:bg-primary/90">
            Write NFC Tag
          </Button>
          </Link>
          {/* <Button variant="outline" size="lg" className="border-border hover:bg-muted bg-transparent">
            <Download className="w-4 h-4 mr-2" />
            Download Steps (PDF)
          </Button> */}
        </div>
      </header>

      {/* Quick Overview */}
      <section className="container mx-auto px-4 py-8">
        <Card className="bg-card border-border">
          <CardContent className="p-6">
            <p className="text-lg text-center text-pretty">
              NFC tags create instant access to your pet's profile when tapped with any smartphone. Perfect for
              emergencies, they provide essential contact information without revealing sensitive details. Setup takes
              just minutes and works with any NFC-enabled device.
            </p>
          </CardContent>
        </Card>
      </section>

      {/* Main Content - Two Column Layout */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Instructions */}
          <div className="lg:col-span-2 space-y-6">
            {/* Step-by-Step Instructions */}
            <section>
              <h2 className="text-3xl font-bold mb-6">Step-by-Step Instructions</h2>

              <div className="space-y-4">
                {/* Step 1 */}
                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <Badge variant="secondary" className="w-8 h-8 rounded-full flex items-center justify-center">
                        1
                      </Badge>
                      <Smartphone className="w-5 h-5 text-primary" />
                      Create a public pet profile URL
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-3">Generate a shareable link to your pet's profile:</p>
                    <div className="bg-muted p-3 rounded-md font-mono text-sm">
                      https://shambu.com/pet/124
                      <br />
                      https://shambu.com/id/xyz123
                    </div>
                  </CardContent>
                </Card>


                {/* Step 3 */}
                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <Badge variant="secondary" className="w-8 h-8 rounded-full flex items-center justify-center">
                        2
                      </Badge>
                      <Wifi className="w-5 h-5 text-primary" />
                      Write to NFC tag
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-3">Using your NFC writer app:</p>
                    <ol className="list-decimal list-inside space-y-2 text-sm">
                      <li>Open NFC writer app (NFC Tools or NXP TagWriter)</li>
                      <li>Choose "Write" → "URL/URI"</li>
                      <li>Paste your pet profile URL</li>
                      <li>Tap the NFC tag to write the data</li>
                    </ol>
                  </CardContent>
                </Card>

                {/* Step 4 */}
                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <Badge variant="secondary" className="w-8 h-8 rounded-full flex items-center justify-center">
                        3
                      </Badge>
                      <CheckCircle className="w-5 h-5 text-primary" />
                      Verify the setup
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="mb-3">Test with another phone:</p>
                    <ul className="list-disc list-inside space-y-1 text-sm">
                      <li>Tap the tag with a different device</li>
                      <li>Confirm it opens the pet profile</li>
                      <li>Verify only allowed fields are visible (name, photo, emergency contact)</li>
                    </ul>
                  </CardContent>
                </Card>

                {/* Step 5 */}
                <Card className="bg-card border-border">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <Badge variant="secondary" className="w-8 h-8 rounded-full flex items-center justify-center">
                        4
                      </Badge>
                      <AlertTriangle className="w-5 h-5 text-primary" />
                      If compromised: regenerate token and rewrite tag
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm">
                      If you suspect unauthorized access, generate a new token and repeat the writing process.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </section>


            {/* Security & Privacy */}
            <section>
              <h2 className="text-3xl font-bold mb-6">Security & Privacy Notes</h2>
              <Card className="bg-card border-border">
                <CardContent className="p-6">
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <Shield className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>Avoid including full addresses or sensitive location data</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Shield className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>Allow pet owners to hide sensitive fields from public view</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Shield className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>Implement token rotation for enhanced security</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Shield className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>Optionally notify owner when tag is scanned</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </section>

            {/* Testing Checklist */}
            <section>
              <h2 className="text-3xl font-bold mb-6">Testing Checklist</h2>
              <Card className="bg-card border-border">
                <CardContent className="p-6">
                  <div className="space-y-3">
                    {[
                      "Tag responds to tap on multiple devices",
                      "URL opens correctly in mobile browsers",
                      "Only authorized information is displayed",
                      "Emergency contact information is clearly visible",
                      "Page loads quickly on mobile networks",
                      "Token expiry works as expected",
                    ].map((item, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-primary" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* Troubleshooting */}
            <section>
              <h2 className="text-3xl font-bold mb-6">Troubleshooting</h2>
              <Card className="bg-card border-border">
                <CardContent className="p-6">
                  <ul className="space-y-2 text-sm">
                    <li>
                      • <strong>Tag not responding:</strong> Ensure NFC is enabled on the device
                    </li>
                    <li>
                      • <strong>Wrong URL opens:</strong> Rewrite the tag with correct URL
                    </li>
                    <li>
                      • <strong>Slow loading:</strong> Check mobile network connection
                    </li>
                    <li>
                      • <strong>Access denied:</strong> Verify token is still valid
                    </li>
                    <li>
                      • <strong>Tag damaged:</strong> Test with a new NFC tag
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </section>
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-6">
            {/* Materials Checklist */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle>Materials Needed</CardTitle>
                <CardDescription>Everything you need to get started</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    "NTAG213/215/216 NFC tags",
                    "Waterproof tag or keychain",
                    "Smartphone with NFC capability",
                    "NFC writer app (NFC Tools/NXP TagWriter)",
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <CheckCircle className="w-4 h-4 text-primary" />
                      <span className="text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>


            {/* Quick Notes */}
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle>Quick Notes</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-xs space-y-2 text-muted-foreground">
                  <li>• NFC range: 1-4cm</li>
                  <li>• Works on iOS 11+ and Android 4.0+</li>
                  <li>• Tag memory: 96-924 bytes</li>
                  <li>• Waterproof tags recommended</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold mb-6 text-center">Frequently Asked Questions</h2>
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible>
            <AccordionItem value="item-1">
              <AccordionTrigger>What if my phone doesn't have NFC?</AccordionTrigger>
              <AccordionContent>
                Most modern smartphones have NFC built-in.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>How long do NFC tags last?</AccordionTrigger>
              <AccordionContent>
                Quality NFC tags can last 5-10 years with proper care. Waterproof tags are recommended for pet collars.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>Can I update the information without rewriting the tag?</AccordionTrigger>
              <AccordionContent>
                Yes! Since the tag points to a URL, you can update the pet profile information online without touching
                the physical tag.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

    </div>
  )
}
