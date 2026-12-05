import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { DraggablePanel } from '../ui/DraggablePanel';
import { stepDelayMs } from '../canvas/ui/algorithmTiming';
import type { Theme } from '../theme';
import type { ArrowData, BlockData } from '../canvas/types';
import { IO_LEVEL_IDS, LEVELS } from './levels';
import type { Frame } from './types';
import { compileFlowchart, isEndBlock, statementForBlock } from './flowchart';
import { isDoorAt, boxAt, signAt, stepStatement } from './types';
import { t, type LanguageCode } from '../canvas/ui/i18n';

type Props = {
  theme: Theme;
  language: LanguageCode;
  blocks: BlockData[];
  arrows: ArrowData[];
  /** Incremented by the algorithm panel's Run button to arm the game. */
  runSignal?: number;
  /** Set by the diagram animation each time a block activates (issue #40). */
  blockSignal?: { seq: number; blockId: string } | null;
  /** Starts the canvas diagram animation (issue #33); called on button Run only. */
  onRunDiagram?: () => void;
  /** Issue #160: stops the canvas diagram animation; called on button Stop. */
  onStopDiagram?: () => void;
  /** Issue #142 (fix): paused=true stops the diagram animation at the input
   * block until the password is submitted; paused=false resumes it. */
  onAwaitInput?: (paused: boolean) => void;
  /** Diagram animation speed (1-10, new #109 scale); drives the robot's movement speed (#40). */
  speed?: number;
};

export function GamePanel({
  theme,
  language,
  blocks,
  arrows,
  runSignal = 0,
  blockSignal = null,
  onRunDiagram,
  onStopDiagram,
  onAwaitInput,
  speed = 5,
}: Props) {
  const [levelIndex, setLevelIndex] = useState(0);
  const [frames, setFrames] = useState<Frame[] | null>(null);
  const [frameIndex, setFrameIndex] = useState(0);
  const [status, setStatus] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(true);
  const [highlighted, setHighlighted] = useState(false);
  const [hasRun, setHasRun] = useState(false);
  const [ioText, setIoText] = useState('');
  // Issue #142: while the input block waits for the door password, the
  // Program I/O field is highlighted green.
  const [awaitingPassword, setAwaitingPassword] = useState(false);
  const [ioOutput, setIoOutput] = useState<string[]>([]);
  // Issue #139: levels the user has completed with a successful run are
  // highlighted green on the levels page.
  const [completedLevels, setCompletedLevels] = useState<ReadonlySet<number>>(new Set());
  const lastSignalSeq = useRef(0);
  // Issue #142: current typed text for the sync effect (which does not
  // depend on ioText) and the per-run set of opened doors.
  const ioTextRef = useRef('');
  const syncState = useRef<{ frames: Frame[]; crashed: boolean; openDoors: Set<string> } | null>(
    null,
  );
  const highlightTimer = useRef<number | null>(null);
  // Issue #142 (fix): report the awaiting state so the diagram animation
  // stops at the input block and resumes after the password is submitted.
  const onAwaitInputRef = useRef(onAwaitInput);
  useEffect(() => {
    onAwaitInputRef.current = onAwaitInput;
  }, [onAwaitInput]);
  useEffect(() => {
    onAwaitInputRef.current?.(awaitingPassword);
  }, [awaitingPassword]);

  const level = LEVELS[levelIndex];

  // Issue #117: the Program I/O line only exists on the level page of a
  // level whose task uses input/output — never on the levels menu.
  const levelUsesIo = IO_LEVEL_IDS.has(level.id);
  // Issue #142: door levels ask for the password written in the task text.
  const isDoorLevel = level.password != null && (level.doors ?? []).length > 0;

  // Issue #107 / #181: a short task text above the level graphics. The
  // description now lives in levels.data.yml as a bilingual map, so pick
  // the text for the current UI language, fall back to English if that
  // language is missing on this level, and finally to the generic goal.
  const taskText =
    level.description[language] ??
    level.description.en ??
    t(language, 'game.taskFallback');

  const buttonStyle: CSSProperties = {
    padding: '4px 8px',
    border: `1px solid ${theme.buttonBorder}`,
    borderRadius: 4,
    background: theme.buttonBg,
    backgroundImage: theme.buttonTexture,
    color: theme.buttonText,
    cursor: 'pointer',
    fontSize: 11,
  };

  const reset = useCallback(() => {
    setFrames(null);
    setFrameIndex(0);
    setStatus(null);
    setHighlighted(false);
    setHasRun(false);
    setIoOutput([]);
    setAwaitingPassword(false);
    syncState.current = null;
    lastSignalSeq.current = 0;
    if (highlightTimer.current !== null) {
      window.clearTimeout(highlightTimer.current);
      highlightTimer.current = null;
    }
  }, []);

  const pickLevel = useCallback(
    (index: number) => {
      setLevelIndex(index);
      reset();
      setMenuOpen(false);
    },
    [reset],
  );

  const compiled = useMemo(
    // Issue #155: pass the level's expected input block name so the
    // name-mismatch warning can be shown (the run itself is not blocked).
    // Issue #167: accept the localized variant for the interface language.
    () =>
      compileFlowchart(blocks, arrows, language, {
        inputName: level.inputName,
        inputNames: level.inputNames,
      }),
    [blocks, arrows, language, level],
  );

  const armSync = useCallback(() => {
    reset();
    // Issue #153: compile errors are already shown once in the dedicated
    // flowchart-errors hint after Run — do not duplicate them in the
    // status line.
    if (!compiled.ok) {
      return;
    }
    syncState.current = { frames: [{ ...level.start }], crashed: false, openDoors: new Set() };
    setFrames(syncState.current.frames);
    setFrameIndex(0);
  }, [compiled, level, reset]);

  // Issue #91: the game panel's ▶ Run button works exactly like the
  // algorithm panel's Run button: it starts the diagram animation and arms
  // the game; the robot then moves in sync with the animation, one statement
  // per activated block, and the level pass conditions are checked as the
  // animation runs. The `runSignal` effect arms the game the same way.
  const run = useCallback(() => {
    armSync();
    setHasRun(true);
    onRunDiagram?.();
  }, [armSync, onRunDiagram]);

  // Issue #160: the ■ Stop button stops a stuck run — it clears the game
  // state (same as reset) and stops the diagram animation in the canvas.
  const stop = useCallback(() => {
    reset();
    onStopDiagram?.();
  }, [reset, onStopDiagram]);

  const armSyncRef = useRef(armSync);
  useEffect(() => {
    armSyncRef.current = armSync;
  }, [armSync]);

  useEffect(() => {
    if (runSignal > 0) armSyncRef.current();
  }, [runSignal]);

  // Each activated action block advances the robot by one statement (#40).
  useEffect(() => {
    const sync = syncState.current;
    if (!blockSignal || blockSignal.seq <= lastSignalSeq.current || !sync) return;
    lastSignalSeq.current = blockSignal.seq;
    if (sync.crashed) return;

    const block = blocks.find((b) => b.id === blockSignal.blockId);
    if (!block) return;

    if (isEndBlock(block)) {
      const frame = sync.frames[sync.frames.length - 1];
      const won =
        !sync.crashed &&
        frame.x === level.goal.x &&
        frame.y === level.goal.y;
      setStatus(
        won
          ? t(language, 'game.win')
          : t(language, 'game.tooShort'),
      );
      if (won) {
        setHighlighted(true);
        // Issue #139: a successful run marks the level as completed.
        setCompletedLevels((prev) => new Set(prev).add(levelIndex));
        highlightTimer.current = window.setTimeout(() => {
          highlightTimer.current = null;
          setHighlighted(false);
        }, 3000);
      }
      return;
    }

    const stmt = statementForBlock(block);
    if (!stmt) return;
    const frame = sync.frames[sync.frames.length - 1];
    // Issue #155 (rework 3): a wrongly named input block is only wrong for
    // the level, not broken — the run proceeds through it as usual; the
    // compile-warning hint above already tells the user what to rename.
    // Issue #142: the input block on a door level asks for the password —
    // highlight the Program I/O field green until it is submitted.
    if (stmt.kind === 'inputDir' && isDoorLevel) {
      setAwaitingPassword(true);
      return;
    }
    // Issue #142: a move into a closed door stops the robot at the door
    // square (no crash) and asks for the password; a matching typed text
    // opens the door on the spot.
    if (stmt.kind === 'move' && level.password != null) {
      const d = [
        [0, -1],
        [1, 0],
        [0, 1],
        [-1, 0],
      ][frame.dir];
      const nx = frame.x + d[0];
      const ny = frame.y + d[1];
      if (isDoorAt(level, nx, ny) && !sync.openDoors.has(`${nx},${ny}`)) {
        if (ioTextRef.current.trim().toLowerCase() === level.password.trim().toLowerCase()) {
          sync.openDoors.add(`${nx},${ny}`);
          setAwaitingPassword(false);
        } else {
          setAwaitingPassword(true);
          setStatus(t(language, 'game.doorLocked'));
          return;
        }
      }
    }
    const next = stepStatement(level, frame, stmt, sync.openDoors);
    if (next.crashed) {
      sync.crashed = true;
      setStatus(t(language, 'game.crash'));
      return;
    }
    sync.frames = [...sync.frames, next.frame];
    setFrames(sync.frames);
    setFrameIndex(sync.frames.length - 1);
  }, [blockSignal, blocks, level, levelIndex, speed, language, isDoorLevel]);

  // Issue #142: Enter in the Program I/O field submits the door password:
  // correct opens all doors, wrong reports and keeps them locked.
  const submitPassword = useCallback(() => {
    if (!isDoorLevel || level.password == null) return;
    if (ioTextRef.current.trim().toLowerCase() === level.password.trim().toLowerCase()) {
      const sync = syncState.current;
      if (sync) {
        for (const [dx, dy] of level.doors ?? []) sync.openDoors.add(`${dx},${dy}`);
      }
      setAwaitingPassword(false);
    } else {
      setStatus(t(language, 'game.wrongPassword'));
    }
  }, [isDoorLevel, level, language]);

  const onIoTextChange = useCallback((value: string) => {
    ioTextRef.current = value;
    setIoText(value);
  }, []);

  useEffect(() => {
    return () => {
      if (highlightTimer.current !== null) {
        window.clearTimeout(highlightTimer.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!frames || frameIndex >= frames.length - 1) return;
    const timer = setTimeout(() => setFrameIndex((i) => i + 1), stepDelayMs(speed));
    return () => clearTimeout(timer);
  }, [frames, frameIndex, speed]);

  const current: Frame = frames ? frames[frameIndex] : { ...level.start };
  const solved = status?.startsWith('✔') ?? false;

  const cellPx = 28;

  const board = useMemo(() => {
    const cells: ReactNode[] = [];
    for (let y = 0; y < level.height; y += 1) {
      for (let x = 0; x < level.width; x += 1) {
        const isWall = level.walls.some(([wx, wy]) => wx === x && wy === y);
        const isGoal = level.goal.x === x && level.goal.y === y;
        const hasItem = (level.items ?? []).some(([ix, iy]) => ix === x && iy === y);
        // Issue #142: password doors render as their own square type.
        const isDoor = isDoorAt(level, x, y);
        // Issue #171: signs and boxes render as their own square types.
        const isSign = signAt(level, x, y) != null;
        const isBox = boxAt(level, x, y) != null;
        // Issue #203 sixth pass: gold-plate cells (plain squares, signs
        // and boxes) get the theme's plate texture; flat-colored walls,
        // goals and doors stay untextured so their colors read clearly.
        const isPlate = !isWall && !isGoal && !isDoor;
        cells.push(
          <div
            key={`${x},${y}`}
            style={{
              width: cellPx,
              height: cellPx,
              border: `1px solid ${theme.gridLine}`,
              background: isWall
                ? theme.blockStroke
                : isGoal
                  ? theme.runHighlight
                  : isDoor
                    ? theme.selection
                    : isSign || isBox
                      ? theme.buttonBg
                      : theme.blockFill,
              backgroundImage: isPlate ? theme.blockTexture : undefined,
              color: isGoal || isDoor ? '#ffffff' : theme.blockText,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 16,
              boxSizing: 'border-box',
            }}
          >
            {isGoal ? '⚑' : isDoor ? '🔒' : isSign ? '🪧' : isBox ? '📦' : hasItem ? '◆' : ''}
          </div>,
        );
      }
    }
    return cells;
  }, [level, theme]);

  const arrowByDir = ['▲', '▶', '▼', '◀'][current.dir];

  return (
    <DraggablePanel
      theme={theme}
      initialPosition={{ x: Math.max(10, window.innerWidth - 270), y: 10 }}
      storageKey="diacraft-panel-pos-game"
      center
      fitTwoPanels
    >
      <div
        data-testid="game-panel"
        style={{
          width: 244,
          maxWidth: '100%',
          padding: 8,
          fontFamily: 'inherit',
          color: theme.buttonText,
          userSelect: 'text',
          border: highlighted
            ? `2px solid ${theme.runHighlight}`
            : '2px solid transparent',
          borderRadius: 4,
          boxSizing: 'border-box',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <strong style={{ fontSize: 13, flex: 1 }}>{t(language, 'game.title')}</strong>
          <button type="button" onClick={() => setMenuOpen((o) => !o)} style={buttonStyle}>
            {t(language, 'game.levels')}
          </button>

        {/* Issue #180: the prev/next switchers moved up onto the header
            row, on one line with the Levels button, to its right. They
            belong to the level view only (issue #127/#139). */}
        {!menuOpen && (
          <>
            <button
              type="button"
              onClick={() => pickLevel(levelIndex - 1)}
              disabled={levelIndex === 0}
              data-testid="game-prev-level"
              title={t(language, 'game.prevLevel')}
              style={{ ...buttonStyle, opacity: levelIndex === 0 ? 0.5 : 1 }}
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => pickLevel(levelIndex + 1)}
              disabled={levelIndex === LEVELS.length - 1}
              data-testid="game-next-level"
              title={t(language, 'game.nextLevel')}
              style={{
                ...buttonStyle,
                opacity: levelIndex === LEVELS.length - 1 ? 0.5 : 1,
              }}
            >
              →
            </button>
          </>
        )}
        </div>

        {/* Issue #107 (rework): the levels menu is an exclusive view —
            while it is open, no level content is shown on the same page. */}
        {menuOpen && (
          <div data-testid="game-levels-menu" style={{ marginTop: 8 }}>
            {/* Issue #70: 5x5 numbered levels table — five concept rows.
                Issue #127: every level is offered; the current level's
                button is disabled and highlighted instead of omitted. */}
            {/* Issue #139: a heading above the levels table. */}
            <div data-testid="game-select-level-label" style={{ fontSize: 11, marginBottom: 4 }}>
              {t(language, 'game.selectLevel')}
            </div>
            {/* Issue #171 (rework): rows derive from LEVELS.length so the
                menu also offers the sign/box levels 26-27. */}
            {Array.from({ length: Math.ceil(LEVELS.length / 5) }, (_, row) => (
              <div
                key={row}
                style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginBottom: 4 }}
              >
                {LEVELS.slice(row * 5, row * 5 + 5).map((l, col) => {
                  const index = row * 5 + col;
                  // Issue #139: no "current level" state on the levels
                  // page — any level can be opened. Green highlighting is
                  // reserved for completed levels.
                  const isCompleted = completedLevels.has(index);
                  return (
                    <button
                      key={l.id}
                      type="button"
                      title={l.name[language] ?? l.name.en ?? l.label}
                      onClick={() => pickLevel(index)}
                      data-testid={`game-level-${index + 1}`}
                      aria-current={isCompleted ? 'true' : undefined}
                      style={{
                        ...buttonStyle,
                        flex: '1 1 0',
                        minWidth: 24,
                        textAlign: 'center',
                        ...(isCompleted
                          ? { background: theme.runHighlight, color: '#ffffff' }
                          : {}),
                      }}
                    >
                      {l.label}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        )}

        {/* Issue #130: the redundant hline after the levels menu is
            removed — the header already separates the menu from the
            level view. */}
        {/* Issue #119/#132: the level header line keeps only the
            "Level N" label — the result message moved to its own line
            between the level view and the Run button. Rendered also while
            the levels menu is open, like the old status line. */}
        {/* Issue #124: the level header/status line is part of the level
            view — the levels menu is an exclusive view without it. */}
        {!menuOpen && (
        <div style={{ fontSize: 11, marginTop: 6 }}>
          <strong>{level.name[language] ?? level.name.en ?? level.label}</strong>
        </div>
        )}

        {/* Issue #107: short task text above the level graphics. Hidden
            together with the board while the levels menu is open. */}
        {!menuOpen && (
        <>
        <div data-testid="game-task" style={{ fontSize: 11, marginBottom: 4 }}>
          <strong>{t(language, 'game.task')}:</strong> {taskText}
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${level.width}, ${cellPx}px)`,
            width: level.width * cellPx,
            maxWidth: '100%',
            overflowX: 'auto',
            position: 'relative',
          }}
        >
          {board}
          <div
            data-testid="game-robot"
            style={{
              position: 'absolute',
              left: current.x * cellPx,
              top: current.y * cellPx,
              width: cellPx,
              height: cellPx,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 20,
              color: theme.selection,
              transition: `left ${stepDelayMs(speed)}ms, top ${stepDelayMs(speed)}ms`,
              pointerEvents: 'none',
            }}
          >
            {arrowByDir}
          </div>
        </div>

        {/* Issue #117: the Program I/O line sits right after the graphical
            part, and only on I/O task levels. */}
        {levelUsesIo && (
          <div style={{ marginTop: 8 }}>
            {/* Issue #165: the input field sits on its own line below the
                label instead of sharing one flex row with it. */}
            <label
              htmlFor="game-io-input"
              style={{ fontSize: 10, whiteSpace: 'nowrap', display: 'block' }}
            >
              {t(language, 'game.ioTitle')}
            </label>
            <input
              id="game-io-input"
              data-testid="game-io-input"
              type="text"
              value={ioText}
              onChange={(e) => onIoTextChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') submitPassword();
              }}
              style={{
                width: '100%',
                boxSizing: 'border-box',
                marginTop: 2,
                padding: '3px 5px',
                fontSize: 11,
                border: `2px solid ${awaitingPassword ? theme.runHighlight : theme.buttonBorder}`,
                borderRadius: 4,
                background: theme.blockFill,
                color: theme.buttonText,
              }}
            />
            {ioOutput.length > 0 && (
              <div
                data-testid="game-io-output"
                role="log"
                style={{
                  marginTop: 4,
                  fontSize: 10,
                  whiteSpace: 'pre-wrap',
                  fontFamily: 'monospace',
                }}
              >
                {ioOutput.map((line, i) => (
                  <div key={i}>› {line}</div>
                ))}
              </div>
            )}
          </div>
        )}
        </>
        )}

        {/* Issue #130: the redundant hline between the level view and the
            run area is removed — the Run button block already has its own
            margin. */}

        {/* Issue #107: the error hint appears and updates only after the
            Run click, when the animation starts. Issue #155: compile
            warnings (e.g. input-block name mismatch) are non-blocking and
            shown in the same hint area while the run proceeds. */}
        {hasRun && (!compiled.ok || compiled.warnings.length > 0) && (
          <div data-testid="flowchart-errors" style={{ fontSize: 11, color: theme.deleteButton }}>
            {!compiled.ok &&
              compiled.errors.map((e, i) => (
                <div key={i}>✖ {e}</div>
              ))}
            {compiled.ok &&
              compiled.warnings.map((w, i) => (
                <div key={i}>⚠ {w}</div>
              ))}
          </div>
        )}

        {/* Issue #124: the Run button belongs to the level view — hidden
            while the levels menu is open. */}
        {/* Issue #132: the game result message (level complete / stopped
            short / crash) sits in its own line between the level view and
            the Run button, green when the level is complete. Always present
            in the level view to keep the run area layout stable. */}
        {!menuOpen && (
          <div
            role="status"
            style={{
              fontSize: 11,
              marginTop: 6,
              minHeight: 16,
            }}
          >
            {status && (
              <span style={{ color: solved ? theme.runHighlight : undefined }}>
                {status}
              </span>
            )}
          </div>
        )}

        {/* Issue #124: the Run button belongs to the level view — hidden
            while the levels menu is open. */}
        {!menuOpen && (
        <div
          data-testid="game-run-row"
          style={{ display: 'flex', gap: 6, marginTop: 8, alignItems: 'center', flexWrap: 'wrap' }}
        >
          <button
            type="button"
            onClick={run}
            style={buttonStyle}
          >
            {t(language, 'game.run')}
          </button>
          {/* Issue #160: Stop next to Run so the user can stop a stuck run. */}
          <button
            type="button"
            onClick={stop}
            data-testid="game-stop"
            style={buttonStyle}
          >
            {t(language, 'game.stop')}
          </button>
        </div>
        )}

        {/* Issue #127/#139: prev/next buttons live on the level page only;
            the levels menu offers all levels without a disabled current one. */}
      </div>
    </DraggablePanel>
  );
}
