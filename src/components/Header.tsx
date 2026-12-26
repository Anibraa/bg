import React, { useState } from 'react';
import { Difficulty, Player, GameMode } from '../types/backgammon';
import {
  Volume2,
  VolumeX,
  HelpCircle,
  BarChart3,
  RotateCw,
  Hash,
  Maximize,
  Minimize,
  Lightbulb,
  RotateCcw,
  Play,
  Bot,
  Users,
  Trophy,
  Globe,
  Menu,
  X,
  LogOut,
} from 'lucide-react';

interface HeaderProps {
  difficulty: Difficulty;
  gameMode: GameMode;
  showPointNumbers: boolean;
  isMuted: boolean;
  currentPlayer: Player;
  isHumanTurn: boolean;
  whitePips: number;
  blackPips: number;
  canUndo: boolean;
  canHint: boolean;
  canPass: boolean;
  isFullscreen: boolean;
  isCompactViewport: boolean;
  isNativeFullscreenSupported?: boolean;
  statusMessage?: string;
  player1Name?: string;
  player2Name?: string;
  localScores?: { white: number; black: number };
  onlineRoomId?: string | null;
  onlineRole?: 'white' | 'black' | 'spectator' | null;
  onSelectDifficulty: (d: Difficulty) => void;
  onSelectGameMode: (mode: GameMode) => void;
  onOpenPlayerNames?: () => void;
  onOpenTournament?: () => void;
  onOpenOnlineLobby?: () => void;
  onLeaveOnlineRoom?: () => void;
  onToggleNumbers: () => void;
  onToggleMute: () => void;
  onOpenRules: () => void;
  onOpenStats: () => void;
  onNewGame: () => void;
  onUndo: () => void;
  onHint: () => void;
  onPass: () => void;
  onToggleFullscreen: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  difficulty,
  gameMode,
  showPointNumbers,
  isMuted,
  currentPlayer,
  isHumanTurn,
  whitePips,
  blackPips,
  canUndo,
  canHint,
  canPass,
  isFullscreen,
  isCompactViewport,
  isNativeFullscreenSupported = true,
  player1Name,
  player2Name,
  localScores,
  onlineRoomId,
  onlineRole,
  onSelectDifficulty,
  onSelectGameMode,
  onOpenPlayerNames,
  onOpenTournament,
  onOpenOnlineLobby,
  onLeaveOnlineRoom,
  onToggleNumbers,
  onToggleMute,
  onOpenRules,
  onOpenStats,
  onNewGame,
  onUndo,
  onHint,
  onPass,
  onToggleFullscreen,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const closeMenuAnd = (fn?: () => void) => {
    setIsMobileMenuOpen(false);
    if (fn) fn();
  };

  // Mobile / Compact Menu Modal (scrollable even in short landscape viewports)
  const renderMobileMenu = () => {
    if (!isMobileMenuOpen) return null;

    return (
      <div
        className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-3"
        onClick={() => setIsMobileMenuOpen(false)}
      >
        <div
          className="w-full max-w-md max-h-[88dvh] overflow-y-auto bg-stone-900 border border-stone-700/80 rounded-2xl shadow-2xl p-4 flex flex-col gap-3.5 text-stone-100"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Drawer Header */}
          <div className="flex items-center justify-between border-b border-stone-800 pb-2.5">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-amber-600 to-amber-800 border border-amber-500/40 flex items-center justify-center text-sm">
                🎲
              </div>
              <span className="font-bold text-sm text-stone-100">Backgammon Champion</span>
            </div>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-9 h-9 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 flex items-center justify-center cursor-pointer"
              aria-label="Menü schließen"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Pips & Turn Summary */}
          <div className="flex items-center justify-between bg-stone-950/70 border border-stone-800 rounded-xl px-3 py-2 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-stone-100 border border-stone-400" />
              <span className={currentPlayer === 'white' ? 'font-bold text-amber-300' : 'text-stone-300'}>
                {gameMode === 'vs-computer' ? 'Du' : player1Name || 'Spieler 1'}
              </span>
              <span className="font-mono font-bold text-amber-300 tabular-nums">{whitePips}</span>
            </div>
            <span className="text-stone-600">·</span>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-stone-900 border border-amber-400/80" />
              <span className={currentPlayer === 'black' ? 'font-bold text-amber-300' : 'text-stone-300'}>
                {gameMode === 'vs-computer' ? 'Gegner' : player2Name || 'Spieler 2'}
              </span>
              <span className="font-mono font-bold text-amber-300 tabular-nums">{blackPips}</span>
            </div>
          </div>

          {/* Active Online Match Section */}
          {gameMode === 'online' && onlineRoomId && (
            <div className="bg-emerald-950/35 border border-emerald-500/40 rounded-xl p-3 flex flex-col gap-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-emerald-300 font-semibold">
                  Online-Raum: <span className="font-mono font-black tracking-wider text-emerald-200">{onlineRoomId}</span>
                </span>
                <span className="text-stone-300">
                  {onlineRole === 'white' ? 'Weiß (unten)' : 'Schwarz (oben)'}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {onOpenOnlineLobby && (
                  <button
                    type="button"
                    onClick={() => closeMenuAnd(onOpenOnlineLobby)}
                    className="py-2 px-3 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-100 text-xs font-semibold border border-stone-700 cursor-pointer"
                  >
                    Raum-Code teilen
                  </button>
                )}
                {onLeaveOnlineRoom && (
                  <button
                    type="button"
                    onClick={() => closeMenuAnd(onLeaveOnlineRoom)}
                    className="py-2 px-3 rounded-lg bg-rose-950/90 hover:bg-rose-900 text-rose-200 text-xs font-bold border border-rose-800 flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Spiel beenden</span>
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Game Mode Selection */}
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-medium text-stone-400">Spielmodus</span>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => closeMenuAnd(() => onSelectGameMode('vs-computer'))}
                className={`py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border cursor-pointer transition-colors ${
                  gameMode === 'vs-computer'
                    ? 'bg-amber-500 text-stone-950 border-amber-400 font-bold'
                    : 'bg-stone-800/80 text-stone-300 border-stone-700/80 hover:bg-stone-800'
                }`}
              >
                <Bot className="w-3.5 h-3.5" />
                <span>vs Computer</span>
              </button>
              <button
                type="button"
                onClick={() => closeMenuAnd(() => onSelectGameMode('local-2p'))}
                className={`py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border cursor-pointer transition-colors ${
                  gameMode === 'local-2p'
                    ? 'bg-amber-500 text-stone-950 border-amber-400 font-bold'
                    : 'bg-stone-800/80 text-stone-300 border-stone-700/80 hover:bg-stone-800'
                }`}
              >
                <Users className="w-3.5 h-3.5" />
                <span>2 Spieler</span>
              </button>
              <button
                type="button"
                onClick={() => closeMenuAnd(() => onSelectGameMode('online'))}
                className={`py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border cursor-pointer transition-colors ${
                  gameMode === 'online'
                    ? 'bg-emerald-500 text-stone-950 border-emerald-400 font-bold'
                    : 'bg-stone-800/80 text-stone-300 border-stone-700/80 hover:bg-stone-800'
                }`}
              >
                <Globe className="w-3.5 h-3.5" />
                <span>Online</span>
              </button>
              <button
                type="button"
                onClick={() => closeMenuAnd(() => onSelectGameMode('tournament'))}
                className={`py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border cursor-pointer transition-colors ${
                  gameMode === 'tournament'
                    ? 'bg-amber-500 text-stone-950 border-amber-400 font-bold'
                    : 'bg-stone-800/80 text-stone-300 border-stone-700/80 hover:bg-stone-800'
                }`}
              >
                <Trophy className="w-3.5 h-3.5" />
                <span>Turnier (2+)</span>
              </button>
            </div>
          </div>

          {/* Mode-Specific Options */}
          {gameMode === 'vs-computer' && (
            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-medium text-stone-400">Schwierigkeit</span>
              <div className="grid grid-cols-3 gap-1.5 bg-stone-950/60 p-1 rounded-xl border border-stone-800">
                {(['easy', 'medium', 'hard'] as Difficulty[]).map((level) => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => {
                      onSelectDifficulty(level);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                      difficulty === level
                        ? 'bg-amber-500 text-stone-950 font-bold'
                        : 'text-stone-400 hover:text-stone-200'
                    }`}
                  >
                    {level === 'easy' ? 'Leicht' : level === 'medium' ? 'Mittel' : 'Schwer'}
                  </button>
                ))}
              </div>
            </div>
          )}

          {gameMode === 'local-2p' && onOpenPlayerNames && (
            <button
              type="button"
              onClick={() => closeMenuAnd(onOpenPlayerNames)}
              className="py-2 px-3 rounded-xl bg-stone-800 hover:bg-stone-700 text-amber-300 border border-stone-700 text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer"
            >
              <Users className="w-3.5 h-3.5" />
              <span>
                Spielernamen & Stand {localScores ? `(${localScores.white} : ${localScores.black})` : ''}
              </span>
            </button>
          )}

          {gameMode === 'online' && !onlineRoomId && onOpenOnlineLobby && (
            <button
              type="button"
              onClick={() => closeMenuAnd(onOpenOnlineLobby)}
              className="py-2 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-bold text-xs flex items-center justify-center gap-2 cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>Online-Lobby öffnen</span>
            </button>
          )}

          {gameMode === 'tournament' && onOpenTournament && (
            <button
              type="button"
              onClick={() => closeMenuAnd(onOpenTournament)}
              className="py-2 px-3 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
            >
              <Trophy className="w-3.5 h-3.5" />
              <span>Turniertabelle öffnen</span>
            </button>
          )}

          {/* Quick Actions & Settings */}
          <div className="grid grid-cols-2 gap-1.5 pt-1 border-t border-stone-800">
            <button
              type="button"
              onClick={() => closeMenuAnd(onToggleFullscreen)}
              className="col-span-2 py-2.5 px-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 border border-amber-400 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
            >
              {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
              <span>{isFullscreen ? 'Vollbild beenden' : 'Vollbild aktivieren'}</span>
            </button>

            <button
              type="button"
              onClick={onToggleNumbers}
              className={`py-2 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer ${
                showPointNumbers
                  ? 'bg-amber-500/20 border-amber-500/40 text-amber-300'
                  : 'bg-stone-800 border-stone-700 text-stone-300'
              }`}
            >
              <Hash className="w-3.5 h-3.5" />
              <span>Nummern {showPointNumbers ? 'an' : 'aus'}</span>
            </button>

            <button
              type="button"
              onClick={onToggleMute}
              className={`py-2 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer ${
                !isMuted
                  ? 'bg-amber-500/20 border-amber-500/40 text-amber-300'
                  : 'bg-stone-800 border-stone-700 text-stone-300'
              }`}
            >
              {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              <span>Ton {isMuted ? 'aus' : 'an'}</span>
            </button>

            <button
              type="button"
              onClick={() => closeMenuAnd(onOpenRules)}
              className="py-2 px-3 rounded-xl bg-stone-800 hover:bg-stone-700 border border-stone-700 text-stone-200 text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <HelpCircle className="w-3.5 h-3.5 text-amber-400" />
              <span>Regeln</span>
            </button>

            <button
              type="button"
              onClick={() => closeMenuAnd(onOpenStats)}
              className="py-2 px-3 rounded-xl bg-stone-800 hover:bg-stone-700 border border-stone-700 text-stone-200 text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <BarChart3 className="w-3.5 h-3.5 text-amber-400" />
              <span>Statistik</span>
            </button>

            <button
              type="button"
              onClick={() => closeMenuAnd(onNewGame)}
              className="col-span-2 py-2 px-3 rounded-xl bg-stone-800 hover:bg-stone-700 border border-stone-700 text-amber-300 text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <RotateCw className="w-3.5 h-3.5" />
              <span>Neues Spiel starten</span>
            </button>
          </div>

          {!isNativeFullscreenSupported && (
            <p className="text-[11px] text-stone-400 leading-snug text-center pt-1">
              Tipp für iPhone: Über „Teilen → Zum Home-Bildschirm“ öffnet das Spiel komplett ohne Safari-Adressleiste.
            </p>
          )}
        </div>
      </div>
    );
  };

  // 1) COMPACT / MOBILE FULLSCREEN MODE: Zero top header bar! Float only tiny unobtrusive corner controls so the board fills ~100% height.
  if (isCompactViewport && isFullscreen) {
    return (
      <>
        <div className="fixed floating-fullscreen-controls z-40 flex items-center gap-1 select-none">
          {canPass && (
            <button
              type="button"
              onClick={onPass}
              className="px-2.5 py-1.5 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold rounded-lg shadow-lg text-[11px] flex items-center gap-1 cursor-pointer whitespace-nowrap"
              title="Keine Züge möglich – Zug beenden"
            >
              <Play className="w-3 h-3" />
              <span>Zug beenden</span>
            </button>
          )}

          {canUndo && (
            <button
              type="button"
              onClick={onUndo}
              className="w-8 h-8 rounded-lg bg-stone-900/90 hover:bg-stone-800 text-amber-300 border border-stone-700/90 shadow-lg flex items-center justify-center cursor-pointer backdrop-blur-xs"
              title="Zug rückgängig machen"
              aria-label="Zug zurück"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          )}

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(true)}
            className="w-8 h-8 rounded-lg bg-stone-900/90 hover:bg-stone-800 text-stone-200 border border-stone-700/90 shadow-lg flex items-center justify-center cursor-pointer backdrop-blur-xs"
            title="Menü öffnen"
            aria-label="Menü öffnen"
          >
            <Menu className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onToggleFullscreen}
            className="px-2.5 h-8 rounded-lg border border-amber-400 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold shadow-lg transition-colors cursor-pointer flex items-center gap-1 text-[11px] whitespace-nowrap"
            title="Vollbild beenden (ESC)"
          >
            <Minimize className="w-3.5 h-3.5 text-stone-950 shrink-0" />
            <span>Vollbild beenden</span>
          </button>
        </div>

        {renderMobileMenu()}
      </>
    );
  }

  // 2) COMPACT / MOBILE STANDARD MODE: Single ultra-slim top bar (never wraps, never stacks a second banner!)
  if (isCompactViewport) {
    return (
      <>
        <header className="w-full mx-auto flex items-center justify-between gap-1.5 px-1 py-0.5 shrink-0 select-none min-h-[34px]">
          {/* Left: Compact Pips + Online room badge (if active) */}
          <div className="flex items-center gap-1.5 min-w-0">
            <div className="flex items-center gap-1 bg-stone-900/90 border border-stone-800 rounded-lg px-1.5 py-0.5 text-[11px] shrink-0">
              <div
                className={`flex items-center gap-1 px-1 py-0.5 rounded ${
                  currentPlayer === 'white'
                    ? 'bg-amber-500/20 text-amber-200 font-bold ring-1 ring-amber-500/40'
                    : 'text-stone-300'
                }`}
              >
                <div className="w-2.5 h-2.5 rounded-full bg-stone-100 border border-stone-400 shrink-0" />
                <span className="font-mono font-bold text-amber-300 tabular-nums">{whitePips}</span>
              </div>
              <span className="text-stone-600">/</span>
              <div
                className={`flex items-center gap-1 px-1 py-0.5 rounded ${
                  currentPlayer === 'black'
                    ? 'bg-amber-500/20 text-amber-200 font-bold ring-1 ring-amber-500/40'
                    : 'text-stone-400'
                }`}
              >
                <div className="w-2.5 h-2.5 rounded-full bg-stone-900 border border-amber-400/80 shrink-0" />
                <span className="font-mono font-bold text-amber-300 tabular-nums">{blackPips}</span>
              </div>
            </div>

            {gameMode === 'online' && onlineRoomId && onOpenOnlineLobby && (
              <button
                type="button"
                onClick={onOpenOnlineLobby}
                className="px-1.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] font-bold flex items-center gap-1 cursor-pointer shrink-0 whitespace-nowrap"
                title="Online-Raum öffnen"
              >
                <Globe className="w-3 h-3 shrink-0" />
                <span className="font-mono">{onlineRoomId}</span>
                <span className="hidden sm:inline text-amber-300">
                  · {isHumanTurn ? 'Dein Zug' : 'Gegner'}
                </span>
              </button>
            )}
          </div>

          {/* Center: In-turn actions */}
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={onHint}
              disabled={!canHint}
              className={`h-7 px-2 rounded-lg border text-[11px] font-semibold transition-colors flex items-center gap-1 cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed ${
                canHint
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                  : 'bg-stone-900 border-stone-800 text-stone-500'
              }`}
              title="Tipp anfordern"
              aria-label="Tipp"
            >
              <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden sm:inline">Tipp</span>
            </button>

            <button
              type="button"
              onClick={onUndo}
              disabled={!canUndo}
              className={`h-7 px-2 rounded-lg border text-[11px] font-semibold transition-colors flex items-center gap-1 cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed ${
                canUndo
                  ? 'bg-stone-800 text-stone-200 border-stone-600'
                  : 'bg-stone-900 border-stone-800 text-stone-500'
              }`}
              title="Letzten Zug rückgängig machen"
              aria-label="Zurück"
            >
              <RotateCcw className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden sm:inline">Zurück</span>
            </button>

            {canPass && (
              <button
                type="button"
                onClick={onPass}
                className="h-7 px-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold rounded-lg shadow text-[11px] flex items-center gap-1 cursor-pointer whitespace-nowrap"
                title="Keine Züge möglich – Zug beenden"
              >
                <Play className="w-3 h-3" />
                <span>Zug beenden</span>
              </button>
            )}
          </div>

          {/* Right: Prominent Orange Fullscreen + Menu Button */}
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={onToggleFullscreen}
              className="h-7 px-2 rounded-lg border border-amber-400 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold shadow-sm transition-colors cursor-pointer flex items-center gap-1 text-[11px] whitespace-nowrap"
              title="Vollbild aktivieren"
            >
              <Maximize className="w-3.5 h-3.5 text-stone-950 shrink-0" />
              <span>Vollbild</span>
            </button>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              className="h-7 px-2 rounded-lg bg-stone-900 hover:bg-stone-800 text-stone-200 border border-stone-700 text-[11px] font-semibold flex items-center gap-1 cursor-pointer whitespace-nowrap"
              title="Spielmenü öffnen"
              aria-label="Menü"
            >
              <Menu className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden sm:inline">Menü</span>
            </button>
          </div>
        </header>

        {renderMobileMenu()}
      </>
    );
  }

  // 3) DESKTOP FULL SINGLE-ROW HEADER
  return (
    <header className="w-full max-w-7xl mx-auto flex flex-col gap-1 px-1 sm:px-2 py-0.5 shrink-0 select-none">
      {/* Top Main Navigation Row */}
      <div className="flex items-center justify-between gap-2">
        {/* Left: Brand & Pips Scoreboard */}
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-amber-600 to-amber-800 border border-amber-500/40 flex items-center justify-center shadow-md text-amber-100 text-sm">
            🎲
          </div>
          <h1 className="text-sm font-bold tracking-tight text-stone-100 hidden xl:block leading-tight whitespace-nowrap">
            Backgammon Champion
          </h1>

          {/* Integrated Pips Scoreboard */}
          <div className="flex items-center gap-1 bg-stone-900/90 border border-stone-800 rounded-lg px-2 py-0.5 text-xs">
            {/* White Player */}
            <div
              className={`flex items-center gap-1 px-1.5 py-0.5 rounded transition-all ${
                currentPlayer === 'white'
                  ? 'bg-amber-500/20 text-amber-200 font-bold ring-1 ring-amber-500/40'
                  : 'text-stone-300'
              }`}
              title={gameMode !== 'vs-computer' ? `${player1Name || 'Spieler 1'} (Weiß)` : 'Deine Pips (Augen bis zum Ziel)'}
            >
              <div className="w-2.5 h-2.5 rounded-full bg-stone-100 border border-stone-400 shadow-xs" />
              <span className="max-w-[70px] truncate">
                {gameMode === 'vs-computer' ? 'Du:' : `${player1Name || 'Spieler 1'}:`}
              </span>
              <span className="font-mono font-bold text-amber-300 tabular-nums">{whitePips}</span>
            </div>

            <span className="text-stone-600 font-light">|</span>

            {/* Black Player */}
            <div
              className={`flex items-center gap-1 px-1.5 py-0.5 rounded transition-all ${
                currentPlayer === 'black'
                  ? 'bg-amber-500/20 text-amber-200 font-bold ring-1 ring-amber-500/40'
                  : 'text-stone-400'
              }`}
              title={gameMode !== 'vs-computer' ? `${player2Name || 'Spieler 2'} (Schwarz)` : 'Gegner-Pips (Augen bis zum Ziel)'}
            >
              <div className="w-2.5 h-2.5 rounded-full bg-stone-900 border border-amber-400/80 shadow-xs" />
              <span className="max-w-[70px] truncate">
                {gameMode === 'vs-computer' ? 'Gegner:' : `${player2Name || 'Spieler 2'}:`}
              </span>
              <span className="font-mono font-bold text-amber-300 tabular-nums">{blackPips}</span>
            </div>
          </div>
        </div>

        {/* Center: In-turn Gameplay Actions (Tipp, Zug zurück, Pass) */}
        <div className="flex items-center gap-1">
          <button
            onClick={onHint}
            disabled={!canHint}
            className={`px-2 py-1 rounded-lg border text-xs font-semibold shadow-sm transition-all flex items-center gap-1 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap ${
              canHint
                ? 'bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border-amber-500/40'
                : 'bg-stone-900 border-stone-800 text-stone-500'
            }`}
            title="Tipp anfordern"
          >
            <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
            <span>Tipp</span>
          </button>

          <button
            onClick={onUndo}
            disabled={!canUndo}
            className={`px-2 py-1 rounded-lg border text-xs font-semibold shadow-sm transition-all flex items-center gap-1 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap ${
              canUndo
                ? 'bg-stone-800 hover:bg-stone-700 text-stone-200 border-stone-600'
                : 'bg-stone-900 border-stone-800 text-stone-500'
            }`}
            title="Letzten Teilzug rückgängig machen"
          >
            <RotateCcw className="w-3.5 h-3.5 text-amber-400" />
            <span>Zurück</span>
          </button>

          {canPass && (
            <button
              onClick={onPass}
              className="px-2.5 py-1 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold rounded-lg shadow text-xs flex items-center gap-1 cursor-pointer whitespace-nowrap"
              title="Keine Züge möglich – Zug beenden"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Zug beenden</span>
            </button>
          )}
        </div>

        {/* Right: Modus, Difficulty, Vollbild, Settings, Rules, Stats */}
        <div className="flex items-center gap-1.5">
          {/* Game Mode Selector */}
          <div className="flex items-center bg-stone-900 border border-stone-800 rounded-lg p-0.5 shadow-inner">
            <button
              onClick={() => onSelectGameMode('vs-computer')}
              className={`px-2 py-0.5 text-xs font-semibold rounded-md transition-all cursor-pointer flex items-center gap-1 whitespace-nowrap ${
                gameMode === 'vs-computer'
                  ? 'bg-amber-500 text-stone-950 font-bold shadow-sm'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
              title="Gegen Computer spielen"
            >
              <Bot className="w-3 h-3" />
              <span>vs Computer</span>
            </button>
            <button
              onClick={() => onSelectGameMode('local-2p')}
              className={`px-2 py-0.5 text-xs font-semibold rounded-md transition-all cursor-pointer flex items-center gap-1 whitespace-nowrap ${
                gameMode === 'local-2p'
                  ? 'bg-amber-500 text-stone-950 font-bold shadow-sm'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
              title="2 Spieler an einem Gerät"
            >
              <Users className="w-3 h-3" />
              <span>2 Spieler</span>
            </button>
            <button
              onClick={() => onSelectGameMode('online')}
              className={`px-2 py-0.5 text-xs font-semibold rounded-md transition-all cursor-pointer flex items-center gap-1 whitespace-nowrap ${
                gameMode === 'online'
                  ? 'bg-emerald-500 text-stone-950 font-bold shadow-sm'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
              title="Online gegeneinander spielen"
            >
              <Globe className="w-3 h-3" />
              <span>Online</span>
            </button>
            <button
              onClick={() => onSelectGameMode('tournament')}
              className={`px-2 py-0.5 text-xs font-semibold rounded-md transition-all cursor-pointer flex items-center gap-1 whitespace-nowrap ${
                gameMode === 'tournament'
                  ? 'bg-amber-500 text-stone-950 font-bold shadow-sm'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
              title="Turnier & Gruppe (2 bis 8 Spieler mit Tabelle)"
            >
              <Trophy className="w-3 h-3" />
              <span>Turnier (2+)</span>
            </button>
          </div>

          {/* Mode-specific secondary action */}
          {gameMode === 'vs-computer' && (
            <div className="flex items-center bg-stone-900 border border-stone-800 rounded-lg p-0.5 shadow-inner">
              <button
                onClick={() => onSelectDifficulty('easy')}
                className={`px-2 py-0.5 text-xs font-semibold rounded-md transition-all cursor-pointer ${
                  difficulty === 'easy'
                    ? 'bg-amber-500 text-stone-950 shadow-sm'
                    : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                Leicht
              </button>
              <button
                onClick={() => onSelectDifficulty('medium')}
                className={`px-2 py-0.5 text-xs font-semibold rounded-md transition-all cursor-pointer ${
                  difficulty === 'medium'
                    ? 'bg-amber-500 text-stone-950 shadow-sm'
                    : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                Mittel
              </button>
              <button
                onClick={() => onSelectDifficulty('hard')}
                className={`px-2 py-0.5 text-xs font-semibold rounded-md transition-all cursor-pointer ${
                  difficulty === 'hard'
                    ? 'bg-amber-500 text-stone-950 shadow-sm'
                    : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                Schwer
              </button>
            </div>
          )}

          {gameMode === 'local-2p' && onOpenPlayerNames && (
            <button
              onClick={onOpenPlayerNames}
              className="px-2 py-1 bg-stone-900 hover:bg-stone-800 text-amber-300 border border-stone-800 rounded-lg shadow-sm text-xs font-semibold flex items-center gap-1 cursor-pointer transition-all whitespace-nowrap"
              title="Spielernamen & Spielstand anpassen"
            >
              <Users className="w-3 h-3 text-amber-400" />
              <span>
                {localScores ? `${localScores.white} : ${localScores.black}` : 'Namen'}
              </span>
            </button>
          )}

          {gameMode === 'online' && onOpenOnlineLobby && (
            <button
              onClick={onOpenOnlineLobby}
              className={`px-2 py-1 rounded-lg border shadow-sm text-xs font-bold flex items-center gap-1 cursor-pointer transition-all whitespace-nowrap ${
                onlineRoomId
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 hover:bg-emerald-500/30'
                  : 'bg-emerald-500 hover:bg-emerald-400 text-stone-950 border-emerald-400'
              }`}
              title="Online-Raum verwalten, Code ansehen oder beitreten"
            >
              <Globe className="w-3 h-3" />
              <span>{onlineRoomId ? `Raum: ${onlineRoomId}` : 'Lobby'}</span>
            </button>
          )}

          {gameMode === 'tournament' && onOpenTournament && (
            <button
              onClick={onOpenTournament}
              className="px-2 py-1 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 rounded-lg shadow-sm text-xs font-bold flex items-center gap-1 cursor-pointer transition-all whitespace-nowrap"
              title="Turniertabelle & Rangliste ansehen"
            >
              <Trophy className="w-3 h-3 text-amber-400" />
              <span>Tabelle</span>
            </button>
          )}

          {/* Fullscreen / Vollansicht Toggle Button */}
          <button
            onClick={onToggleFullscreen}
            className="px-2.5 py-1 rounded-lg border border-amber-400 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold shadow-sm transition-all cursor-pointer flex items-center gap-1 text-xs active:scale-95 whitespace-nowrap"
            title={
              isFullscreen
                ? 'Vollbild beenden (ESC)'
                : 'Vollbild aktivieren – Browser komplett ausblenden'
            }
          >
            {isFullscreen ? (
              <Minimize className="w-3.5 h-3.5 text-stone-950" />
            ) : (
              <Maximize className="w-3.5 h-3.5 text-stone-950" />
            )}
            <span>{isFullscreen ? 'Vollbild beenden' : 'Vollbild'}</span>
          </button>

          {/* Toggle Point Numbers */}
          <button
            onClick={onToggleNumbers}
            className={`p-1.5 rounded-lg border shadow-sm transition-all cursor-pointer ${
              showPointNumbers
                ? 'bg-amber-500/20 border-amber-500/40 text-amber-300'
                : 'bg-stone-900 border-stone-800 text-stone-400 hover:text-stone-200'
            }`}
            title={showPointNumbers ? 'Nummern ausblenden' : 'Nummern 1-24 einblenden'}
          >
            <Hash className="w-3.5 h-3.5" />
          </button>

          {/* Sound Toggle */}
          <button
            onClick={onToggleMute}
            className={`p-1.5 rounded-lg border shadow-sm transition-all cursor-pointer ${
              !isMuted
                ? 'bg-amber-500/20 border-amber-500/40 text-amber-300'
                : 'bg-stone-900 border-stone-800 text-stone-400 hover:text-stone-200'
            }`}
            title={isMuted ? 'Ton einschalten' : 'Stummschalten'}
          >
            {isMuted ? (
              <VolumeX className="w-3.5 h-3.5" />
            ) : (
              <Volume2 className="w-3.5 h-3.5" />
            )}
          </button>

          {/* Rules Button */}
          <button
            onClick={onOpenRules}
            className="px-2 py-1 bg-stone-900 hover:bg-stone-800 text-stone-300 border border-stone-800 rounded-lg shadow-sm text-xs font-semibold transition-all flex items-center gap-1 cursor-pointer whitespace-nowrap"
            title="Regeln ansehen"
          >
            <HelpCircle className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden xl:inline">Regeln</span>
          </button>

          {/* Statistics Button */}
          <button
            onClick={onOpenStats}
            className="p-1.5 bg-stone-900 hover:bg-stone-800 text-stone-300 border border-stone-800 rounded-lg shadow-sm transition-all cursor-pointer"
            title="Statistik ansehen"
          >
            <BarChart3 className="w-3.5 h-3.5" />
          </button>

          {/* New Game Button */}
          <button
            onClick={onNewGame}
            className="px-2 py-1 bg-stone-800 hover:bg-stone-700 text-amber-300 hover:text-amber-200 border border-stone-700 rounded-lg shadow-sm text-xs font-semibold transition-all flex items-center gap-1 cursor-pointer whitespace-nowrap"
            title="Neues Spiel starten"
          >
            <RotateCw className="w-3 h-3" />
            <span>Neu</span>
          </button>
        </div>
      </div>
    </header>
  );
};
