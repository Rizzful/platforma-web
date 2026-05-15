import DocBanner from './components/DocBanner'
import Nav from './components/Nav'
import Hero from './components/Hero'
import DividerDots from './components/DividerDots'
import About from './components/About'
import Pillars from './components/Pillars'
import BigStats from './components/BigStats'
import WorkingGroups from './components/WorkingGroups'
import Schedule from './components/Schedule'
import People from './components/People'
import Quote from './components/Quote'
import Glossary from './components/Glossary'
import JoinCTA from './components/JoinCTA'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <DocBanner />
      <Nav />
      <div className="pinstripe-fixed" aria-hidden="true" />
      <main id="top">
        <Hero />
        <DividerDots />
        <About />
        <Pillars />
        <BigStats />
        <WorkingGroups />
        <Schedule />
        <People />
        <Quote />
        <Glossary />
        <JoinCTA />
      </main>
      <Footer />
    </>
  )
}
