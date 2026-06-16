import { HeaderSection } from '@/components/sections/HeaderSection'
import { HeroSection } from '@/components/sections/HeroSection'
import { WelcomeSection } from '@/components/sections/WelcomeSection'
import { CocktailsSection } from '@/components/sections/CocktailsSection'
import { GallerySection } from '@/components/sections/GallerySection'
import { TestimonialsSection } from '@/components/sections/TestimonialsSection'
import { HappyHoursSection } from '@/components/sections/HappyHoursSection'
import { EventsSection } from '@/components/sections/EventsSection'
import { SocialFeedSection } from '@/components/sections/SocialFeedSection'
import { DressCodeSection } from '@/components/sections/DressCodeSection'
import { ParkingSection } from '@/components/sections/ParkingSection'
import { LocationSection } from '@/components/sections/LocationSection'
import { VipSection } from '@/components/sections/VipSection'
import { ContactSection } from '@/components/sections/ContactSection'
import { QuickLinksSection } from '@/components/sections/QuickLinksSection'
import { SocialBarSection } from '@/components/sections/SocialBarSection'
import { WhatsappFloatingSection } from '@/components/sections/WhatsappFloatingSection'
import { FooterSection } from '@/components/sections/FooterSection'

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen bg-[var(--background)]">
      <HeaderSection />
      <HeroSection />
      <WelcomeSection />
      <CocktailsSection />
      <GallerySection />
      <TestimonialsSection />
      <HappyHoursSection />
      <EventsSection />
      <SocialFeedSection />
      <DressCodeSection />
      <ParkingSection />
      <LocationSection />
      <VipSection />
      <ContactSection />
      <QuickLinksSection />
      <SocialBarSection />
      <WhatsappFloatingSection />
      <FooterSection />
    </main>
  )
}