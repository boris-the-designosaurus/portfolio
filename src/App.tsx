import { BrowserRouter, Routes, Route, Navigate } from 'react-router'
import { NewHomePageDraft } from './app/pages/NewHomePageDraft'
import { TeamYouDraftPage } from './app/pages/TeamYouDraftPage'
import { OntraportSelfSchedulingPage } from './app/pages/OntraportSelfSchedulingPage'
import { OntraportInboxPage } from './app/pages/OntraportInboxPage'
import { LocalLegendsPage } from './app/pages/LocalLegendsPage'
import { AboutPage } from './app/pages/AboutPage'
import { MoreWorkPage } from './app/pages/MoreWorkPage'
import { GoogleAnalyticsPageTracker } from './app/components/GoogleAnalyticsPageTracker'

export default function App() {
  return (
    <BrowserRouter>
      <GoogleAnalyticsPageTracker />
      <Routes>
        <Route path="/" element={<NewHomePageDraft />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/more-work" element={<MoreWorkPage />} />
        <Route path="/draft" element={<Navigate to="/" replace />} />
        <Route path="/teamyou" element={<TeamYouDraftPage />} />
        <Route path="/draft/teamyou" element={<Navigate to="/teamyou" replace />} />
        <Route path="/self-scheduling" element={<OntraportSelfSchedulingPage />} />
        <Route path="/draft/self-scheduling" element={<OntraportSelfSchedulingPage />} />
        <Route path="/inbox" element={<OntraportInboxPage />} />
        <Route path="/draft/inbox" element={<OntraportInboxPage />} />
        <Route path="/local-legends" element={<LocalLegendsPage />} />
      </Routes>
    </BrowserRouter>
  )
}