import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { MobileCta } from '@/components/layout/MobileCta'
import { ReservationModal } from '@/features/reservation'
import { HomePage } from '@/pages/home/HomePage'

export default function App() {
  return (
    <>
      <Header />
      <HomePage />
      <Footer />
      <MobileCta />
      <ReservationModal />
    </>
  )
}
