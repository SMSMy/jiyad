import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Image, Linking, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Clipboard from 'expo-clipboard';
import Constants from 'expo-constants';
import {
  maglevEngine,
  sanitizeFileName,
  type DownloadOptions,
  type DownloadSnapshot,
  type VideoSitePeek,
} from 'maglev-engine';
import { useSettings } from '../../context/SettingsContext';
import { useTheme } from '../../context/ThemeContext';
import { useI18n } from '../../context/I18nContext';
import {
  useEngineActions,
  useEngineStatus,
  useEngineTelemetry,
  type TransferTelemetry,
} from '../../context/EngineContext';
import { ThemeColors, alpha, radius, spacing, type } from '../../constants/theme';
import { PixelIcon, type PixelIconName } from '../../components/PixelIcon';
import {
  Banner,
  Button,
  ButtonPair,
  Dialog,
  IconButton,
  PressableScale,
  ProgressBar,
  TextField,
} from '../../components/ui';
import { formatBytes, formatSpeed } from '../../constants/format';
import { haptic } from '../../constants/haptics';
import { hostOf } from '../../utils/browserUrl';
import {
  buildVideoSiteInfo,
  defaultVideoOption,
  engineHeaders,
  isPostLink,
  partsOption,
  videoSiteErrorMessage,
  videoTagsOf,
} from '../../utils/videoSites';
import {
  audioLadder,
  audioOptionFor,
  audioSaveOf,
  pickRung,
  rungLabel,
  sourceFor,
} from '../../utils/audioLadder';
import { startVideoSiteStream } from '../../utils/videoSiteStream';
import { coverPath, dropCover, fetchCover } from '../../utils/audioCover';
import { loadPlaybackSupport } from '../../utils/playbackSupport';
import { partsSegments } from '../../utils/prefs/linkDownloads';
import { updateBrowserPrefs, useBrowserPrefs, type StreamQuality } from '../../utils/prefs/browser';
import {
  checkNow,
  dismissFailure,
  downloadNow,
  installNow,
  openInstallPermission,
  recheckWifiWait,
  RELEASES_PAGE_URL,
  useUpdateState,
} from '../../utils/update';
import { AppLanguage } from '../../constants/i18n/index';
import { simpleCopy } from '../../constants/i18n/simpleCopy';
import type { UiMode } from '../../modules/maglev-engine/src/MaglevSettings.types';
import { AppIconTile } from '../AppIconTile';

const SIMPLE_MIN_TOUCH = 56;
const SIMPLE_BIG_BUTTON = 68;

export interface SimpleHomeProps {
  initialUrl?: string;
}

type SimpleTone = 'active' | 'paused' | 'done' | 'error';

interface SimpleRow {
  key: string;
  kind: 'download' | 'torrent';
  id: string;
  name: string;
  progress: number;
  stateText: string;
  tone: SimpleTone;
  sizeText: string;
  speedText: string | null;
  etaText: string | null;
  addedAt: number;
}

function etaLabel(secs: number, isAr: boolean): string | null {
  if (!Number.isFinite(secs) || secs <= 0 || secs > 86400 * 3) return null;
  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  const s = Math.floor(secs % 60);
  if (isAr) {
    if (h > 0) return `متبقي ${h} س ${m} د`;
    if (m > 0) return `متبقي ${m} د ${s} ث`;
    return `متبقي ${s} ث`;
  }
  if (h > 0) return `${h}h ${m}m left`;
  if (m > 0) return `${m}m ${s}s left`;
  return `${s}s left`;
}

function downloadRow(d: DownloadSnapshot, isAr: boolean): SimpleRow {
  const total = d.size ?? 0;
  const downloaded = d.downloaded ?? 0;
  const finished = d.state === 'finished';
  const progress = finished ? 1 : total > 0 ? Math.min(1, Math.max(0, downloaded / total)) : 0;
  let stateText: string;
  let tone: SimpleTone = 'active';
  if (finished) {
    stateText = isAr ? 'اكتمل التحميل' : 'Downloaded';
    tone = 'done';
  } else if (d.state === 'downloading') {
    stateText = isAr ? `جاري التحميل · ${Math.round(progress * 100)}%` : `Downloading · ${Math.round(progress * 100)}%`;
    tone = 'active';
  } else if (d.state === 'paused') {
    stateText = isAr ? 'متوقف مؤقتاً' : 'Paused';
    tone = 'paused';
  } else if (d.state === 'queued') {
    stateText = isAr ? 'في الانتظار' : 'Waiting';
    tone = 'paused';
  } else if (d.state === 'resolving' || d.state === 'verifying') {
    stateText = isAr ? 'جاري التجهيز...' : 'Preparing…';
    tone = 'active';
  } else if (d.state === 'error') {
    stateText = isAr ? 'توقف بسبب خطأ' : 'Stopped with an error';
    tone = 'error';
  } else {
    stateText = isAr ? 'يحتاج إلى متابعة' : 'Needs attention';
    tone = 'error';
  }
  const sizeText =
    total > 0
      ? finished
        ? formatBytes(total)
        : `${formatBytes(downloaded)} / ${formatBytes(total)}`
      : downloaded > 0
        ? formatBytes(downloaded)
        : isAr
          ? 'الحجم غير معروف'
          : 'Size unknown';
  const speedText = !finished && d.state === 'downloading' && d.downBps > 0 ? formatSpeed(d.downBps) : null;
  const etaText = !finished && d.state === 'downloading' ? etaLabel(d.eta, isAr) : null;
  return {
    key: `d:${d.id}`,
    kind: 'download',
    id: d.id,
    name: d.name || d.urlDisplay || (isAr ? 'ملف' : 'File'),
    progress,
    stateText,
    tone,
    sizeText,
    speedText,
    etaText,
    addedAt: d.finishedAt || d.addedAt || 0,
  };
}

function torrentRow(t: TransferTelemetry, isAr: boolean): SimpleRow {
  const p = Math.min(1, Math.max(0, (t.progressPercent ?? 0) / 100));
  const done = t.state === 'COMPLETED' || t.state === 'SEEDING' || t.finished === true;
  const progress = done ? 1 : p;
  let stateText: string;
  let tone: SimpleTone = 'active';
  if (done) {
    stateText = isAr ? 'اكتمل التحميل' : 'Downloaded';
    tone = 'done';
  } else if (t.state === 'DOWNLOADING') {
    stateText = isAr ? `جاري التحميل · ${Math.round(progress * 100)}%` : `Downloading · ${Math.round(progress * 100)}%`;
  } else if (t.state === 'PAUSED' || t.state === 'QUEUED') {
    stateText = isAr ? 'متوقف مؤقتاً' : 'Paused';
    tone = 'paused';
  } else if (t.state === 'ERROR') {
    stateText = isAr ? 'توقف بسبب خطأ' : 'Stopped with an error';
    tone = 'error';
  } else if (t.state === 'CHECKING' || t.state === 'MOVING') {
    stateText = isAr ? 'جاري الفحص والترتيب...' : 'Checking files…';
  } else {
    stateText = isAr ? 'جاري التجهيز...' : 'Preparing…';
  }
  const sizeText =
    (t.totalSizeBytes ?? 0) > 0
      ? `${formatBytes(t.downloadedBytes ?? 0)} / ${formatBytes(t.totalSizeBytes)}`
      : isAr
        ? 'الحجم غير معروف'
        : 'Size unknown';
  const speedText = !done && t.state === 'DOWNLOADING' && t.downloadSpeedBytes > 0 ? formatSpeed(t.downloadSpeedBytes) : null;
  const etaText = !done && t.state === 'DOWNLOADING' ? etaLabel(t.etaSeconds, isAr) : null;
  return {
    key: `t:${t.id}`,
    kind: 'torrent',
    id: t.id,
    name: t.name || (isAr ? 'تورنت' : 'Torrent'),
    progress,
    stateText,
    tone,
    sizeText,
    speedText,
    etaText,
    addedAt: t.finishedAt || t.addedAt || 0,
  };
}

function BigActionButton({
  label,
  icon,
  variant,
  onPress,
  disabled = false,
}: {
  label: string;
  icon: PixelIconName;
  variant: 'primary' | 'outline' | 'neutral' | 'danger' | 'ghost';
  onPress: () => void;
  disabled?: boolean;
}) {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const textColor =
    variant === 'primary' ? colors.onAccent : variant === 'danger' ? colors.danger : variant === 'outline' || variant === 'ghost' ? colors.accentText : colors.text;
  const iconColor = variant === 'primary' ? colors.onAccent : variant === 'danger' ? colors.danger : colors.text;
  return (
    <PressableScale
      onPress={disabled ? undefined : onPress}
      disabled={disabled}
      haptic="tap"
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      style={(pressed) => [
        styles.bigBtn,
        variant === 'primary' && styles.bigBtnPrimary,
        variant === 'outline' && styles.bigBtnOutline,
        variant === 'neutral' && styles.bigBtnNeutral,
        variant === 'danger' && styles.bigBtnDanger,
        variant === 'ghost' && styles.bigBtnGhost,
        pressed && !disabled && styles.bigBtnPressed,
        disabled && styles.disabled,
      ]}
    >
      <PixelIcon name={icon} size={24} color={iconColor} />
      <Text style={[styles.bigBtnLabel, { color: textColor }]}>{label}</Text>
    </PressableScale>
  );
}

function SimpleRowCard({
  row,
  isAr,
  onOpen,
  onShare,
  onPause,
  onResume,
  onDelete,
}: {
  row: SimpleRow;
  isAr: boolean;
  onOpen: () => void;
  onShare?: () => void;
  onPause?: () => void;
  onResume?: () => void;
  onDelete: () => void;
}) {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const isDone = row.tone === 'done';
  const barTone = row.tone === 'error' ? 'error' : row.tone === 'paused' ? 'paused' : isDone ? 'seed' : 'download';
  return (
    <View style={styles.itemCard}>
      <View style={styles.itemTop}>
        <View style={styles.itemIconBox}>
          <PixelIcon
            name={isDone ? 'check' : row.kind === 'torrent' ? 'magnet' : 'download'}
            size={24}
            color={isDone ? colors.success : row.tone === 'error' ? colors.danger : colors.download}
          />
        </View>
        <View style={styles.itemInfo}>
          <Text style={styles.itemName} numberOfLines={3}>
            {row.name}
          </Text>
          <Text style={[styles.itemStatus, row.tone === 'error' && { color: colors.danger }]}>{row.stateText}</Text>
          <Text style={styles.itemMeta}>
            {[row.sizeText, row.speedText, row.etaText].filter(Boolean).join(' · ')}
          </Text>
        </View>
      </View>
      {!isDone ? (
        <ProgressBar
          progress={row.progress}
          tone={barTone}
          indeterminate={row.tone === 'active' && row.progress <= 0}
          accessibilityLabel={row.stateText}
          resetKey={row.id}
        />
      ) : null}
      <View style={styles.itemActions}>
        {isDone ? (
          <>
            <View style={styles.itemActionGrow}>
              <BigActionButton
                label={row.kind === 'torrent' ? (isAr ? 'فتح المجلد' : 'Open folder') : isAr ? 'فتح / تشغيل' : 'Open / Play'}
                icon="play"
                variant="primary"
                onPress={onOpen}
              />
            </View>
            {onShare ? (
              <View style={styles.itemActionGrow}>
                <BigActionButton label={isAr ? 'مشاركة' : 'Share'} icon="share" variant="neutral" onPress={onShare} />
              </View>
            ) : null}
            <BigActionButton label={isAr ? 'حذف' : 'Delete'} icon="trash" variant="danger" onPress={onDelete} />
          </>
        ) : row.tone === 'paused' || row.tone === 'error' ? (
          <>
            <View style={styles.itemActionGrow}>
              <BigActionButton
                label={isAr ? 'استكمال التحميل' : 'Resume download'}
                icon="retry"
                variant="primary"
                onPress={onResume ?? onOpen}
              />
            </View>
            <BigActionButton label={isAr ? 'إلغاء' : 'Cancel'} icon="trash" variant="danger" onPress={onDelete} />
          </>
        ) : (
          <>
            <View style={styles.itemActionGrow}>
              <BigActionButton
                label={isAr ? 'إيقاف مؤقت' : 'Pause'}
                icon="pause"
                variant="neutral"
                onPress={onPause ?? onDelete}
              />
            </View>
            <BigActionButton label={isAr ? 'إلغاء' : 'Cancel'} icon="close" variant="danger" onPress={onDelete} />
          </>
        )}
      </View>
    </View>
  );
}

export function SimpleHome({ initialUrl }: SimpleHomeProps) {
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const router = useRouter();
  const { settings, updateSettings } = useSettings();
  const { lang, setLang, toggleLang } = useI18n();
  const isAr = lang === 'ar';
  const { engineStatus } = useEngineStatus();
  const { telemetry, downloads } = useEngineTelemetry();
  const {
    addTorrent,
    pauseDownload,
    resumeDownload,
    retryDownload,
    removeDownload,
    pauseTorrent,
    resumeTorrent,
    deleteTorrent,
    refreshTransfers,
    showNotice,
  } = useEngineActions();
  const [videoPrefs] = useBrowserPrefs();
  const update = useUpdateState();

  const [url, setUrl] = useState(initialUrl ?? '');
  const [peek, setPeek] = useState<VideoSitePeek | null>(null);
  const [peekLoading, setPeekLoading] = useState(false);
  const [starting, setStarting] = useState<'video' | 'audio' | null>(null);
  const [startError, setStartError] = useState<string | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [showAllDownloads, setShowAllDownloads] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<SimpleRow | null>(null);
  const readIdRef = useRef<string | null>(null);
  const peekSeq = useRef(0);

  // A link shared into Jiyad fills the box automatically.
  useEffect(() => {
    if (initialUrl && initialUrl.trim()) {
      setUrl(initialUrl.trim());
      setStartError(null);
    }
  }, [initialUrl]);

  // Quick title/thumbnail preview after the user pastes a link.
  useEffect(() => {
    const trimmed = url.trim();
    setStartError(null);
    if (!/^https?:\/\//i.test(trimmed) || engineStatus.kind !== 'ready') {
      setPeek(null);
      setPeekLoading(false);
      return;
    }
    const seq = ++peekSeq.current;
    setPeekLoading(true);
    const timer = setTimeout(() => {
      void maglevEngine
        .videoSitesPeek(trimmed)
        .then((res) => {
          if (peekSeq.current !== seq) return;
          setPeek(res);
        })
        .catch(() => {
          if (peekSeq.current === seq) setPeek(null);
        })
        .finally(() => {
          if (peekSeq.current === seq) setPeekLoading(false);
        });
    }, 550);
    return () => clearTimeout(timer);
  }, [url, engineStatus.kind]);

  // Check for an app update quietly once the engine is ready, so seniors see a single clear update button.
  useEffect(() => {
    if (engineStatus.kind !== 'ready' || update.kind !== 'idle') return;
    void checkNow({ manual: false }).catch(() => {});
    // Runs on engine ready / initial idle only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [engineStatus.kind]);

  const pasteFromClipboard = useCallback(async () => {
    try {
      const text = (await Clipboard.getStringAsync()).trim();
      if (!text) {
        showNotice({ message: simpleCopy.clipboardEmpty });
        return;
      }
      setUrl(text);
      haptic('select');
    } catch {
      showNotice({ message: simpleCopy.clipboardFailed });
    }
  }, [isAr, showNotice]);

  const cancelActiveRead = useCallback(() => {
    const id = readIdRef.current;
    readIdRef.current = null;
    if (id) void maglevEngine.videoSitesCancel(id).catch(() => {});
  }, []);

  const startFromUrl = useCallback(
    async (kind: 'video' | 'audio') => {
      const trimmed = url.trim();
      if (!trimmed) {
        setStartError(isAr ? 'الصق رابط الفيديو أو الملف أولاً.' : 'Paste a video or file link first.');
        return;
      }
      setStartError(null);
      setStarting(kind);
      haptic('tap');
      const sortEnabled = settings.storage.sortByType.enabled;
      const saveFields: Pick<DownloadOptions, 'sort' | 'category'> = sortEnabled
        ? { sort: true, category: kind === 'audio' ? 'music' : 'videos' }
        : { sort: false };

      try {
        if (/^magnet:/i.test(trimmed) || /\.torrent(\?|$)/i.test(trimmed)) {
          const res = await addTorrent(trimmed, { sort: sortEnabled });
          if (res.ok) {
            showNotice({ message: simpleCopy.torrentAdded });
            setUrl('');
            await refreshTransfers();
          } else if (res.code === 'DUPLICATE') {
            showNotice({ message: simpleCopy.torrentDuplicate });
          } else {
            setStartError(isAr ? 'تعذرت إضافة التورنت. افتح الإعدادات للتحقق من المجلد.' : "Couldn't add this torrent. Check your download folder in settings.");
          }
          return;
        }

        if (!/^https?:\/\//i.test(trimmed)) {
          setStartError(isAr ? 'الرابط غير صالح. يجب أن يبدأ بـ https://' : 'Invalid link. It must start with https://');
          return;
        }

        const readId = `simple-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
        readIdRef.current = readId;
        const read = await maglevEngine.videoSitesOptions(trimmed, readId);
        readIdRef.current = null;

        const addDirect = async () => {
          const fallbackName = sanitizeFileName(trimmed.split(/[?#]/)[0].split('/').pop() || '') || (kind === 'audio' ? 'Jiyad-Audio' : 'Jiyad-File');
          const directOpts: DownloadOptions = {
            ...saveFields,
            ...(kind === 'audio'
              ? { name: `${fallbackName}.mp3`, audioFormat: 'mp3' as const, mp3Bitrate: 192, sound: true }
              : { name: fallbackName }),
            ...partsSegments(),
          };
          const probe = await maglevEngine.probeUrl(trimmed, directOpts, 10_000).catch(() => null);
          if (!probe || !probe.ok) return false;
          const res = await maglevEngine.addDownload(trimmed, directOpts);
          if (res.ok) {
            showNotice({ message: simpleCopy.downloadStarted });
            setUrl('');
            await refreshTransfers();
            return true;
          }
          if (res.code === 'DUPLICATE') {
            showNotice({ message: simpleCopy.downloadDuplicate });
            setUrl('');
            return true;
          }
          setStartError(isAr ? 'تعذر بدء التحميل. تحقق من الاتصال وحاول مرة أخرى.' : "Couldn't start the download. Check your connection and try again.");
          return true;
        };

        if (!read.ok) {
          if (read.code === 'CANCELLED') return;
          if (read.code === 'SITE_NOT_SUPPORTED' || read.code === 'SITE_NO_VIDEO' || read.code === 'SITE_NO_FORMAT') {
            if (await addDirect()) return;
          }
          const msg = videoSiteErrorMessage(read.code, read.details, isPostLink(trimmed));
          setStartError(msg || (isAr ? 'تعذر قراءة هذا الرابط. جرب رابطاً آخر.' : "Couldn't read this link. Try another one."));
          return;
        }

        let parsed: { _type?: string; formats?: unknown } | null = null;
        try {
          parsed = JSON.parse(read.json);
        } catch {
          parsed = null;
        }
        const support = await loadPlaybackSupport();
        const info = parsed ? buildVideoSiteInfo(parsed, {}, support) : null;
        if (!info || info.options.length === 0) {
          if (await addDirect()) return;
          setStartError(isAr ? 'لم نجد فيديو أو ملفاً قابلاً للتحميل في هذا الرابط.' : 'No downloadable video or file was found at this link.');
          return;
        }

        const baseName =
          sanitizeFileName((info.title || 'Jiyad').replace(/[\\/:*?"<>|]+/g, ' ').trim().slice(0, 90)) ||
          (isAr ? 'تحميل جياد' : 'Jiyad-Download');

        if (kind === 'video') {
          const picked = defaultVideoOption(info.options, 'best') ?? info.options.find((o) => !o.audioOnly);
          if (!picked) {
            setStartError(isAr ? 'هذا الرابط يحتوي على صوت فقط. اضغط على «تحميل الصوت (MP3)».' : 'This link has audio only. Tap Download Audio (MP3).');
            return;
          }
          const joined = partsOption(picked);
          const opts: DownloadOptions = {
            headers: engineHeaders(picked.video),
            pageUrl: trimmed,
            fromRead: true,
            name: `${baseName}.${picked.ext || 'mp4'}`,
            ...saveFields,
            ...(joined ? { parts: joined } : partsSegments()),
            ...((joined || picked.stream) && videoPrefs.embedInVideo ? { videoTags: videoTagsOf(info) } : {}),
          };
          const res = picked.stream
            ? await startVideoSiteStream(
                {
                  probeStream: (u, o) => maglevEngine.probeStream(u, o ?? {}, 15_000),
                  startDownload: (u, o) => maglevEngine.addDownload(u, o ?? {}),
                },
                picked,
                opts,
              )
            : await maglevEngine.addDownload(picked.video.url, opts);
          if (res.ok) {
            haptic('commit');
            showNotice({ message: simpleCopy.videoStarted });
            setUrl('');
            setPeek(null);
            await refreshTransfers();
          } else if (res.code === 'DUPLICATE') {
            showNotice({ message: simpleCopy.videoDuplicate });
            setUrl('');
          } else {
            setStartError(isAr ? 'تعذر بدء تحميل الفيديو. حاول مرة أخرى.' : "Couldn't start the video download. Try again.");
          }
          return;
        }

        // Audio (MP3) flow
        const sources = info.audioSources ?? [];
        let picked = null as ReturnType<typeof audioOptionFor> | null;
        if (sources.length > 0) {
          const ladder = audioLadder(sources, 'mp3');
          const rung = pickRung(ladder, 'best') ?? ladder[0] ?? null;
          const src = rung ? sourceFor(rung) : undefined;
          const save = src ? audioSaveOf(src, 'mp3', '192') : null;
          if (src && save && rung) {
            picked = audioOptionFor(info, src, save, rungLabel(rung, 'mp3', '192', info.durationSec));
          }
        }
        if (!picked) {
          picked = info.options.find((o) => o.audioOnly) ?? info.options[0] ?? null;
        }
        if (!picked) {
          setStartError(isAr ? 'لم نجد صوتاً يمكن تحميله من هذا الرابط.' : 'No downloadable audio was found at this link.');
          return;
        }
        const cover = await fetchCover(info.thumbnail, info.id || String(Date.now())).catch(() => null);
        const coverFile = coverPath(cover);
        try {
          const artist = info.artist ?? info.uploader ?? undefined;
          const opts: DownloadOptions = {
            headers: engineHeaders(picked.video),
            pageUrl: trimmed,
            fromRead: true,
            sound: true,
            name: `${baseName}.mp3`,
            ...saveFields,
            ...(picked.stream ? {} : partsSegments()),
            audioFormat: 'mp3',
            mp3Bitrate: 192,
            audioTitle: info.title || baseName,
            ...(artist ? { audioArtist: artist } : {}),
            ...(info.album ? { audioAlbum: info.album } : {}),
            ...(info.trackNumber ? { audioTrack: info.trackNumber } : {}),
            ...(coverFile ? { audioCoverPath: coverFile } : {}),
            ...(info.lyricsCaptions ? { lyricsCaptions: info.lyricsCaptions } : {}),
            ...(info.lyricsTrack ? { lyricsTrack: info.lyricsTrack } : {}),
            ...(info.artist ? { lyricsArtist: info.artist } : {}),
            ...(info.lyricsLead ? { lyricsLead: info.lyricsLead } : {}),
            ...(info.lyricsPrivate ? { lyricsPrivate: true } : {}),
          };
          const res = picked.stream
            ? await startVideoSiteStream(
                {
                  probeStream: (u, o) => maglevEngine.probeStream(u, o ?? {}, 15_000),
                  startDownload: (u, o) => maglevEngine.addDownload(u, o ?? {}),
                },
                picked,
                opts,
              )
            : await maglevEngine.addDownload(picked.video.url, opts);
          if (res.ok) {
            haptic('commit');
            showNotice({ message: simpleCopy.audioStarted });
            setUrl('');
            setPeek(null);
            await refreshTransfers();
          } else if (res.code === 'DUPLICATE') {
            showNotice({ message: simpleCopy.audioDuplicate });
            setUrl('');
          } else {
            setStartError(isAr ? 'تعذر بدء تحميل الصوت. حاول مرة أخرى.' : "Couldn't start the audio download. Try again.");
          }
        } finally {
          dropCover(cover);
        }
      } catch {
        setStartError(isAr ? 'حدث خطأ غير متوقع. تحقق من الاتصال وحاول مرة أخرى.' : 'Something went wrong. Check your connection and try again.');
      } finally {
        setStarting(null);
      }
    },
    [addTorrent, isAr, refreshTransfers, settings.storage.sortByType.enabled, showNotice, url, videoPrefs.embedInVideo],
  );

  // Rows from both real engine lists
  const rows = useMemo<SimpleRow[]>(() => {
    const dRows = downloads.map((d) => downloadRow(d, isAr));
    const tRows = telemetry.torrents.map((t) => torrentRow(t, isAr));
    return [...dRows, ...tRows].sort((a, b) => b.addedAt - a.addedAt);
  }, [downloads, telemetry.torrents, isAr]);

  const activeRows = useMemo(() => rows.filter((r) => r.tone !== 'done'), [rows]);
  const doneRows = useMemo(() => rows.filter((r) => r.tone === 'done'), [rows]);
  const visibleDone = showAllDownloads ? doneRows : doneRows.slice(0, 4);

  const handleOpenRow = useCallback(
    async (row: SimpleRow) => {
      const res = row.kind === 'download' ? await maglevEngine.openDownload(row.id) : await maglevEngine.openFolder(row.id);
      if (!res.ok) {
        showNotice({ message: simpleCopy.openFailed, error: true });
      }
    },
    [isAr, showNotice],
  );

  const handleShareRow = useCallback(
    async (row: SimpleRow) => {
      const res = await maglevEngine.shareDownload(row.id);
      if (!res.ok) showNotice({ message: simpleCopy.shareFailed, error: true });
    },
    [isAr, showNotice],
  );

  const handlePauseRow = useCallback(
    (row: SimpleRow) => {
      if (row.kind === 'download') void pauseDownload(row.id);
      else void pauseTorrent(row.id);
    },
    [pauseDownload, pauseTorrent],
  );

  const handleResumeRow = useCallback(
    (row: SimpleRow) => {
      if (row.kind === 'download') {
        if (row.tone === 'error') void retryDownload(row.id);
        else void resumeDownload(row.id);
      } else {
        void resumeTorrent(row.id);
      }
    },
    [retryDownload, resumeDownload, resumeTorrent],
  );

  const performDelete = useCallback(async () => {
    const row = confirmDelete;
    if (!row) return;
    setConfirmDelete(null);
    if (row.kind === 'download') await removeDownload(row.id, true);
    else await deleteTorrent(row.id, true);
    haptic('commit');
  }, [confirmDelete, deleteTorrent, removeDownload]);

  const switchMode = useCallback(
    (mode: UiMode) => {
      updateSettings({ uiMode: mode });
      setSettingsOpen(false);
      if (mode === 'advanced') router.replace('/(tabs)');
    },
    [router, updateSettings],
  );

  const changeLanguage = useCallback(
    (next: AppLanguage) => {
      setLang(next);
      haptic('select');
    },
    [setLang],
  );

  const appVersion = Constants.expoConfig?.version ?? '3.0.0';
  const showUpdateBanner =
    update.kind === 'available' ||
    update.kind === 'waiting' ||
    update.kind === 'waitingForWifi' ||
    update.kind === 'downloading' ||
    update.kind === 'ready' ||
    update.kind === 'readyAsk' ||
    update.kind === 'installing' ||
    update.kind === 'needsPermission' ||
    update.kind === 'needsUser' ||
    update.kind === 'downloadFailed' ||
    update.kind === 'installFailed';

  const previewHost = /^https?:\/\//i.test(url.trim()) ? hostOf(url.trim()) : null;
  const previewTitle = peek?.title ?? null;
  const previewImage = peek?.thumbnail ?? null;

  return (
    <SafeAreaView style={styles.root} edges={['top', 'bottom', 'left', 'right']} testID="jiyad-simple-home">
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.brandRow}>
            <AppIconTile
              size={52}
              borderRadius={radius.lg}
              style={styles.emblem}
              accessibilityLabel={isAr ? 'شعار جياد' : 'Jiyad icon'}
            />
            <View style={styles.brandText}>
              <Text style={styles.brandTitle} accessibilityRole="header">
                {isAr ? 'جيـــاد' : 'Jiyad'}
              </Text>
              <Text style={styles.brandSubtitle}>{isAr ? 'التحميل السهل والمضمون' : 'Easy Downloader'}</Text>
            </View>
          </View>
          <View style={styles.headerActions}>
            <PressableScale
              onPress={toggleLang}
              haptic="select"
              accessibilityRole="button"
              accessibilityLabel={isAr ? 'Switch to English' : 'التبديل إلى العربية'}
              style={styles.langPill}
            >
              <PixelIcon name="network" size={20} color={colors.accentText} />
              <Text style={styles.langPillText}>{isAr ? 'EN' : 'عربي'}</Text>
            </PressableScale>
            <IconButton
              icon="settings"
              size={24}
              accessibilityLabel={isAr ? 'الإعدادات' : 'Settings'}
              onPress={() => setSettingsOpen(true)}
            />
          </View>
        </View>

        {/* Update banner */}
        {showUpdateBanner ? (
          <View style={styles.updateCard} accessible accessibilityLabel={isAr ? 'تحديث جديد متاح' : 'Update available'}>
            <View style={styles.updateHead}>
              <PixelIcon name="download" size={24} color={colors.accentText} />
              <Text style={styles.updateTitle}>
                {update.kind === 'available' || update.kind === 'waiting' || update.kind === 'waitingForWifi' || update.kind === 'downloading' || update.kind === 'downloadFailed'
                  ? isAr
                    ? `يتوفر تحديث جديد (${update.info.version})`
                    : `New update available (${update.info.version})`
                  : update.kind === 'ready' || update.kind === 'readyAsk' || update.kind === 'installing' || update.kind === 'needsPermission' || update.kind === 'needsUser' || update.kind === 'installFailed'
                    ? isAr
                      ? `تحديث جاهز للتثبيت (${update.info.version})`
                      : `Update ready to install (${update.info.version})`
                    : isAr
                      ? 'تحديث جياد'
                      : 'Jiyad update'}
              </Text>
            </View>
            {update.kind === 'downloading' ? (
              <>
                <Text style={styles.updateBody}>
                  {isAr
                    ? `جاري تحميل التحديث... ${formatBytes(update.bytes)} من ${formatBytes(update.total)}`
                    : `Downloading update… ${formatBytes(update.bytes)} of ${formatBytes(update.total)}`}
                </Text>
                <ProgressBar progress={update.total > 0 ? update.bytes / update.total : 0} tone="download" />
              </>
            ) : update.kind === 'installing' ? (
              <Text style={styles.updateBody}>{isAr ? 'جارٍ فتح شاشة التثبيت...' : 'Opening installer…'}</Text>
            ) : update.kind === 'needsPermission' ? (
              <>
                <Text style={styles.updateBody}>
                  {isAr
                    ? 'يحتاج هاتفك للسماح لجياد بتثبيت التحديثات. اضغط زر السماح ثم ارجع للتطبيق.'
                    : 'Your phone needs permission to install updates from Jiyad. Tap Allow, then return to the app.'}
                </Text>
                <BigActionButton
                  label={isAr ? 'السماح بالتثبيت' : 'Allow installation'}
                  icon="shield"
                  variant="primary"
                  onPress={() => void openInstallPermission()}
                />
              </>
            ) : update.kind === 'ready' || update.kind === 'readyAsk' || update.kind === 'needsUser' || update.kind === 'installFailed' ? (
              <>
                {update.kind === 'installFailed' ? (
                  <Text style={styles.updateBody}>
                    {isAr ? 'لم يكتمل التثبيت. اضغط لإعادة المحاولة.' : "Install didn't finish. Tap to try again."}
                  </Text>
                ) : null}
                <BigActionButton label={isAr ? 'تثبيت التحديث الآن' : 'Install update now'} icon="check" variant="primary" onPress={() => void installNow()} />
              </>
            ) : (
              <>
                {update.kind === 'waitingForWifi' ? (
                  <Text style={styles.updateBody}>
                    {isAr ? 'سارع بالاتصال بشبكة Wi-Fi لبدء التحديث تلقائياً.' : 'Connect to Wi-Fi to start the update automatically.'}
                  </Text>
                ) : null}
                {update.kind === 'downloadFailed' ? (
                  <Text style={styles.updateBody}>
                    {isAr ? 'تعذر تحميل التحديث. اضغط لإعادة المحاولة.' : "Couldn't download the update. Tap to retry."}
                  </Text>
                ) : null}
                <BigActionButton
                  label={isAr ? 'تحديث الآن' : 'Update now'}
                  icon="download"
                  variant="primary"
                  onPress={() => void (update.kind === 'downloadFailed' ? (dismissFailure(), downloadNow()) : downloadNow())}
                />
              </>
            )}
          </View>
        ) : null}

        {/* Link Input Card */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>{isAr ? 'حمّل أي فيديو أو ملف بسهولة' : 'Download any video or file easily'}</Text>
          <Text style={styles.sectionHint}>
            {isAr
              ? 'الصق رابط الفيديو أو الملف في الأسفل ثم اختر تحميل الفيديو أو الصوت.'
              : 'Paste your video or file link below, then choose Video or Audio.'}
          </Text>
          <TextField
            label={isAr ? 'الرابط' : 'Link'}
            placeholder={isAr ? 'مثال: https://youtube.com/watch?v=...' : 'e.g. https://youtube.com/watch?v=...'}
            value={url}
            onChangeText={setUrl}
            size="lg"
            mono
            leadingIcon="link"
            clearable
            clearLabel={isAr ? 'مسح الرابط' : 'Clear link'}
            editable={!starting}
            accessibilityLabel={isAr ? 'رابط الفيديو أو الملف' : 'Video or file link'}
            testID="simple-url-input"
          />
          <View style={styles.pasteRow}>
            <View style={styles.pasteGrow}>
              <BigActionButton
                label={isAr ? 'لصق من الحافظة' : 'Paste from clipboard'}
                icon="clipboard"
                variant="neutral"
                disabled={Boolean(starting)}
                onPress={() => void pasteFromClipboard()}
              />
            </View>
            <BigActionButton
              label={isAr ? 'فتح الملفات' : 'Files'}
              icon="folder"
              variant="neutral"
              onPress={() => setShowAllDownloads((v) => !v)}
            />
          </View>

          {/* Preview */}
          {url.trim().length > 0 ? (
            <View style={styles.previewBox}>
              {previewImage ? (
                <Image source={{ uri: previewImage }} style={styles.previewThumb} resizeMode="cover" />
              ) : null}
              <View style={styles.previewText}>
                <Text style={styles.previewTitle} numberOfLines={2}>
                  {peekLoading ? (isAr ? 'جاري التعرف على الرابط...' : 'Reading link…') : previewTitle || (isAr ? 'رابط جاهز للتحميل' : 'Link ready')}
                </Text>
                <Text style={styles.previewMeta} numberOfLines={1}>
                  {[peek?.channel, previewHost].filter(Boolean).join(' · ')}
                </Text>
              </View>
            </View>
          ) : null}

          {startError ? (
            <View style={styles.bannerWrap}>
              <Banner tone="danger" title={startError} />
            </View>
          ) : null}

          {/* Primary Actions */}
          <View style={styles.ctaStack}>
            <BigActionButton
              label={starting === 'video' ? (isAr ? 'جاري بدء تحميل الفيديو...' : 'Starting video…') : isAr ? 'تحميل الفيديو (MP4)' : 'Download Video (MP4)'}
              icon="file-video"
              variant="primary"
              disabled={Boolean(starting) || !url.trim()}
              onPress={() => void startFromUrl('video')}
            />
            <BigActionButton
              label={starting === 'audio' ? (isAr ? 'جاري بدء تحميل الصوت...' : 'Starting audio…') : isAr ? 'تحميل الصوت (MP3)' : 'Download Audio (MP3)'}
              icon="file-audio"
              variant="outline"
              disabled={Boolean(starting) || !url.trim()}
              onPress={() => void startFromUrl('audio')}
            />
            {starting ? (
              <BigActionButton
                label={isAr ? 'إلغاء القراءة' : 'Cancel reading'}
                icon="close"
                variant="ghost"
                onPress={() => {
                  cancelActiveRead();
                  setStarting(null);
                }}
              />
            ) : null}
          </View>
        </View>

        {/* Active Downloads */}
        <View style={styles.sectionBlock}>
          <Text style={styles.sectionHeading}>{isAr ? 'جاري التحميل الآن' : 'Downloading now'}</Text>
          {activeRows.length === 0 ? (
            <View style={styles.emptyCard}>
              <PixelIcon name="check" size={24} color={colors.textMuted} />
              <Text style={styles.emptyText}>
                {isAr ? 'لا توجد تحميلات جارية الآن. الصق رابطاً في الأعلى لتبدأ.' : 'Nothing downloading right now. Paste a link above to start.'}
              </Text>
            </View>
          ) : (
            activeRows.map((row) => (
              <SimpleRowCard
                key={row.key}
                row={row}
                isAr={isAr}
                onOpen={() => void handleOpenRow(row)}
                onPause={() => handlePauseRow(row)}
                onResume={() => handleResumeRow(row)}
                onDelete={() => setConfirmDelete(row)}
              />
            ))
          )}
        </View>

        {/* Completed Files */}
        <View style={styles.sectionBlock}>
          <Text style={styles.sectionHeading}>{isAr ? 'الملفات المحملة' : 'Downloaded files'}</Text>
          {doneRows.length === 0 ? (
            <View style={styles.emptyCard}>
              <PixelIcon name="folder" size={24} color={colors.textMuted} />
              <Text style={styles.emptyText}>
                {isAr ? 'الملفات المكتملة ستظهر هنا لتشغيلها أو مشاركتها بضغطة واحدة.' : 'Completed files appear here to open or share in one tap.'}
              </Text>
            </View>
          ) : (
            <>
              {visibleDone.map((row) => (
                <SimpleRowCard
                  key={row.key}
                  row={row}
                  isAr={isAr}
                  onOpen={() => void handleOpenRow(row)}
                  onShare={row.kind === 'download' ? () => void handleShareRow(row) : undefined}
                  onDelete={() => setConfirmDelete(row)}
                />
              ))}
              {doneRows.length > 4 ? (
                <BigActionButton
                  label={
                    showAllDownloads
                      ? isAr
                        ? 'عرض أقل'
                        : 'Show less'
                      : isAr
                        ? `عرض كل الملفات (${doneRows.length})`
                        : `Show all files (${doneRows.length})`
                  }
                  icon={showAllDownloads ? 'arrow-up' : 'arrow-down'}
                  variant="ghost"
                  onPress={() => setShowAllDownloads((v) => !v)}
                />
              ) : null}
            </>
          )}
        </View>

        {/* Advanced mode switch */}
        <View style={styles.footer}>
          <BigActionButton
            label={isAr ? 'الوضع المتقدم (كل الميزات)' : 'Advanced Mode (All features)'}
            icon="grid"
            variant="neutral"
            onPress={() => switchMode('advanced')}
          />
        </View>
      </ScrollView>

      {/* Simple settings dialog */}
      <Dialog
        visible={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        title={isAr ? 'إعدادات جياد البسيطة' : 'Jiyad Simple Settings'}
        icon="settings"
        actions={
          <ButtonPair>
            <Button label={isAr ? 'تم' : 'Done'} fullWidth onPress={() => setSettingsOpen(false)} />
            <Button label={isAr ? 'الوضع المتقدم' : 'Advanced mode'} variant="secondary" fullWidth onPress={() => switchMode('advanced')} />
          </ButtonPair>
        }
      >
        <View style={styles.dialogBody}>
          <Text style={styles.dialogLabel}>{isAr ? 'اللغة / Language' : 'Language / اللغة'}</Text>
          <ButtonPair>
            <Button
              label="العربية"
              variant={lang === 'ar' ? 'primary' : 'secondary'}
              fullWidth
              onPress={() => changeLanguage('ar')}
            />
            <Button
              label="English"
              variant={lang === 'en' ? 'primary' : 'secondary'}
              fullWidth
              onPress={() => changeLanguage('en')}
            />
          </ButtonPair>

          <Text style={styles.dialogLabel}>{isAr ? 'جودة الفيديو' : 'Video quality'}</Text>
          <ButtonPair>
            <Button
              label={isAr ? 'أفضل جودة' : 'Best quality'}
              variant={videoPrefs.streamQuality === '2160' ? 'primary' : 'secondary'}
              fullWidth
              onPress={() => updateBrowserPrefs({ streamQuality: '2160' as StreamQuality })}
            />
            <Button
              label="1080p"
              variant={videoPrefs.streamQuality === '1080' ? 'primary' : 'secondary'}
              fullWidth
              onPress={() => updateBrowserPrefs({ streamQuality: '1080' as StreamQuality })}
            />
          </ButtonPair>
          <ButtonPair>
            <Button
              label="720p"
              variant={videoPrefs.streamQuality === '720' ? 'primary' : 'secondary'}
              fullWidth
              onPress={() => updateBrowserPrefs({ streamQuality: '720' as StreamQuality })}
            />
            <Button
              label="480p"
              variant={videoPrefs.streamQuality === '480' ? 'primary' : 'secondary'}
              fullWidth
              onPress={() => updateBrowserPrefs({ streamQuality: '480' as StreamQuality })}
            />
          </ButtonPair>

          <View style={styles.dialogActions}>
            <BigActionButton
              label={
                update.kind === 'checking'
                  ? isAr
                    ? 'جاري البحث عن تحديث...'
                    : 'Checking for updates…'
                  : update.kind === 'upToDate'
                    ? isAr
                      ? `التطبيق محدّث (${appVersion})`
                      : `Up to date (${appVersion})`
                    : isAr
                      ? `التحقق من التحديثات (${appVersion})`
                      : `Check for updates (${appVersion})`
              }
              icon="recheck"
              variant="neutral"
              disabled={update.kind === 'checking'}
              onPress={() => void (update.kind === 'waitingForWifi' ? recheckWifiWait() : checkNow({ manual: true }))}
            />
            {update.kind === 'foreignBuild' || update.kind === 'managed' || update.kind === 'checkFailed' ? (
              <BigActionButton
                label={isAr ? 'فتح صفحة الإصدارات' : 'Open releases page'}
                icon="external"
                variant="ghost"
                onPress={() => void Linking.openURL(RELEASES_PAGE_URL)}
              />
            ) : null}
            <BigActionButton
              label={isAr ? 'فتح الإعدادات الكاملة' : 'Open full settings'}
              icon="settings"
              variant="ghost"
              onPress={() => {
                updateSettings({ uiMode: 'advanced' });
                setSettingsOpen(false);
                router.replace('/(tabs)/settings');
              }}
            />
          </View>
        </View>
      </Dialog>

      {/* Delete confirmation */}
      <Dialog
        visible={confirmDelete !== null}
        onClose={() => setConfirmDelete(null)}
        title={isAr ? 'حذف الملف نهائياً؟' : 'Delete this file permanently?'}
        icon="trash"
        actions={
          <ButtonPair>
            <Button
              label={isAr ? 'حذف' : 'Delete'}
              variant="dangerFilled"
              fullWidth
              onPress={() => void performDelete()}
            />
            <Button label={isAr ? 'إلغاء' : 'Cancel'} variant="secondary" fullWidth onPress={() => setConfirmDelete(null)} />
          </ButtonPair>
        }
      >
        <Text style={styles.dialogBodyText}>
          {confirmDelete
            ? isAr
              ? `سيتم حذف «${confirmDelete.name}» من الهاتف. لا يمكن التراجع عن ذلك.`
              : `"${confirmDelete.name}" will be deleted from your phone. This cannot be undone.`
            : ''}
        </Text>
      </Dialog>
    </SafeAreaView>
  );
}

const makeStyles = (c: ThemeColors) =>
  StyleSheet.create({
    root: { flex: 1, backgroundColor: c.bg },
    scroll: { flex: 1 },
    content: { padding: spacing.lg, paddingBottom: spacing.huge, gap: spacing.lg },
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.sm },
    brandRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, flex: 1 },
    emblem: { width: 52, height: 52, borderRadius: radius.lg, backgroundColor: c.surfaceRaised }, // design-exception: fixed brand emblem size
    brandText: { flex: 1 },
    brandTitle: { ...type.heading, fontSize: type.size.display, color: c.text },
    brandSubtitle: { ...type.body, fontSize: type.size.base, color: c.textMuted, marginTop: spacing.xs / 2 },
    headerActions: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
    langPill: {
      minHeight: SIMPLE_MIN_TOUCH,
      minWidth: SIMPLE_MIN_TOUCH,
      paddingHorizontal: spacing.md,
      borderRadius: radius.pill,
      backgroundColor: c.surfaceRaised,
      borderWidth: 1,
      borderColor: c.borderStrong,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.xs,
    },
    langPillText: { ...type.bodyStrong, fontSize: type.size.lg, color: c.accentText },
    updateCard: {
      backgroundColor: alpha(c.accent, 0.1),
      borderColor: c.accent,
      borderWidth: 1,
      borderRadius: radius.lg,
      padding: spacing.lg,
      gap: spacing.md,
    },
    updateHead: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
    updateTitle: { ...type.bodyStrong, fontSize: type.size.xl, color: c.text, flex: 1 },
    updateBody: { ...type.body, fontSize: type.size.lg, color: c.textMuted, lineHeight: 24 },
    card: {
      backgroundColor: c.surface,
      borderRadius: radius.xl,
      borderWidth: 1,
      borderColor: c.border,
      padding: spacing.xl,
      gap: spacing.lg,
    },
    sectionTitle: { ...type.heading, fontSize: type.size.xxl, color: c.text },
    sectionHint: { ...type.body, fontSize: type.size.lg, color: c.textMuted, lineHeight: 24 },
    pasteRow: { flexDirection: 'row', alignItems: 'stretch', gap: spacing.sm },
    pasteGrow: { flex: 1 },
    previewBox: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
      backgroundColor: c.surfaceRaised,
      borderRadius: radius.md,
      padding: spacing.md,
      borderWidth: 1,
      borderColor: c.border,
    },
    previewThumb: { width: 96, height: 64, borderRadius: radius.sm, backgroundColor: c.bg }, // design-exception: preview thumbnail aspect box
    previewText: { flex: 1, gap: spacing.xs },
    previewTitle: { ...type.bodyStrong, fontSize: type.size.lg, color: c.text },
    previewMeta: { ...type.body, fontSize: type.size.base, color: c.textMuted },
    bannerWrap: { marginTop: spacing.xs },
    ctaStack: { gap: spacing.md },
    bigBtn: {
      minHeight: SIMPLE_BIG_BUTTON,
      borderRadius: radius.lg,
      paddingHorizontal: spacing.xl,
      paddingVertical: spacing.md,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.md,
      borderWidth: 2,
    },
    bigBtnPrimary: { backgroundColor: c.accent, borderColor: c.accent },
    bigBtnOutline: { backgroundColor: c.surfaceRaised, borderColor: c.accentText },
    bigBtnNeutral: { backgroundColor: c.surfaceRaised, borderColor: c.borderStrong },
    bigBtnDanger: { backgroundColor: c.surface, borderColor: c.danger },
    bigBtnGhost: { backgroundColor: c.surface, borderColor: c.border },
    bigBtnPressed: { opacity: 0.85 },
    disabled: { opacity: 0.45 },
    bigBtnLabel: { ...type.bodyStrong, fontSize: type.size.xl, textAlign: 'center' },
    sectionBlock: { gap: spacing.md },
    sectionHeading: { ...type.heading, fontSize: type.size.xxl, color: c.text, paddingHorizontal: spacing.xs },
    emptyCard: {
      backgroundColor: c.surface,
      borderRadius: radius.lg,
      borderWidth: 1,
      borderColor: c.border,
      padding: spacing.xl,
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.md,
    },
    emptyText: { ...type.body, fontSize: type.size.lg, color: c.textMuted, flex: 1, lineHeight: 24 },
    itemCard: {
      backgroundColor: c.surface,
      borderRadius: radius.lg,
      borderWidth: 1,
      borderColor: c.border,
      padding: spacing.lg,
      gap: spacing.md,
    },
    itemTop: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md },
    itemIconBox: {
      width: SIMPLE_MIN_TOUCH,
      height: SIMPLE_MIN_TOUCH,
      borderRadius: radius.md,
      backgroundColor: c.surfaceRaised,
      alignItems: 'center',
      justifyContent: 'center',
    },
    itemInfo: { flex: 1, gap: spacing.xs },
    itemName: { ...type.bodyStrong, fontSize: type.size.xl, color: c.text, lineHeight: 24 },
    itemStatus: { ...type.body, fontSize: type.size.lg, color: c.download },
    itemMeta: { ...type.mono, fontSize: type.size.base, color: c.textMuted },
    itemActions: { flexDirection: 'row', alignItems: 'stretch', gap: spacing.sm, flexWrap: 'wrap' },
    itemActionGrow: { flex: 1, minWidth: 120 },
    footer: { marginTop: spacing.md },
    dialogBody: { gap: spacing.md },
    dialogLabel: { ...type.bodyStrong, fontSize: type.size.lg, color: c.textMuted },
    dialogActions: { gap: spacing.sm, marginTop: spacing.sm },
    dialogBodyText: { ...type.body, fontSize: type.size.xl, color: c.text, lineHeight: 26 },
  });
