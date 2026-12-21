package com.maglev.engine.service

import com.maglev.engine.util.LangText
import java.util.Locale

/** Pure rules and text for the "Download finished" notification. */
object CompletionPolicy {
    /**
     * Notify on the `finished` false to true edge, and only when this torrent was seen DOWNLOADING since it was
     * last unfinished. A recheck, a move, an app restart (prev is null) or an already-complete add never notifies.
     * [quiet] is true when the torrent was finished and the user removed files from it: the pieces those files
     * shared with their neighbours download again, and finishing that is not a new download.
     */
    fun shouldNotify(prevFinished: Boolean?, finished: Boolean, sawDownloading: Boolean, quiet: Boolean = false): Boolean =
        prevFinished == false && finished && sawDownloading && !quiet

    /** "Downloaded · 1.4 GB". Without a known size, just "Downloaded". */
    fun body(sizeBytes: Long): String =
        if (sizeBytes > 0) LangText.pickAr("Downloaded · ${size(sizeBytes)}", "تم التنزيل · ${size(sizeBytes)}")
        else LangText.pickAr("Downloaded", "تم التنزيل")

    fun summaryTitle(count: Int): String =
        if (count == 1) LangText.pickAr("1 download finished", "اكتمل تنزيل واحد")
        else LangText.pickAr("$count downloads finished", "اكتملت $count تنزيلات")

    /** Binary units, same style as [Notifications.speed]. */
    fun size(bytes: Long): String {
        val v = bytes.toDouble()
        return when {
            v >= 1024.0 * 1024 * 1024 * 1024 -> String.format(Locale.US, "%.1f TB", v / (1024.0 * 1024 * 1024 * 1024))
            v >= 1024.0 * 1024 * 1024 -> String.format(Locale.US, "%.1f GB", v / (1024.0 * 1024 * 1024))
            v >= 1024.0 * 1024 -> String.format(Locale.US, "%.1f MB", v / (1024.0 * 1024))
            v >= 1024.0 -> String.format(Locale.US, "%.0f KB", v / 1024.0)
            else -> "$bytes B"
        }
    }
}
