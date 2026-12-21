import { makeBilingualCopy, type LooseCopy } from './index.ts';

const EN = {
  clipboardEmpty: 'Your clipboard is empty.',
  clipboardFailed: "Couldn't read the clipboard.",
  torrentAdded: 'Torrent added to downloads.',
  torrentDuplicate: 'This torrent is already added.',
  downloadStarted: 'Download started.',
  downloadDuplicate: 'This file is already in your list.',
  videoStarted: 'Video download started.',
  videoDuplicate: 'This video is already added.',
  audioStarted: 'Audio (MP3) download started.',
  audioDuplicate: 'This audio file is already added.',
  openFailed: "Couldn't open this file.",
  shareFailed: "Couldn't share this file.",
} as const;

const AR: LooseCopy<typeof EN> = {
  clipboardEmpty: 'الحافظة فارغة.',
  clipboardFailed: 'تعذرت قراءة الحافظة.',
  torrentAdded: 'تمت إضافة التورنت للتحميل.',
  torrentDuplicate: 'هذا التورنت موجود بالفعل.',
  downloadStarted: 'تم بدء التحميل.',
  downloadDuplicate: 'هذا الملف موجود بالفعل.',
  videoStarted: 'تم بدء تحميل الفيديو.',
  videoDuplicate: 'هذا الفيديو موجود بالفعل.',
  audioStarted: 'تم بدء تحميل الصوت (MP3).',
  audioDuplicate: 'هذا الملف الصوتي موجود بالفعل.',
  openFailed: 'لا يوجد تطبيق مناسب لفتح هذا الملف.',
  shareFailed: 'تعذرت مشاركة الملف.',
};

export const simpleCopy = makeBilingualCopy(EN, AR);
