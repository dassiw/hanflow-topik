import { useState } from 'react';
import { AppGuideModal } from './components/common/AppGuideModal';
import { AppShell } from './components/common/AppShell';
import { FlashcardTab } from './components/flashcards/FlashcardTab';
import { LearningTab } from './components/learning/LearningTab';
import { PracticeTab } from './components/practice/PracticeTab';
import { SettingsTab } from './components/settings/SettingsTab';
import { AppStateProvider } from './context/AppStateContext';
import type { AppTab } from './types';

const GUIDE_SEEN_KEY = 'hanflow_guide_seen_v1';

function MainApp() {
  const [activeTab, setActiveTab] = useState<AppTab>('practice');
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [showOnboardingGuide, setShowOnboardingGuide] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.localStorage.getItem(GUIDE_SEEN_KEY) !== '1';
    } catch {
      return false;
    }
  });

  const handleSelectTab = (tab: AppTab) => {
    setActiveTab(tab);
    setIsFullScreen(false);
  };

  const handleCloseGuide = () => {
    setShowOnboardingGuide(false);
    try {
      window.localStorage.setItem(GUIDE_SEEN_KEY, '1');
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <AppShell
      activeTab={activeTab}
      onSelectTab={handleSelectTab}
      hideBottomBar={isFullScreen}
    >
      {activeTab === 'practice' && (
        <PracticeTab onFullScreenChange={setIsFullScreen} />
      )}
      {activeTab === 'flashcard' && (
        <FlashcardTab onFullScreenChange={setIsFullScreen} />
      )}
      {activeTab === 'learning' && (
        <LearningTab onFullScreenChange={setIsFullScreen} />
      )}
      {activeTab === 'settings' && <SettingsTab />}

      {showOnboardingGuide && <AppGuideModal onClose={handleCloseGuide} />}
    </AppShell>
  );
}

export function App() {
  return (
    <AppStateProvider>
      <MainApp />
    </AppStateProvider>
  );
}

export default App;
