import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  DEFAULT_SPECIAL_WORDS,
  INITIAL_PLAYERS,
  PLAYER_COLOR_PALETTE,
  RANK_TIERS,
} from './data/snookerConfig';
import { useRankSystem } from './hooks/useRankSystem';
import { usePersistentState } from './hooks/usePersistentState';
import { findMatchedSpecialWord, shadeHex } from './utils/playerHelpers';
import {
  ChevronDownIcon,
  CountersNavIcon,
  DotsVerticalIcon,
  HistoryIcon,
  PlusIcon,
  RankNavIcon,
  SettingsNavIcon,
  TimerNavIcon,
} from './components/Icons';
import { RankFlyingBackground } from './components/RankFlyingBackground';
import { PlayerCounterCard } from './components/PlayerCounterCard';
import { ScoreKeypadModal } from './components/ScoreKeypadModal';
import { PlayerFormModal } from './components/PlayerFormModal';
import { RankView } from './components/RankView';
import { TimerView } from './components/TimerView';
import { SettingsView } from './components/SettingsView';
import { IntroModal } from './components/IntroModal';
import { RankUpCelebration } from './components/RankUpCelebration';
import { AdSlot, ADS_ENABLED } from './components/AdSlot';

const INTRO_HIDDEN_KEY = 'snooker_intro_hidden_v1';

export function App() {
  const [activeTab, setActiveTab] = useState('counters');
  const [frameNumber, setFrameNumber] = usePersistentState('snooker_frame_v1', 1);
  const [players, setPlayers] = usePersistentState(
    'snooker_players_v1',
    INITIAL_PLAYERS
  );
  const [history, setHistory] = usePersistentState('snooker_history_v1', []);
  const [specialWords, setSpecialWords] = usePersistentState(
    'snooker_special_words_v1',
    DEFAULT_SPECIAL_WORDS
  );

  const [keypadPlayerId, setKeypadPlayerId] = useState(null);
  const [formModalState, setFormModalState] = useState({ mode: null, playerId: null });
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [showMenuModal, setShowMenuModal] = useState(false);
  const [showIntro, setShowIntro] = useState(() => {
    try {
      return window.localStorage.getItem(INTRO_HIDDEN_KEY) !== '1';
    } catch {
      return true;
    }
  });
  const [celebrateRank, setCelebrateRank] = useState(null);

  const {
    rankClicks,
    upgradedThisCycle,
    earnedRank,
    nextRank,
    activeRank,
    autoRankTheme,
    msRemainingInCycle,
    clickUpgradeButton,
    jumpToNextRank,
    simulateNext24Hours,
    setAutoRankTheme,
    selectRankTheme,
    resetRankProgress,
  } = useRankSystem();

  const earnedRankIndex = useMemo(
    () => RANK_TIERS.findIndex((rank) => rank.id === earnedRank.id),
    [earnedRank.id]
  );
  const previousEarnedRankIndex = useRef(earnedRankIndex);

  useEffect(() => {
    if (
      previousEarnedRankIndex.current !== -1 &&
      earnedRankIndex > previousEarnedRankIndex.current
    ) {
      setCelebrateRank(earnedRank);
    }
    previousEarnedRankIndex.current = earnedRankIndex;
  }, [earnedRankIndex, earnedRank]);

  const pageBackground = useMemo(
    () =>
      `radial-gradient(120% 100% at 50% -10%, ${shadeHex(
        activeRank.appBg,
        30
      )} 0%, ${activeRank.appBg} 48%, ${shadeHex(
        activeRank.appBg,
        -25
      )} 100%)`,
    [activeRank.appBg]
  );

  const isCompactCards = players.length >= 3;
  const isDenseCards = players.length > 4;
  const isTinyCards = players.length > 6;

  const totalSum = useMemo(
    () => players.reduce((sum, p) => sum + p.score, 0),
    [players]
  );

  const keypadPlayer = useMemo(
    () => players.find((p) => p.id === keypadPlayerId) || null,
    [players, keypadPlayerId]
  );

  const editingPlayer = useMemo(
    () => players.find((p) => p.id === formModalState.playerId) || null,
    [players, formModalState.playerId]
  );

  function recordSnapshot(label) {
    setHistory((prev) => [
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        label,
        frameNumber,
        players: players.map((p) => ({ ...p })),
      },
      ...prev.slice(0, 29),
    ]);
  }

  function applyScoreDelta(playerId, delta) {
    const target = players.find((p) => p.id === playerId);
    if (!target) return;
    recordSnapshot(`${target.name} ${delta >= 0 ? `+${delta}` : delta}`);
    setPlayers((prev) =>
      prev.map((p) => {
        if (p.id !== playerId) return p;
        const nextScore = p.score + delta;
        const nextBreak = delta > 0 ? p.currentBreak + delta : 0;
        const nextHigh = Math.max(p.highestBreak, nextBreak);
        return {
          ...p,
          score: nextScore,
          currentBreak: nextBreak,
          highestBreak: nextHigh,
        };
      })
    );
  }

  function handleResetPlayer(playerId) {
    const target = players.find((p) => p.id === playerId);
    if (!target) return;
    recordSnapshot(`Reset ${target.name}`);
    setPlayers((prev) =>
      prev.map((p) =>
        p.id === playerId ? { ...p, score: 0, currentBreak: 0 } : p
      )
    );
  }

  function handleAddPlayer({ name, colorIndex, customColor }) {
    recordSnapshot(`Added ${name}`);
    const chosenIndex =
      typeof colorIndex === 'number'
        ? colorIndex
        : Math.floor(Math.random() * PLAYER_COLOR_PALETTE.length);
    setPlayers((prev) => [
      ...prev,
      {
        id: `player-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        name,
        score: 0,
        currentBreak: 0,
        highestBreak: 0,
        colorIndex: chosenIndex,
        customColor: customColor || null,
      },
    ]);
  }

  function handleSaveEdit(playerId, { name, colorIndex, customColor }) {
    recordSnapshot(`Edited ${name}`);
    setPlayers((prev) =>
      prev.map((p) =>
        p.id === playerId ? { ...p, name, colorIndex, customColor } : p
      )
    );
  }

  function handleDeletePlayer(playerId) {
    const target = players.find((p) => p.id === playerId);
    if (!target) return;
    recordSnapshot(`Deleted ${target.name}`);
    setPlayers((prev) => prev.filter((p) => p.id !== playerId));
  }

  function handleUndo() {
    if (history.length === 0) return;
    const [latest, ...rest] = history;
    setPlayers(latest.players);
    setFrameNumber(latest.frameNumber);
    setHistory(rest);
  }

  function handleResetAllScores() {
    recordSnapshot('Reset all scores');
    setPlayers((prev) =>
      prev.map((p) => ({ ...p, score: 0, currentBreak: 0 }))
    );
    setShowMenuModal(false);
  }

  function handleStartNextFrame() {
    recordSnapshot(`Frame ${frameNumber} → ${frameNumber + 1}`);
    setFrameNumber((f) => f + 1);
    setPlayers((prev) =>
      prev.map((p) => ({ ...p, score: 0, currentBreak: 0 }))
    );
    setShowMenuModal(false);
  }

  function handleAddSpecialWord(word) {
    setSpecialWords((prev) => (prev.includes(word) ? prev : [...prev, word]));
  }

  function handleRemoveSpecialWord(word) {
    setSpecialWords((prev) => prev.filter((w) => w !== word));
  }

  function handleCloseIntro(remember) {
    if (remember) {
      try {
        window.localStorage.setItem(INTRO_HIDDEN_KEY, '1');
      } catch {
        // Ignore storage errors
      }
    }
    setShowIntro(false);
  }

  function handleShowIntroAgain() {
    try {
      window.localStorage.removeItem(INTRO_HIDDEN_KEY);
    } catch {
      // Ignore storage errors
    }
    setShowIntro(true);
  }

  return (
    <div
      style={{ background: pageBackground }}
      className="h-[100dvh] overflow-hidden text-white relative transition-colors duration-500 flex flex-col game-shell"
    >
      <RankFlyingBackground rankId={activeRank.id} />

      <header
        style={{
          backgroundColor: activeRank.headerBg,
          borderColor: activeRank.surfaceBorder,
        }}
        className="sticky top-0 z-20 border-b backdrop-blur-xs game-header pt-[env(safe-area-inset-top)]"
      >
        <div className="max-w-xl mx-auto px-3.5 py-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('rank')}
              style={{
                backgroundColor: activeRank.badgeBg,
                color: activeRank.badgeText,
              }}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-bold border border-white/10 juicy-chip"
            >
              <span>{activeRank.name}</span>
              <ChevronDownIcon className="w-3.5 h-3.5" />
            </button>
            <span className="text-xs opacity-65 font-medium bg-white/10 px-2 py-1 rounded-lg">
              F{frameNumber}
            </span>
          </div>

          <div className="text-center leading-tight bg-white/10 rounded-xl px-3 py-1 juicy-chip">
            <div className="text-base font-bold tabular-nums">{totalSum}</div>
            <div className="text-[11px] opacity-65">Sum</div>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setFormModalState({ mode: 'add', playerId: null })}
              aria-label="Add player"
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 active:scale-95 transition juicy-chip"
            >
              <PlusIcon className="w-6 h-6" />
            </button>
            <button
              type="button"
              onClick={() => setShowHistoryModal(true)}
              aria-label="Score history"
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 active:scale-95 transition juicy-chip"
            >
              <HistoryIcon className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setShowMenuModal(true)}
              aria-label="More options"
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 active:scale-95 transition juicy-chip"
            >
              <DotsVerticalIcon className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <main
        className={`relative z-10 flex-1 min-h-0 overflow-y-auto flex flex-col max-w-xl w-full mx-auto px-3.5 pt-3.5 ${
          ADS_ENABLED ? 'pb-44' : 'pb-24'
        }`}
      >
        {activeTab === 'counters' && (
          <div
            className={players.length ? 'grid gap-2.5 flex-1 min-h-0' : 'space-y-3.5'}
            style={
              players.length
                ? { gridTemplateRows: `repeat(${players.length}, minmax(0, 1fr))` }
                : undefined
            }
          >
            {players.map((player) => {
              const matchedWord = findMatchedSpecialWord(player.name, specialWords);
              return (
                <PlayerCounterCard
                  key={player.id}
                  player={player}
                  matchedSpecialWord={matchedWord}
                  activeRank={activeRank}
                  compact={isCompactCards}
                  dense={isDenseCards}
                  tiny={isTinyCards}
                  onDelta={applyScoreDelta}
                  onResetPlayer={handleResetPlayer}
                  onOpenEdit={(id) =>
                    setFormModalState({ mode: 'edit', playerId: id })
                  }
                  onOpenKeypad={(id) => setKeypadPlayerId(id)}
                />
              );
            })}

            {players.length === 0 && (
              <div
                style={{
                  backgroundColor: activeRank.surfaceBg,
                  borderColor: activeRank.surfaceBorder,
                }}
                className="rounded-3xl border p-8 text-center space-y-3 juicy"
              >
                <p className="font-semibold">No players yet</p>
                <p className="text-xs opacity-70">
                  Tap the + button at the top to add a snooker player.
                </p>
                <button
                  type="button"
                  onClick={() => setFormModalState({ mode: 'add', playerId: null })}
                  style={{
                    backgroundColor: activeRank.accentBg,
                    color: activeRank.accentText,
                  }}
                  className="px-4 py-2.5 rounded-2xl text-sm font-bold juicy-btn"
                >
                  + Add Player
                </button>
              </div>
            )}
          </div>
        )}

        {activeTab === 'rank' && (
          <RankView
            rankClicks={rankClicks}
            upgradedThisCycle={upgradedThisCycle}
            earnedRank={earnedRank}
            nextRank={nextRank}
            activeRank={activeRank}
            autoRankTheme={autoRankTheme}
            msRemainingInCycle={msRemainingInCycle}
            onUpgradeClick={clickUpgradeButton}
            onJumpNextRank={jumpToNextRank}
            onToggleAutoTheme={() => setAutoRankTheme(!autoRankTheme)}
            onSelectRankTheme={selectRankTheme}
          />
        )}

        {activeTab === 'timer' && <TimerView activeRank={activeRank} />}

        {activeTab === 'settings' && (
          <SettingsView
            activeRank={activeRank}
            specialWords={specialWords}
            onAddSpecialWord={handleAddSpecialWord}
            onRemoveSpecialWord={handleRemoveSpecialWord}
            onSimulateNext24Hours={simulateNext24Hours}
            onResetAllScores={handleResetAllScores}
            onResetRankProgress={resetRankProgress}
            onShowIntro={handleShowIntroAgain}
          />
        )}
      </main>

      <nav
        style={{
          backgroundColor: activeRank.navBg,
          borderColor: activeRank.surfaceBorder,
        }}
        className="fixed bottom-0 inset-x-0 z-20 border-t rounded-t-3xl game-nav pb-[env(safe-area-inset-bottom)]"
      >
        {ADS_ENABLED && (
          <div className="max-w-xl mx-auto px-2 pt-1.5">
            <div className="overflow-hidden rounded-lg bg-white/5">
              <AdSlot minHeight={50} />
            </div>
          </div>
        )}
        <div className="max-w-xl mx-auto grid grid-cols-4 px-2 py-1.5">
          {[
            { id: 'counters', label: 'Counters', Icon: CountersNavIcon },
            { id: 'rank', label: 'Rank', Icon: RankNavIcon },
            { id: 'timer', label: 'Timer', Icon: TimerNavIcon },
            { id: 'settings', label: 'Settings', Icon: SettingsNavIcon },
          ].map(({ id, label, Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className="flex flex-col items-center justify-center py-1 rounded-2xl transition active:scale-95"
              >
                <span
                  style={
                    active
                      ? {
                          backgroundColor: activeRank.badgeBg,
                          color: activeRank.badgeText,
                        }
                      : undefined
                  }
                  className={`px-4 py-1 rounded-full transition ${
                    active
                      ? 'font-semibold nav-pill-active'
                      : 'opacity-65 hover:opacity-100'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </span>
                <span
                  className={`text-[11px] mt-0.5 ${
                    active ? 'font-semibold opacity-100' : 'opacity-65'
                  }`}
                >
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      <ScoreKeypadModal
        player={keypadPlayer}
        activeRank={activeRank}
        onClose={() => setKeypadPlayerId(null)}
        onApplyDelta={applyScoreDelta}
      />

      <PlayerFormModal
        mode={formModalState.mode}
        player={editingPlayer}
        activeRank={activeRank}
        specialWords={specialWords}
        onClose={() => setFormModalState({ mode: null, playerId: null })}
        onAddPlayer={handleAddPlayer}
        onSaveEdit={handleSaveEdit}
        onDeletePlayer={handleDeletePlayer}
      />

      {showHistoryModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          onClick={() => setShowHistoryModal(false)}
        >
          <div
            style={{
              backgroundColor: activeRank.surfaceBg,
              borderColor: activeRank.surfaceBorder,
            }}
            className="w-full max-w-md rounded-3xl border p-5 space-y-3 max-h-[80vh] flex flex-col juicy"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-base">History</h3>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={history.length === 0}
                  onClick={handleUndo}
                  className="px-3 py-1 rounded-xl bg-white/15 text-xs font-semibold disabled:opacity-35 juicy-btn"
                >
                  Undo Last
                </button>
                <button
                  type="button"
                  onClick={() => setShowHistoryModal(false)}
                  className="text-xs opacity-75 hover:opacity-100"
                >
                  Close
                </button>
              </div>
            </div>

            <div className="overflow-y-auto space-y-2 pr-1">
              {history.length === 0 ? (
                <p className="text-xs opacity-65 py-6 text-center">
                  No score actions recorded yet.
                </p>
              ) : (
                history.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl bg-black/35 px-3 py-2 text-xs flex items-center justify-between"
                  >
                    <span className="font-medium">{item.label}</span>
                    <span className="opacity-65">Frame {item.frameNumber}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {showMenuModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          onClick={() => setShowMenuModal(false)}
        >
          <div
            style={{
              backgroundColor: activeRank.surfaceBg,
              borderColor: activeRank.surfaceBorder,
            }}
            className="w-full max-w-sm rounded-3xl border p-4 space-y-2 juicy"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-bold text-sm px-2 pb-1">Match Options</h3>
            <button
              type="button"
              onClick={handleStartNextFrame}
              className="w-full py-2.5 px-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-left text-sm font-semibold juicy-btn"
            >
              Start Next Frame (Frame {frameNumber + 1})
            </button>
            <button
              type="button"
              onClick={handleResetAllScores}
              className="w-full py-2.5 px-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-left text-sm font-semibold juicy-btn"
            >
              Reset All Scores to 0
            </button>
            <button
              type="button"
              onClick={() => {
                setShowMenuModal(false);
                setActiveTab('rank');
              }}
              className="w-full py-2.5 px-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-left text-sm font-semibold juicy-btn"
            >
              Open Rank & Theme Upgrades
            </button>
          </div>
        </div>
      )}

      {showIntro && (
        <IntroModal activeRank={activeRank} onClose={handleCloseIntro} />
      )}

      {celebrateRank && (
        <RankUpCelebration
          rank={celebrateRank}
          onClose={() => setCelebrateRank(null)}
        />
      )}
    </div>
  );
}

export default App;
