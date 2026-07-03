import './App.css'
import FeatureSection from './components/FeatureSection'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import JoinBanner from './components/JoinBanner'
import StravaLeaderboard from './components/StravaLeaderboard'
import { featureCards, joinBannerMock } from './mock/features.mock'
import { footerMock } from './mock/footer.mock'
import { heroMock } from './mock/hero.mock'
import { navigationItems } from './mock/navigation.mock'
import { stravaMock } from './mock/strava.mock'

function App() {
  return (
    <div className="app-shell">
      <Header items={navigationItems} cta={heroMock.cta} />
      <main>
        <Hero {...heroMock} />
        <FeatureSection features={featureCards} />
        <StravaLeaderboard {...stravaMock} />
        <JoinBanner {...joinBannerMock} />
      </main>
      <Footer {...footerMock} />
    </div>
  )
}

export default App
