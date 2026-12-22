import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import { AnalyzingPage } from './pages/AnalyzingPage'
import { DashboardPage } from './pages/DashboardPage'
import { LandingPage } from './pages/LandingPage'
import { MistakeMemoryPage } from './pages/MistakeMemoryPage'
import { PracticeHubPage } from './pages/PracticeHubPage'
import { RecordingPage } from './pages/RecordingPage'
import { ResultsPage } from './pages/ResultsPage'
import { SettingsPage } from './pages/SettingsPage'

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />

        <Route
          path="/practice"
          element={
            <AppShell>
              <PracticeHubPage />
            </AppShell>
          }
        />
        <Route
          path="/record"
          element={
            <AppShell>
              <RecordingPage />
            </AppShell>
          }
        />
        <Route
          path="/analyzing"
          element={
            <AppShell>
              <AnalyzingPage />
            </AppShell>
          }
        />
        <Route
          path="/results"
          element={
            <AppShell>
              <ResultsPage />
            </AppShell>
          }
        />
        <Route
          path="/results/:id"
          element={
            <AppShell>
              <ResultsPage />
            </AppShell>
          }
        />
        <Route
          path="/dashboard"
          element={
            <AppShell>
              <DashboardPage />
            </AppShell>
          }
        />
        <Route
          path="/mistakes"
          element={
            <AppShell>
              <MistakeMemoryPage />
            </AppShell>
          }
        />
        <Route
          path="/settings"
          element={
            <AppShell>
              <SettingsPage />
            </AppShell>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
