import { Experience } from '../features/experience/Experience'
import { OfflineNotice } from '../shared/ui/Status'
import { Company } from '../features/company/Company'
import { Footer } from '../features/company/Footer'

export function App() {
  return (
    <>
      <a className="skip" href="#company">
        Skip animation
      </a>
      <main>
        <Experience />
        <Company />
      </main>
      <Footer />
      <OfflineNotice />
    </>
  )
}
