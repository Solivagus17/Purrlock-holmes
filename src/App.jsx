import React, { useState } from 'react';
import { getSeriesById, getEpisodeById, getNextEpisode } from './data/index.js';
import { getAgeBand } from './config/ageBands.js';
import { useGameState } from './hooks/useGameState.js';
import { useTTS } from './hooks/useTTS.js';
import TopBar from './components/TopBar.jsx';
import SettingsModal from './components/SettingsModal.jsx';
import Splash from './components/screens/Splash.jsx';
import SeriesSelect from './components/screens/SeriesSelect.jsx';
import EpisodeSelect from './components/screens/EpisodeSelect.jsx';
import Intro from './components/screens/Intro.jsx';
import Game from './components/screens/Game.jsx';
import Win from './components/screens/Win.jsx';

export default function App() {
  const { state, dispatch, totalStars, isEpisodeUnlocked } = useGameState();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [settingsTab, setSettingsTab] = useState('voice');
  const [, setGroqRevision] = useState(0);

  const currentSeries = getSeriesById(state.seriesId);
  const currentEpisode = getEpisodeById(state.seriesId, state.episodeId);
  const ageBand = getAgeBand(state.seriesId);
  const hasNextEpisode = Boolean(getNextEpisode(state.seriesId, state.episodeId));

  const tts = useTTS({
    muted: state.muted,
    rate: ageBand.ttsRate,
    pitch: ageBand.ttsPitch,
  });

  const openSettings = (tab = 'voice') => {
    setSettingsTab(tab);
    setSettingsOpen(true);
  };

  return (
    <div className={`min-h-screen ${state.screen === 'Splash' ? '' : ageBand.theme.pageBg}`}>
      {state.screen === 'Splash' ? (
        <Splash
          onPlay={() => dispatch({ type: 'GO_SCREEN', screen: 'SeriesSelect' })}
          onOpenSetup={() => openSettings('groq')}
          onOpenVoice={() => openSettings('voice')}
          groqConnected={tts.groqConfigured}
        />
      ) : (
        <>
          <TopBar
            screen={state.screen}
            seriesTitle={currentSeries.title}
            caseTitle={currentEpisode.caseTitle}
            showBack
            onBack={() => {
              tts.stop();
              dispatch({ type: 'GO_BACK' });
            }}
            onGoHome={() => {
              tts.stop();
              dispatch({ type: 'GO_SCREEN', screen: 'SeriesSelect' });
            }}
            onGoSeries={() => {
              tts.stop();
              dispatch({ type: 'GO_SCREEN', screen: 'EpisodeSelect' });
            }}
            muted={state.muted}
            onToggleMute={() => dispatch({ type: 'TOGGLE_MUTE' })}
            onOpenSettings={() => openSettings('voice')}
            totalStars={totalStars}
            groqConnected={tts.groqConfigured}
          />

          {state.screen === 'SeriesSelect' && (
            <SeriesSelect
              starsByEpisode={state.starsByEpisode}
              totalStars={totalStars}
              onSelectSeries={(seriesId) =>
                dispatch({ type: 'SELECT_SERIES', seriesId })
              }
              onResetAll={() => {
                tts.stop();
                dispatch({ type: 'RESET_ALL_PROGRESS' });
              }}
            />
          )}

          {state.screen === 'EpisodeSelect' && (
            <EpisodeSelect
              series={currentSeries}
              starsByEpisode={state.starsByEpisode}
              isEpisodeUnlocked={isEpisodeUnlocked}
              onStartEpisode={(episodeId) =>
                dispatch({ type: 'START_EPISODE_INTRO', episodeId })
              }
            />
          )}

          {state.screen === 'Intro' && (
            <Intro
              episode={currentEpisode}
              ageBand={ageBand}
              tts={tts}
              onStartGame={() => dispatch({ type: 'ENTER_GAME' })}
            />
          )}

          {state.screen === 'Game' && (
            <Game
              state={state}
              dispatch={dispatch}
              episode={currentEpisode}
              ageBand={ageBand}
              tts={tts}
              onOpenIntro={() =>
                dispatch({ type: 'GO_SCREEN', screen: 'Intro' })
              }
              onOpenSettings={() => openSettings('voice')}
            />
          )}

          {state.screen === 'Win' && (
            <Win
              episode={currentEpisode}
              starsEarned={state.lastEarnedStars || 3}
              hasNextEpisode={hasNextEpisode}
              tts={tts}
              onNextEpisode={() => dispatch({ type: 'PLAY_NEXT_EPISODE' })}
              onReplayCase={() =>
                dispatch({ type: 'START_EPISODE_INTRO', episodeId: currentEpisode.id })
              }
              onBackToEpisodes={() =>
                dispatch({ type: 'GO_SCREEN', screen: 'EpisodeSelect' })
              }
            />
          )}
        </>
      )}

      <SettingsModal
        open={settingsOpen}
        initialTab={settingsTab}
        onClose={() => setSettingsOpen(false)}
        tts={tts}
        totalStars={totalStars}
        onResetAll={() => {
          tts.stop();
          dispatch({ type: 'RESET_ALL_PROGRESS' });
        }}
        onGroqKeyChange={() => setGroqRevision((n) => n + 1)}
        currentSuspectId={
          state.screen === 'Game' || state.screen === 'Win'
            ? currentEpisode.suspectId
            : 'narrator'
        }
      />
    </div>
  );
}
