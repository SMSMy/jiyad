// Auto-generated bilingual copy wrapper matching constants/copy.ts exports.
import * as En from '../copy.ts';
import * as Ar1 from './ar-copy-part1.ts';
import * as Ar2 from './ar-copy-part2.ts';
import * as Ar3 from './ar-copy-part3.ts';
import { applyBrand, brandValue, getActiveLanguage, makeBilingualCopy } from './index.ts';

const Ar: Record<string, any> = { ...Ar1, ...Ar2, ...Ar3 };

/** Dynamic lookup for scalar copy exports so language switches live. */
export function getScalarCopy(name: string): string {
  const en = (En as Record<string, unknown>)[name] as string;
  const ar = Ar[name] as string | undefined;
  return getActiveLanguage() === 'en' ? applyBrand(en) : applyBrand(ar ?? en);
}

export const glossary = En.glossary;

export const ACRONYMS = En.ACRONYMS;

export const PROPER_WORDS = En.PROPER_WORDS;

export const notices: typeof En.notices = makeBilingualCopy(En.notices as object, Ar.notices as any) as typeof En.notices;

export const banners: typeof En.banners = makeBilingualCopy(En.banners as object, Ar.banners as any) as typeof En.banners;

export const SEARCH_TURN_ON_MORE: typeof En.SEARCH_TURN_ON_MORE = getScalarCopy('SEARCH_TURN_ON_MORE') as typeof En.SEARCH_TURN_ON_MORE;

export const SEARCH_ADD_SOURCES: typeof En.SEARCH_ADD_SOURCES = getScalarCopy('SEARCH_ADD_SOURCES') as typeof En.SEARCH_ADD_SOURCES;

export function offSourcesSentence(...args: Parameters<typeof En.offSourcesSentence>): ReturnType<typeof En.offSourcesSentence> {
  const res = getActiveLanguage() === 'en' ? En.offSourcesSentence(...args) : (Ar.offSourcesSentence ?? En.offSourcesSentence)(...args);
  return brandValue(res) as ReturnType<typeof En.offSourcesSentence>;
}

export const empty: typeof En.empty = makeBilingualCopy(En.empty as object, Ar.empty as any) as typeof En.empty;

export const trackerListCopy: typeof En.trackerListCopy = makeBilingualCopy(En.trackerListCopy as object, Ar.trackerListCopy as any) as typeof En.trackerListCopy;

export const addTorrentFilterCopy: typeof En.addTorrentFilterCopy = makeBilingualCopy(En.addTorrentFilterCopy as object, Ar.addTorrentFilterCopy as any) as typeof En.addTorrentFilterCopy;

export const addTorrentSpaceCopy: typeof En.addTorrentSpaceCopy = makeBilingualCopy(En.addTorrentSpaceCopy as object, Ar.addTorrentSpaceCopy as any) as typeof En.addTorrentSpaceCopy;

export const spaceCheckCopy: typeof En.spaceCheckCopy = makeBilingualCopy(En.spaceCheckCopy as object, Ar.spaceCheckCopy as any) as typeof En.spaceCheckCopy;

export const addressCopy: typeof En.addressCopy = makeBilingualCopy(En.addressCopy as object, Ar.addressCopy as any) as typeof En.addressCopy;

export const historyCopy: typeof En.historyCopy = makeBilingualCopy(En.historyCopy as object, Ar.historyCopy as any) as typeof En.historyCopy;

export const noWebView: typeof En.noWebView = makeBilingualCopy(En.noWebView as object, Ar.noWebView as any) as typeof En.noWebView;

export const browserTabs: typeof En.browserTabs = makeBilingualCopy(En.browserTabs as object, Ar.browserTabs as any) as typeof En.browserTabs;

export const foundTray: typeof En.foundTray = makeBilingualCopy(En.foundTray as object, Ar.foundTray as any) as typeof En.foundTray;

export const partsRow: typeof En.partsRow = makeBilingualCopy(En.partsRow as object, Ar.partsRow as any) as typeof En.partsRow;

export const saveToCard: typeof En.saveToCard = makeBilingualCopy(En.saveToCard as object, Ar.saveToCard as any) as typeof En.saveToCard;

export const savedFoldersCopy: typeof En.savedFoldersCopy = makeBilingualCopy(En.savedFoldersCopy as object, Ar.savedFoldersCopy as any) as typeof En.savedFoldersCopy;

export const streamSheet: typeof En.streamSheet = makeBilingualCopy(En.streamSheet as object, Ar.streamSheet as any) as typeof En.streamSheet;

export const onboarding: typeof En.onboarding = makeBilingualCopy(En.onboarding as object, Ar.onboarding as any) as typeof En.onboarding;

export const addMenu: typeof En.addMenu = makeBilingualCopy(En.addMenu as object, Ar.addMenu as any) as typeof En.addMenu;

export const BROWSER_LINK_REFUSED: typeof En.BROWSER_LINK_REFUSED = getScalarCopy('BROWSER_LINK_REFUSED') as typeof En.BROWSER_LINK_REFUSED;

export const BROWSER_FILE_REFUSED: typeof En.BROWSER_FILE_REFUSED = getScalarCopy('BROWSER_FILE_REFUSED') as typeof En.BROWSER_FILE_REFUSED;

export const linkBatchCopy: typeof En.linkBatchCopy = makeBilingualCopy(En.linkBatchCopy as object, Ar.linkBatchCopy as any) as typeof En.linkBatchCopy;

export function mobileDataLine(...args: Parameters<typeof En.mobileDataLine>): ReturnType<typeof En.mobileDataLine> {
  const res = getActiveLanguage() === 'en' ? En.mobileDataLine(...args) : (Ar.mobileDataLine ?? En.mobileDataLine)(...args);
  return brandValue(res) as ReturnType<typeof En.mobileDataLine>;
}

export function mobileDataCountLine(...args: Parameters<typeof En.mobileDataCountLine>): ReturnType<typeof En.mobileDataCountLine> {
  const res = getActiveLanguage() === 'en' ? En.mobileDataCountLine(...args) : (Ar.mobileDataCountLine ?? En.mobileDataCountLine)(...args);
  return brandValue(res) as ReturnType<typeof En.mobileDataCountLine>;
}

export const keptLinkCopy: typeof En.keptLinkCopy = makeBilingualCopy(En.keptLinkCopy as object, Ar.keptLinkCopy as any) as typeof En.keptLinkCopy;

export const fontStyleCopy: typeof En.fontStyleCopy = makeBilingualCopy(En.fontStyleCopy as object, Ar.fontStyleCopy as any) as typeof En.fontStyleCopy;

export const tabsCopy: typeof En.tabsCopy = makeBilingualCopy(En.tabsCopy as object, Ar.tabsCopy as any) as typeof En.tabsCopy;

export const appIconCopy: typeof En.appIconCopy = makeBilingualCopy(En.appIconCopy as object, Ar.appIconCopy as any) as typeof En.appIconCopy;

export const errorScreenCopy: typeof En.errorScreenCopy = makeBilingualCopy(En.errorScreenCopy as object, Ar.errorScreenCopy as any) as typeof En.errorScreenCopy;

export const playCopy: typeof En.playCopy = makeBilingualCopy(En.playCopy as object, Ar.playCopy as any) as typeof En.playCopy;

export const storageCopy: typeof En.storageCopy = makeBilingualCopy(En.storageCopy as object, Ar.storageCopy as any) as typeof En.storageCopy;

export const sortByTypeCopy: typeof En.sortByTypeCopy = makeBilingualCopy(En.sortByTypeCopy as object, Ar.sortByTypeCopy as any) as typeof En.sortByTypeCopy;

export const backupCopy: typeof En.backupCopy = makeBilingualCopy(En.backupCopy as object, Ar.backupCopy as any) as typeof En.backupCopy;

export const statsCopy: typeof En.statsCopy = makeBilingualCopy(En.statsCopy as object, Ar.statsCopy as any) as typeof En.statsCopy;

export const photoCopy: typeof En.photoCopy = makeBilingualCopy(En.photoCopy as object, Ar.photoCopy as any) as typeof En.photoCopy;

export const snapchatCopy: typeof En.snapchatCopy = makeBilingualCopy(En.snapchatCopy as object, Ar.snapchatCopy as any) as typeof En.snapchatCopy;

export const quickShareCopy: typeof En.quickShareCopy = makeBilingualCopy(En.quickShareCopy as object, Ar.quickShareCopy as any) as typeof En.quickShareCopy;

export const watchCopy: typeof En.watchCopy = makeBilingualCopy(En.watchCopy as object, Ar.watchCopy as any) as typeof En.watchCopy;

export const updateCopy: typeof En.updateCopy = makeBilingualCopy(En.updateCopy as object, Ar.updateCopy as any) as typeof En.updateCopy;

export const listsCopy: typeof En.listsCopy = makeBilingualCopy(En.listsCopy as object, Ar.listsCopy as any) as typeof En.listsCopy;

export const findCopy: typeof En.findCopy = makeBilingualCopy(En.findCopy as object, Ar.findCopy as any) as typeof En.findCopy;

export const textSizeCopy: typeof En.textSizeCopy = makeBilingualCopy(En.textSizeCopy as object, Ar.textSizeCopy as any) as typeof En.textSizeCopy;

export const longNameCopy: typeof En.longNameCopy = makeBilingualCopy(En.longNameCopy as object, Ar.longNameCopy as any) as typeof En.longNameCopy;

export const starCopy: typeof En.starCopy = makeBilingualCopy(En.starCopy as object, Ar.starCopy as any) as typeof En.starCopy;

export const subtitleSettingsCopy: typeof En.subtitleSettingsCopy = makeBilingualCopy(En.subtitleSettingsCopy as object, Ar.subtitleSettingsCopy as any) as typeof En.subtitleSettingsCopy;

export const highlightCopy: typeof En.highlightCopy = makeBilingualCopy(En.highlightCopy as object, Ar.highlightCopy as any) as typeof En.highlightCopy;

export const networkAdvancedCopy: typeof En.networkAdvancedCopy = makeBilingualCopy(En.networkAdvancedCopy as object, Ar.networkAdvancedCopy as any) as typeof En.networkAdvancedCopy;

export const networkCopy: typeof En.networkCopy = makeBilingualCopy(En.networkCopy as object, Ar.networkCopy as any) as typeof En.networkCopy;

export const pageMenuCopy: typeof En.pageMenuCopy = makeBilingualCopy(En.pageMenuCopy as object, Ar.pageMenuCopy as any) as typeof En.pageMenuCopy;

export const siteSheetCopy: typeof En.siteSheetCopy = makeBilingualCopy(En.siteSheetCopy as object, Ar.siteSheetCopy as any) as typeof En.siteSheetCopy;

export const blockedPageCopy: typeof En.blockedPageCopy = makeBilingualCopy(En.blockedPageCopy as object, Ar.blockedPageCopy as any) as typeof En.blockedPageCopy;

export const loadErrorCopy: typeof En.loadErrorCopy = makeBilingualCopy(En.loadErrorCopy as object, Ar.loadErrorCopy as any) as typeof En.loadErrorCopy;

export const timeRowsCopy: typeof En.timeRowsCopy = makeBilingualCopy(En.timeRowsCopy as object, Ar.timeRowsCopy as any) as typeof En.timeRowsCopy;

export const customSizeCopy: typeof En.customSizeCopy = makeBilingualCopy(En.customSizeCopy as object, Ar.customSizeCopy as any) as typeof En.customSizeCopy;

export const PLAYLIST_COPY: typeof En.PLAYLIST_COPY = makeBilingualCopy(En.PLAYLIST_COPY as object, Ar.PLAYLIST_COPY as any) as typeof En.PLAYLIST_COPY;

export function playlistCopy(...args: Parameters<typeof En.playlistCopy>): ReturnType<typeof En.playlistCopy> {
  const res = getActiveLanguage() === 'en' ? En.playlistCopy(...args) : (Ar.playlistCopy ?? En.playlistCopy)(...args);
  return brandValue(res) as ReturnType<typeof En.playlistCopy>;
}

export const signInCopy: typeof En.signInCopy = makeBilingualCopy(En.signInCopy as object, Ar.signInCopy as any) as typeof En.signInCopy;

export function videoReadErrorTitle(...args: Parameters<typeof En.videoReadErrorTitle>): ReturnType<typeof En.videoReadErrorTitle> {
  const res = getActiveLanguage() === 'en' ? En.videoReadErrorTitle(...args) : (Ar.videoReadErrorTitle ?? En.videoReadErrorTitle)(...args);
  return brandValue(res) as ReturnType<typeof En.videoReadErrorTitle>;
}

export const RELINK: typeof En.RELINK = makeBilingualCopy(En.RELINK as object, Ar.RELINK as any) as typeof En.RELINK;

export const videoSitesCopy: typeof En.videoSitesCopy = makeBilingualCopy(En.videoSitesCopy as object, Ar.videoSitesCopy as any) as typeof En.videoSitesCopy;

export const longerFileCopy: typeof En.longerFileCopy = makeBilingualCopy(En.longerFileCopy as object, Ar.longerFileCopy as any) as typeof En.longerFileCopy;

export const existingFilesCopy: typeof En.existingFilesCopy = makeBilingualCopy(En.existingFilesCopy as object, Ar.existingFilesCopy as any) as typeof En.existingFilesCopy;

export const audioCopy: typeof En.audioCopy = makeBilingualCopy(En.audioCopy as object, Ar.audioCopy as any) as typeof En.audioCopy;

export const notificationsCopy: typeof En.notificationsCopy = makeBilingualCopy(En.notificationsCopy as object, Ar.notificationsCopy as any) as typeof En.notificationsCopy;

export const notificationPreviewCopy: typeof En.notificationPreviewCopy = makeBilingualCopy(En.notificationPreviewCopy as object, Ar.notificationPreviewCopy as any) as typeof En.notificationPreviewCopy;

export const feedsTabOffCopy: typeof En.feedsTabOffCopy = makeBilingualCopy(En.feedsTabOffCopy as object, Ar.feedsTabOffCopy as any) as typeof En.feedsTabOffCopy;

export const queueCopy: typeof En.queueCopy = makeBilingualCopy(En.queueCopy as object, Ar.queueCopy as any) as typeof En.queueCopy;

export const transfersMenuCopy: typeof En.transfersMenuCopy = makeBilingualCopy(En.transfersMenuCopy as object, Ar.transfersMenuCopy as any) as typeof En.transfersMenuCopy;

export const refreshCopy: typeof En.refreshCopy = makeBilingualCopy(En.refreshCopy as object, Ar.refreshCopy as any) as typeof En.refreshCopy;

export const filesMissingCopy: typeof En.filesMissingCopy = makeBilingualCopy(En.filesMissingCopy as object, Ar.filesMissingCopy as any) as typeof En.filesMissingCopy;

export const copiedCopy: typeof En.copiedCopy = makeBilingualCopy(En.copiedCopy as object, Ar.copiedCopy as any) as typeof En.copiedCopy;

export const recognisedCopy: typeof En.recognisedCopy = makeBilingualCopy(En.recognisedCopy as object, Ar.recognisedCopy as any) as typeof En.recognisedCopy;

export const torrentLinkCopy: typeof En.torrentLinkCopy = makeBilingualCopy(En.torrentLinkCopy as object, Ar.torrentLinkCopy as any) as typeof En.torrentLinkCopy;

export const existingFile: typeof En.existingFile = makeBilingualCopy(En.existingFile as object, Ar.existingFile as any) as typeof En.existingFile;

export const messageBarCopy: typeof En.messageBarCopy = makeBilingualCopy(En.messageBarCopy as object, Ar.messageBarCopy as any) as typeof En.messageBarCopy;

export const workRowCopy: typeof En.workRowCopy = makeBilingualCopy(En.workRowCopy as object, Ar.workRowCopy as any) as typeof En.workRowCopy;

export const folderViewCopy: typeof En.folderViewCopy = makeBilingualCopy(En.folderViewCopy as object, Ar.folderViewCopy as any) as typeof En.folderViewCopy;

export const connectionTest: typeof En.connectionTest = makeBilingualCopy(En.connectionTest as object, Ar.connectionTest as any) as typeof En.connectionTest;
