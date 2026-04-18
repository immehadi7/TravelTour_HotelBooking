import { Helmet } from 'react-helmet-async'
import HeroBanner from '../components/home/HeroBanner'
import TrustedSection from '../components/home/TrustedSection'
import RoomPicker from '../components/home/RoomPicker'
import FacilitiesSection from '../components/home/FacilitiesSection'
import DiscoverBanner from '../components/home/DiscoverBanner'
import ActivitiesSection from '../components/home/ActivitiesSection'
import TestimonialsCarousel from '../components/home/TestimonialsCarousel'
import NewsletterSection from '../components/home/NewsletterSection'

export default function HomePage() {
  return (
    <>
      <Helmet>
        <title>TravelTour Hotel - Luxury Rooms & Best Deals</title>
        <meta name="description" content="Book your luxury room at TravelTour Hotel. Experience world-class hospitality with the best deals on suites, villas, and deluxe rooms." />
      </Helmet>

      <HeroBanner />
      <TrustedSection />
      <RoomPicker />
      <FacilitiesSection />
      <DiscoverBanner />
      <ActivitiesSection />
      <TestimonialsCarousel />
      <NewsletterSection />
    </>
  )
}
