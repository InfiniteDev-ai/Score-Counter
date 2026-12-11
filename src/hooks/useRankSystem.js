import { useEffect, useState } from 'react';
import { CYCLE_DURATION_MS, RANK_TIERS } from '../data/snookerConfig';

const STORAGE_KEY = 'snooker_rank_state_v1';

function loadInitialRankState() {
  const now = Date.now();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        rankClicks: 0,
        cycleStartAt: now,
        selectedRankId: null,
        autoRankTheme: true,
        upgradedThisCycle: false,
      };
    }
    const parsed = JSON.parse(raw);
    const savedCycleStart =
      typeof parsed.cycleStartAt === 'number' ? parsed.cycleStartAt : now;
    const elapsed = now - savedCycleStart;
    if (elapsed >= CYCLE_DURATION_MS) {
      const cyclesPassed = Math.floor(elapsed / CYCLE_DURATION_MS);
      return {
        rankClicks: 0,
        cycleStartAt: savedCycleStart + cyclesPassed * CYCLE_DURATION_MS,
        selectedRankId: parsed.selectedRankId || null,
        autoRankTheme:
          typeof parsed.autoRankTheme === 'boolean' ? parsed.autoRankTheme : true,
        upgradedThisCycle: false,
      };
    }
    return {
      rankClicks: typeof parsed.rankClicks === 'number' ? parsed.rankClicks : 0,
      cycleStartAt: savedCycleStart,
      selectedRankId: parsed.selectedRankId || null,
      autoRankTheme:
        typeof parsed.autoRankTheme === 'boolean' ? parsed.autoRankTheme : true,
      upgradedThisCycle: parsed.upgradedThisCycle === true,
    };
  } catch {
    return {
      rankClicks: 0,
      cycleStartAt: now,
      selectedRankId: null,
      autoRankTheme: true,
      upgradedThisCycle: false,
    };
  }
}

export function useRankSystem() {
  const [rankState, setRankState] = useState(loadInitialRankState);
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(rankState));
    } catch {
      // Ignore storage quota errors
    }
  }, [rankState]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      const current = Date.now();
      setNowMs(current);
      setRankState((prev) => {
        if (current - prev.cycleStartAt >= CYCLE_DURATION_MS) {
          const cyclesPassed = Math.floor(
            (current - prev.cycleStartAt) / CYCLE_DURATION_MS
          );
          return {
            ...prev,
            rankClicks: 0,
            cycleStartAt: prev.cycleStartAt + cyclesPassed * CYCLE_DURATION_MS,
            upgradedThisCycle: false,
          };
        }
        return prev;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  const earnedRankIndex = (() => {
    let idx = 0;
    for (let i = 0; i < RANK_TIERS.length; i += 1) {
      if (rankState.rankClicks >= RANK_TIERS[i].minClicks) {
        idx = i;
      }
    }
    return idx;
  })();

  const earnedRank = RANK_TIERS[earnedRankIndex];
  const nextRank =
    earnedRankIndex < RANK_TIERS.length - 1
      ? RANK_TIERS[earnedRankIndex + 1]
      : null;

  const activeRank = (() => {
    if (!rankState.autoRankTheme && rankState.selectedRankId) {
      const found = RANK_TIERS.find((r) => r.id === rankState.selectedRankId);
      if (found) return found;
    }
    return earnedRank;
  })();

  const msRemainingInCycle = Math.max(
    0,
    CYCLE_DURATION_MS - (nowMs - rankState.cycleStartAt)
  );

  function clickUpgradeButton() {
    setRankState((prev) => {
      if (prev.upgradedThisCycle) return prev;
      return {
        ...prev,
        rankClicks: prev.rankClicks + 1,
        upgradedThisCycle: true,
      };
    });
  }

  function jumpToNextRank() {
    setRankState((prev) => {
      let currentIdx = 0;
      for (let i = 0; i < RANK_TIERS.length; i += 1) {
        if (prev.rankClicks >= RANK_TIERS[i].minClicks) currentIdx = i;
      }
      if (currentIdx < RANK_TIERS.length - 1) {
        return {
          ...prev,
          rankClicks: RANK_TIERS[currentIdx + 1].minClicks,
          autoRankTheme: true,
          selectedRankId: null,
        };
      }
      return {
        ...prev,
        rankClicks: 0,
        cycleStartAt: Date.now(),
        autoRankTheme: true,
        selectedRankId: null,
        upgradedThisCycle: false,
      };
    });
  }

  function simulateNext24Hours() {
    setRankState((prev) => ({
      ...prev,
      rankClicks: 0,
      cycleStartAt: Date.now(),
      upgradedThisCycle: false,
    }));
  }

  function setAutoRankTheme(enabled) {
    setRankState((prev) => ({
      ...prev,
      autoRankTheme: enabled,
      selectedRankId: enabled ? null : prev.selectedRankId || earnedRank.id,
    }));
  }

  function selectRankTheme(rankId) {
    setRankState((prev) => ({
      ...prev,
      autoRankTheme: false,
      selectedRankId: rankId,
    }));
  }

  function resetRankProgress() {
    setRankState({
      rankClicks: 0,
      cycleStartAt: Date.now(),
      selectedRankId: null,
      autoRankTheme: true,
      upgradedThisCycle: false,
    });
  }

  return {
    rankClicks: rankState.rankClicks,
    upgradedThisCycle: rankState.upgradedThisCycle,
    earnedRank,
    nextRank,
    activeRank,
    autoRankTheme: rankState.autoRankTheme,
    msRemainingInCycle,
    clickUpgradeButton,
    jumpToNextRank,
    simulateNext24Hours,
    setAutoRankTheme,
    selectRankTheme,
    resetRankProgress,
  };
}
