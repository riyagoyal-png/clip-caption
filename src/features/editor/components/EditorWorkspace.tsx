import { useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { useLocation, useNavigate } from 'react-router';

import { AddBrollModal } from '@/features/editor/components/AddBrollModal';
import {
  ApplyStyleModal,
  type PendingCaptionTarget,
  type StyleApplyScope,
} from '@/features/editor/components/ApplyStyleModal';
import { AudioSettingsSidebar } from '@/features/editor/components/AudioSettingsSidebar';
import { CaptionsSidebar } from '@/features/editor/components/CaptionsSidebar';
import { EditorCanvas } from '@/features/editor/components/EditorCanvas';
import { EditorFloatingDock } from '@/features/editor/components/EditorFloatingDock';
import { EditorTimeline } from '@/features/editor/components/EditorTimeline';
import { EditorTimelineControls } from '@/features/editor/components/EditorTimelineControls';
import { EditorTopBar } from '@/features/editor/components/EditorTopBar';
import { EditorWarningBanner } from '@/features/editor/components/EditorWarningBanner';
import { VideoSettingsSidebar } from '@/features/editor/components/VideoSettingsSidebar';
import { WordSelectionBanner } from '@/features/editor/components/WordSelectionBanner';
import { WordSelectionFooter } from '@/features/editor/components/WordSelectionFooter';
import {
  CAPTION_FONT_OPTIONS,
  DEFAULT_CAPTION_ADJUSTMENTS,
  applyFontToCaptionWords,
  applyStyleToCaptionWords,
  type CaptionAdjustments,
  type CaptionFontOption,
  type CaptionPanelTab,
  type CaptionStylePreset,
} from '@/features/editor/model/captionStyles';
import {
  EDITOR_TOTAL_DURATION_SEC,
  INITIAL_CAPTION_WORDS,
  INITIAL_VIDEO_SEGMENTS,
  editorRouteStateSchema,
  getActiveCaptionFontId,
  getActiveCaptionPhrase,
  type CaptionWord,
  type EditorLocationState,
} from '@/features/editor/model/editorTypes';
import {
  BROLL_LAYOUT_OPTIONS,
  DEFAULT_AUDIO_SETTINGS,
  DEFAULT_VIDEO_SETTINGS,
  INITIAL_AI_HOOK_IDEAS,
  INITIAL_BROLL_UPLOADS,
  VIDEO_EFFECT_CARDS,
  buildVideoFilterCss,
  type AudioSettingsState,
  type BrollClipItem,
  type HookIdea,
  type VideoSettingsState,
  type VideoSettingsTab,
} from '@/features/editor/model/videoSettings';
import { UpgradeDialog } from '@/features/workspace-shell';
import { Button } from '@/shared/ui/Button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/shared/ui/Dialog';

export function EditorWorkspace() {
  const navigate = useNavigate();
  const location = useLocation();
  const videoRef = useRef<HTMLVideoElement>(null);

  const rawState = location.state as Partial<EditorLocationState> | null;
  const parsedMetadata = editorRouteStateSchema.safeParse(rawState);
  const videoFile = rawState?.videoFile instanceof File ? rawState.videoFile : null;

  const videoTitle = parsedMetadata.success
    ? parsedMetadata.data.fileName
    : 'vidssave.com GHO Cars Racing Part 2 !...';

  const [videoObjectUrl, setVideoObjectUrl] = useState<string | null>(null);
  const [totalDurationSec, setTotalDurationSec] = useState(EDITOR_TOTAL_DURATION_SEC);
  const [currentSec, setCurrentSec] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [isCaptionsVisible, setIsCaptionsVisible] = useState(true);
  const [isMultiSelect, setIsMultiSelect] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [isTimelineCollapsed, setIsTimelineCollapsed] = useState(false);

  const [captionHistory, setCaptionHistory] = useState<CaptionWord[][]>([INITIAL_CAPTION_WORDS]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [selectedWordIds, setSelectedWordIds] = useState<string[]>(['w-10']);

  // Right sidebar mode: 'none' | 'captions' | 'video' | 'audio'
  const [rightSidebarMode, setRightSidebarMode] = useState<'none' | 'captions' | 'video' | 'audio'>(
    'none',
  );
  const [captionsTab, setCaptionsTab] = useState<CaptionPanelTab>('styles');
  const [videoTab, setVideoTab] = useState<VideoSettingsTab>('hook');
  const [isHookTextOpen, setIsHookTextOpen] = useState(false);
  const [isAddBrollOpen, setIsAddBrollOpen] = useState(false);
  const [videoSettings, setVideoSettings] = useState<VideoSettingsState>(DEFAULT_VIDEO_SETTINGS);
  const [audioSettings, setAudioSettings] = useState<AudioSettingsState>(DEFAULT_AUDIO_SETTINGS);
  const [hookIdeas, setHookIdeas] = useState<HookIdea[]>([...INITIAL_AI_HOOK_IDEAS]);
  const [brollUploads, setBrollUploads] = useState<BrollClipItem[]>([...INITIAL_BROLL_UPLOADS]);

  const [activeStyleId, setActiveStyleId] = useState('bold-pop-1');
  const [activeFontId, setActiveFontId] = useState('source-serif');
  const [draftFontId, setDraftFontId] = useState('archivo-black');
  const [captionAdjustments, setCaptionAdjustments] = useState<CaptionAdjustments>(
    DEFAULT_CAPTION_ADJUSTMENTS,
  );
  const [pendingTarget, setPendingTarget] = useState<PendingCaptionTarget | null>(null);
  const [wordSelectionTarget, setWordSelectionTarget] = useState<PendingCaptionTarget | null>(null);
  const [wordSelectionIds, setWordSelectionIds] = useState<string[]>([]);

  const [isUpgradeOpen, setIsUpgradeOpen] = useState(false);
  const [isExportOpen, setIsExportOpen] = useState(false);

  const isCaptionsSidebarOpen = rightSidebarMode === 'captions';
  const isVideoSidebarOpen = rightSidebarMode === 'video';
  const isAudioSidebarOpen = rightSidebarMode === 'audio';
  const isRightSidebarOpen = rightSidebarMode !== 'none';

  const currentWords = captionHistory[historyIndex] ?? INITIAL_CAPTION_WORDS;
  const activeCaptionText = getActiveCaptionPhrase(currentWords, currentSec);
  const canvasFontId = getActiveCaptionFontId(currentWords, currentSec, activeFontId);
  const activeFont =
    CAPTION_FONT_OPTIONS.find((item) => item.id === canvasFontId) ?? CAPTION_FONT_OPTIONS[0];
  const videoFilterCss = buildVideoFilterCss(videoSettings);
  const activeEffectCard = VIDEO_EFFECT_CARDS.find((card) => card.id === videoSettings.effectId);
  const hookOverlayText = videoSettings.addHook ? videoSettings.hookText : '';
  const isWordSelectionMode = wordSelectionTarget !== null;
  const wordSelectionModeKind = wordSelectionTarget?.kind ?? 'style';

  useEffect(() => {
    if (!videoFile) {
      setVideoObjectUrl(null);
      return;
    }
    const url = URL.createObjectURL(videoFile);
    setVideoObjectUrl(url);
    return () => {
      URL.revokeObjectURL(url);
    };
  }, [videoFile]);

  // Simulate playhead progression when no playable video element stream is attached
  useEffect(() => {
    if (!isPlaying || videoObjectUrl) {
      return;
    }
    const intervalId = window.setInterval(() => {
      setCurrentSec((prev) => {
        if (prev >= totalDurationSec) {
          setIsPlaying(false);
          return 0;
        }
        return prev + 0.5;
      });
    }, 500);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [isPlaying, videoObjectUrl, totalDurationSec]);

  const pushCaptionSnapshot = (nextWords: CaptionWord[]) => {
    const truncatedHistory = captionHistory.slice(0, historyIndex + 1);
    setCaptionHistory([...truncatedHistory, nextWords]);
    setHistoryIndex(truncatedHistory.length);
  };

  const handleTogglePlay = () => {
    if (videoObjectUrl && videoRef.current) {
      if (videoRef.current.paused) {
        void videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
      return;
    }
    setIsPlaying((prev) => !prev);
  };

  const handleScrubPercent = (percent: number) => {
    const nextSec = Math.max(0, Math.min(totalDurationSec, (percent / 100) * totalDurationSec));
    setCurrentSec(nextSec);
    if (videoObjectUrl && videoRef.current) {
      videoRef.current.currentTime = nextSec;
    }
  };

  const handleSelectWord = (word: CaptionWord) => {
    if (isWordSelectionMode) {
      setWordSelectionIds((prev) =>
        prev.includes(word.id) ? prev.filter((id) => id !== word.id) : [...prev, word.id],
      );
      return;
    }

    setCurrentSec(word.startSec);
    if (videoObjectUrl && videoRef.current) {
      videoRef.current.currentTime = word.startSec;
    }
    if (isMultiSelect) {
      setSelectedWordIds((prev) =>
        prev.includes(word.id) ? prev.filter((id) => id !== word.id) : [...prev, word.id],
      );
    } else {
      setSelectedWordIds([word.id]);
    }
    setIsHookTextOpen(false);
    setRightSidebarMode('captions');
  };

  const handleDeleteSelected = () => {
    if (selectedWordIds.length === 0) {
      return;
    }
    pushCaptionSnapshot(currentWords.filter((word) => !selectedWordIds.includes(word.id)));
    setSelectedWordIds([]);
    toast('Removed selected caption word');
  };

  const handleUndo = () => {
    if (historyIndex > 0) {
      setHistoryIndex((prev) => prev - 1);
    }
  };

  const handleRedo = () => {
    if (historyIndex < captionHistory.length - 1) {
      setHistoryIndex((prev) => prev + 1);
    }
  };

  const handleCaptionsDockClick = () => {
    setIsHookTextOpen(false);
    setRightSidebarMode((prev) => {
      if (prev === 'captions') {
        return 'none';
      }
      setCaptionsTab('styles');
      return 'captions';
    });
  };

  const handleOpenCaptionsTab = (tab: CaptionPanelTab) => {
    setIsHookTextOpen(false);
    setCaptionsTab(tab);
    setRightSidebarMode('captions');
  };

  const handleVideoDockClick = () => {
    setIsHookTextOpen(false);
    setRightSidebarMode((prev) => {
      if (prev === 'video') {
        return 'none';
      }
      setVideoTab('hook');
      return 'video';
    });
  };

  const handleOpenVideoTab = (tab: VideoSettingsTab) => {
    setIsHookTextOpen(false);
    setVideoTab(tab);
    setRightSidebarMode('video');
  };

  const handleAudioDockClick = () => {
    setIsHookTextOpen(false);
    setRightSidebarMode((prev) => (prev === 'audio' ? 'none' : 'audio'));
  };

  const handleConfirmScope = (scope: StyleApplyScope) => {
    if (!pendingTarget) {
      return;
    }
    if (scope === 'entire') {
      if (pendingTarget.kind === 'style') {
        pushCaptionSnapshot(applyStyleToCaptionWords(currentWords, pendingTarget.preset.id, 'all'));
        setActiveStyleId(pendingTarget.preset.id);
        toast.success(`Applied "${pendingTarget.preset.badgeTitle}" to the entire video`);
      } else {
        pushCaptionSnapshot(applyFontToCaptionWords(currentWords, pendingTarget.font.id, 'all'));
        setActiveFontId(pendingTarget.font.id);
        toast.success(`Applied "${pendingTarget.font.label}" font to the entire video`);
      }
      setPendingTarget(null);
      return;
    }

    setWordSelectionTarget(pendingTarget);
    setWordSelectionIds(selectedWordIds.length > 0 ? selectedWordIds : ['w-10', 'w-11']);
    setPendingTarget(null);
  };

  const handleApplyToSelectedWords = () => {
    if (!wordSelectionTarget || wordSelectionIds.length === 0) {
      return;
    }
    const wordSuffix = wordSelectionIds.length === 1 ? 'word' : 'words';
    if (wordSelectionTarget.kind === 'style') {
      pushCaptionSnapshot(
        applyStyleToCaptionWords(currentWords, wordSelectionTarget.preset.id, wordSelectionIds),
      );
      setActiveStyleId(wordSelectionTarget.preset.id);
      toast.success(
        `Applied "${wordSelectionTarget.preset.badgeTitle}" to ${String(wordSelectionIds.length)} ${wordSuffix}`,
      );
    } else {
      pushCaptionSnapshot(
        applyFontToCaptionWords(currentWords, wordSelectionTarget.font.id, wordSelectionIds),
      );
      setActiveFontId(wordSelectionTarget.font.id);
      toast.success(
        `Applied "${wordSelectionTarget.font.label}" font to ${String(wordSelectionIds.length)} ${wordSuffix}`,
      );
    }
    setSelectedWordIds(wordSelectionIds);
    setWordSelectionTarget(null);
    setWordSelectionIds([]);
  };

  const sidebarProps = {
    activeTab: captionsTab,
    activeStyleId,
    selectedFontId: draftFontId,
    adjustments: captionAdjustments,
    isWordSelectionMode,
    onTabChange: setCaptionsTab,
    onStyleCardSelect: (preset: CaptionStylePreset) => {
      setPendingTarget({ kind: 'style', preset });
    },
    onFontSelect: setDraftFontId,
    onApplyFontClick: (font: CaptionFontOption) => {
      setPendingTarget({ kind: 'font', font });
    },
    onAdjustmentsChange: setCaptionAdjustments,
    onResetAdjustments: () => {
      setCaptionAdjustments(DEFAULT_CAPTION_ADJUSTMENTS);
      toast('Reset caption adjustments');
    },
    onClose: () => {
      setRightSidebarMode('none');
    },
  };

  return (
    <div className="flex min-h-dvh flex-col bg-[var(--color-editor-canvas)] text-[var(--color-text-primary)] md:h-dvh md:min-h-[38rem] md:overflow-hidden">
      <EditorTopBar
        videoTitle={videoTitle}
        canUndo={historyIndex > 0}
        canRedo={historyIndex < captionHistory.length - 1}
        onBackHome={() => {
          void navigate('/');
        }}
        onUndo={handleUndo}
        onRedo={handleRedo}
        onExport={() => {
          setIsExportOpen(true);
        }}
      />

      <div className="flex min-h-0 flex-1 overflow-hidden">
        <div className="flex min-h-0 min-w-0 flex-1 flex-col">
          <EditorWarningBanner
            onGetMinutes={() => {
              setIsUpgradeOpen(true);
            }}
          />

          {isWordSelectionMode ? <WordSelectionBanner mode={wordSelectionModeKind} /> : null}

          <EditorCanvas
            videoRef={videoRef}
            videoUrl={videoObjectUrl}
            videoTitle={videoTitle}
            isPreviewMode={isPreviewMode}
            isCaptionsVisible={isCaptionsVisible}
            activeCaptionText={activeCaptionText}
            captionFontFamily={activeFont?.cssFamily}
            captionAdjustments={captionAdjustments}
            hookOverlayText={hookOverlayText}
            videoFilterCss={videoFilterCss}
            effectOverlayCss={activeEffectCard?.overlayCss}
            isPlaying={isPlaying}
            isMuted={isMuted}
            onTogglePreview={() => {
              setIsPreviewMode((prev) => !prev);
            }}
            onTogglePlay={handleTogglePlay}
            onLoadedDuration={(duration) => {
              if (duration > 0) {
                setTotalDurationSec(duration);
              }
            }}
            onVideoTimeUpdate={setCurrentSec}
            onVideoEnded={() => {
              setIsPlaying(false);
            }}
          />

          <EditorTimelineControls
            currentSec={currentSec}
            totalSec={totalDurationSec}
            isPlaying={isPlaying}
            isMuted={isMuted}
            isMultiSelect={isMultiSelect}
            hasSelection={selectedWordIds.length > 0}
            canUndo={historyIndex > 0}
            canRedo={historyIndex < captionHistory.length - 1}
            zoomLevel={zoomLevel}
            isTimelineCollapsed={isTimelineCollapsed}
            onTogglePlay={handleTogglePlay}
            onRestart={() => {
              handleScrubPercent(0);
            }}
            onToggleMute={() => {
              setIsMuted((prev) => !prev);
            }}
            onToggleMultiSelect={() => {
              setIsMultiSelect((prev) => !prev);
            }}
            onSplitAtPlayhead={() => {
              toast('Split marker placed at current playhead');
            }}
            onUndo={handleUndo}
            onRedo={handleRedo}
            onDeleteSelected={handleDeleteSelected}
            onZoomChange={setZoomLevel}
            onFitZoom={() => {
              setZoomLevel(1);
            }}
            onToggleCollapse={() => {
              setIsTimelineCollapsed((prev) => !prev);
            }}
          />

          {!isTimelineCollapsed ? (
            <EditorTimeline
              segments={INITIAL_VIDEO_SEGMENTS}
              captionWords={currentWords}
              selectedWordIds={isWordSelectionMode ? wordSelectionIds : selectedWordIds}
              currentSec={currentSec}
              totalSec={totalDurationSec}
              zoomLevel={zoomLevel}
              isCaptionsVisible={isCaptionsVisible}
              isWordSelectionMode={isWordSelectionMode}
              onToggleCaptionsVisible={() => {
                setIsCaptionsVisible((prev) => !prev);
              }}
              onSelectWord={handleSelectWord}
              onScrubPercent={handleScrubPercent}
            />
          ) : null}

          {isWordSelectionMode ? (
            <WordSelectionFooter
              selectedCount={wordSelectionIds.length}
              mode={wordSelectionModeKind}
              onCancel={() => {
                setWordSelectionTarget(null);
                setWordSelectionIds([]);
              }}
              onApplyToSelected={handleApplyToSelectedWords}
            />
          ) : (
            <EditorFloatingDock
              activeTab={captionsTab}
              activeVideoTab={videoTab}
              isCaptionsOptionsOpen={isCaptionsSidebarOpen}
              isVideoOptionsOpen={isVideoSidebarOpen}
              isAudioOpen={isAudioSidebarOpen}
              onCaptionsClick={handleCaptionsDockClick}
              onSelectCaptionsTab={handleOpenCaptionsTab}
              onVideoClick={handleVideoDockClick}
              onSelectVideoTab={handleOpenVideoTab}
              onAudioClick={handleAudioDockClick}
            />
          )}
        </div>

        {/* Responsive Right Sidebar: Captions or Video Settings */}
        {isRightSidebarOpen ? (
          <>
            <button
              type="button"
              aria-label="Close customization overlay"
              onClick={() => {
                setRightSidebarMode('none');
              }}
              className="fixed inset-0 z-[var(--z-drawer)] bg-[var(--color-overlay-scrim)] backdrop-blur-xs lg:hidden"
            />
            <div className="fixed inset-y-0 right-0 z-[var(--z-drawer)] h-full min-h-0 w-full max-w-[calc(100vw-2rem)] shadow-[var(--shadow-floating)] sm:max-w-[22rem] lg:static lg:z-auto lg:h-full lg:w-[20.5rem] lg:max-w-none lg:shrink-0 lg:shadow-none xl:w-[21.5rem]">
              {isCaptionsSidebarOpen ? <CaptionsSidebar {...sidebarProps} /> : null}
              {isVideoSidebarOpen ? (
                <VideoSettingsSidebar
                  activeTab={videoTab}
                  settings={videoSettings}
                  hookIdeas={hookIdeas}
                  isHookTextOpen={isHookTextOpen}
                  onOpenHookText={() => {
                    setIsHookTextOpen(true);
                  }}
                  onCloseHookText={() => {
                    setIsHookTextOpen(false);
                  }}
                  onTabChange={setVideoTab}
                  onSettingsChange={setVideoSettings}
                  onSelectEffect={(effectId, label) => {
                    const nextId = videoSettings.effectId === effectId ? '' : effectId;
                    setVideoSettings((prev) => ({ ...prev, effectId: nextId }));
                    if (nextId) {
                      toast.success(`Dropped "${label}" effect at playhead`);
                    }
                  }}
                  onOpenAddBroll={() => {
                    setIsAddBrollOpen(true);
                  }}
                  onRemoveBroll={(index) => {
                    setVideoSettings((prev) => ({
                      ...prev,
                      addedBrolls: prev.addedBrolls.filter((_, idx) => idx !== index),
                    }));
                    toast('Removed B-roll clip');
                  }}
                  onUpdateIdeaText={(id, nextText) => {
                    setHookIdeas((prev) =>
                      prev.map((idea) => (idea.id === id ? { ...idea, text: nextText } : idea)),
                    );
                  }}
                  onResetHook={() => {
                    setVideoSettings(DEFAULT_VIDEO_SETTINGS);
                    toast('Reset hook settings');
                  }}
                  onClose={() => {
                    setIsHookTextOpen(false);
                    setRightSidebarMode('none');
                  }}
                />
              ) : null}
              {isAudioSidebarOpen ? (
                <AudioSettingsSidebar
                  settings={audioSettings}
                  onSettingsChange={setAudioSettings}
                  onAddAudioTrack={(fileName) => {
                    setAudioSettings((prev) => ({
                      ...prev,
                      addedTracks: [...prev.addedTracks, fileName],
                    }));
                    toast.success(`Added audio track "${fileName}"`);
                  }}
                  onResetAudio={() => {
                    setAudioSettings(DEFAULT_AUDIO_SETTINGS);
                    toast('Reset audio settings');
                  }}
                  onClose={() => {
                    setRightSidebarMode('none');
                  }}
                />
              ) : null}
            </div>
          </>
        ) : null}
      </div>

      <ApplyStyleModal
        pendingTarget={pendingTarget}
        activeCaptionText={activeCaptionText}
        onCancel={() => {
          setPendingTarget(null);
        }}
        onApply={handleConfirmScope}
      />

      <AddBrollModal
        open={isAddBrollOpen}
        uploads={brollUploads}
        onUploadClip={(file) => {
          const created: BrollClipItem = {
            id: `upload-${String(Date.now())}`,
            title: file.name,
            thumbnailSrc: '/assets/editor-sample-car.svg',
            source: 'upload',
          };
          setBrollUploads((prev) => [created, ...prev]);
          return created;
        }}
        onAddBroll={(entry) => {
          const layoutLabel =
            BROLL_LAYOUT_OPTIONS.find((item) => item.id === entry.layout)?.label ?? entry.layout;
          setVideoSettings((prev) => ({
            ...prev,
            addedBrolls: [...prev.addedBrolls, entry],
          }));
          toast.success(`Added B-roll (${layoutLabel})`);
        }}
        onOpenChange={setIsAddBrollOpen}
      />

      <UpgradeDialog open={isUpgradeOpen} onOpenChange={setIsUpgradeOpen} />

      <Dialog open={isExportOpen} onOpenChange={setIsExportOpen}>
        <DialogContent>
          <DialogTitle>Export Captioned Video</DialogTitle>
          <DialogDescription>
            Prototype export dialog for &ldquo;{videoTitle}&rdquo;.
          </DialogDescription>
          <div className="mt-[1.25rem] flex justify-end gap-[0.625rem]">
            <Button
              variant="secondary"
              onClick={() => {
                setIsExportOpen(false);
              }}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                setIsExportOpen(false);
                toast.success('Video export queued in prototype');
              }}
            >
              Start Export
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
