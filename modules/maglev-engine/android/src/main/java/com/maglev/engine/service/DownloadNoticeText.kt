package com.maglev.engine.service

import com.maglev.engine.util.LangText

/**
 * Every word the download notifications show, with no Android types so JVM tests can check them (the twin of
 * `QueueText` for the video queue). The model decides which line applies; this object only spells it.
 */
object DownloadNoticeText {
    /** U+00B7 with a space each side, the separator in every line. */
    const val SEP = " · "
    private const val ELLIPSIS = "…"
    private const val UP = "↑"
    private const val DOWN = "↓"

    /** Longest name shown in a row before it is cut in the middle. */
    const val NAME_MAX = 40

    val STOP_MAGLEV: String get() = LangText.pickAr("Stop Maglev", "إيقاف جياد")
    val OPEN: String get() = LangText.pickAr("Open", "فتح")
    val PAUSE_ALL: String get() = LangText.pickAr("Pause all", "إيقاف الكل مؤقتاً")
    val RESUME_ALL: String get() = LangText.pickAr("Resume all", "استئناف الكل")
    val STOP_BOOST: String get() = LangText.pickAr("Stop Boost mode", "إيقاف وضع التعزيز")
    val UNLOCK_TO_SEE_MORE: String get() = LangText.pickAr("Unlock to see more", "افتح القفل لعرض المزيد")
    val EACH_HAS_OWN: String get() = LangText.pickAr("Each has its own notification", "لكل عنصر إشعاره الخاص")

    /** The same text the app shows (`SpeedText`, twin of `formatSpeed`). */
    fun speed(bps: Long): String = SpeedText.format(bps)

    /** "12 min" style, without the word "left". Null when unknown. */
    fun eta(secs: Long): String? = when {
        secs < 0 -> null
        secs < 60 -> LangText.pickAr("under 1 min", "أقل من دقيقة")
        secs < 3600 -> LangText.pickAr("${(secs + 59) / 60} min", "${(secs + 59) / 60} د")
        secs < 86_400 -> {
            val h = secs / 3600
            val m = (secs % 3600) / 60
            if (m == 0L) LangText.pickAr("$h h", "$h س") else LangText.pickAr("$h h $m min", "$h س $m د")
        }
        else -> LangText.pickAr("${secs / 86_400} d ${(secs % 86_400) / 3600} h", "${secs / 86_400} ي ${(secs % 86_400) / 3600} س")
    }

    /** "about 4 min left"; "under 1 min left" is already approximate, so it takes no "about". Null when unknown. */
    fun etaAbout(secs: Long): String? {
        val e = eta(secs) ?: return null
        return if (secs < 60) LangText.pickAr("$e left", "المتبقي $e") else LangText.pickAr("about $e left", "المتبقي حوالي $e")
    }

    /**
     * A name longer than [NAME_MAX] is cut in the middle so the extension stays: the result is exactly [NAME_MAX]
     * characters. A surrogate pair is never split.
     */
    fun cutName(name: String, max: Int = NAME_MAX): String {
        if (name.length <= max) return name
        val keep = max - 1
        var head = (keep + 1) / 2
        var tail = keep - head
        if (head > 0 && Character.isHighSurrogate(name[head - 1])) head--
        if (tail > 0 && Character.isLowSurrogate(name[name.length - tail])) tail--
        return name.substring(0, head) + ELLIPSIS + name.substring(name.length - tail)
    }

    // region summary

    /** One download: the name is the title. */
    fun oneText(pct: Int, bps: Long, etaSecs: Long): String = listOfNotNull(
        if (pct >= 0) "$pct%" else null,
        speed(bps),
        eta(etaSecs)?.let { LangText.pickAr("$it left", "المتبقي $it") },
    ).joinToString(SEP)

    /** "3 on the way · 12.4 MB/s · about 4 min left". */
    fun severalTitle(count: Int, bps: Long, etaSecs: Long): String = LangText.pickAr(
        listOfNotNull("$count on the way", speed(bps), etaAbout(etaSecs)).joinToString(SEP),
        listOfNotNull("$count قيد التنزيل", speed(bps), etaAbout(etaSecs)).joinToString(SEP),
    )

    /** "2 on the way · 1 saved". */
    fun savedTitle(onWay: Int, saved: Int): String = LangText.pickAr(
        "$onWay on the way$SEP$saved saved",
        "$onWay قيد التنزيل$SEP$saved محفوظ",
    )

    /** "9.1 MB/s · about 3 min left". */
    fun speedEtaText(bps: Long, etaSecs: Long): String =
        listOfNotNull(speed(bps), etaAbout(etaSecs)).joinToString(SEP)

    /** "1 on the way · 1 seeding · 1 reading", with any 0 part left out and a saved count last. */
    fun mixedTitle(onWay: Int, seeding: Int, reading: Int, saved: Int): String = LangText.pickAr(
        listOfNotNull(
            if (onWay > 0) "$onWay on the way" else null,
            if (seeding > 0) "$seeding seeding" else null,
            if (reading > 0) "$reading reading" else null,
            if (saved > 0) "$saved saved" else null,
        ).joinToString(SEP),
        listOfNotNull(
            if (onWay > 0) "$onWay قيد التنزيل" else null,
            if (seeding > 0) "$seeding بذرة" else null,
            if (reading > 0) "$reading قراءة" else null,
            if (saved > 0) "$saved محفوظ" else null,
        ).joinToString(SEP),
    )

    /** "2.1 MB/s down · 180 KB/s up"; empty when nothing moves. */
    fun mixedText(downBps: Long, upBps: Long): String = LangText.pickAr(
        listOfNotNull(
            if (downBps > 0) "${speed(downBps)} down" else null,
            if (upBps > 0) "${speed(upBps)} up" else null,
        ).joinToString(SEP),
        listOfNotNull(
            if (downBps > 0) "${speed(downBps)} تنزيل" else null,
            if (upBps > 0) "${speed(upBps)} رفع" else null,
        ).joinToString(SEP),
    )

    fun everyOwnTitle(count: Int): String = LangText.pickAr("$count on the way", "$count قيد التنزيل")

    // endregion

    // region rows

    fun rowDownloading(name: String, pct: Int, bytesSoFar: Long): String =
        cutName(name) + SEP + (if (pct >= 0) "$pct%" else CompletionPolicy.size(bytesSoFar))

    fun rowSeeding(name: String, upBps: Long): String =
        cutName(name) + SEP + LangText.pickAr("Seeding $UP ${speed(upBps)}", "بث $UP ${speed(upBps)}")
    fun rowReading(host: String): String = cutName(host) + SEP + LangText.pickAr("Reading$ELLIPSIS", "جاري القراءة$ELLIPSIS")
    fun rowQueued(name: String): String = cutName(name) + SEP + LangText.pickAr("Waiting", "في الانتظار")
    fun rowChecking(name: String): String = cutName(name) + SEP + LangText.pickAr("Checking$ELLIPSIS", "جاري الفحص$ELLIPSIS")
    fun rowLooking(name: String): String = cutName(name) + SEP + LangText.pickAr("Looking for info$ELLIPSIS", "جاري البحث عن المعلومات$ELLIPSIS")
    fun moreRow(count: Int): String = LangText.pickAr("+$count more", "+$count أخرى")

    // endregion

    // region states with no downloads on the way

    /**
     * Nothing runs and something waits on a rule. It wins over a pause by you: those downloads go on by themselves, which
     * is the news, and a download you paused by hand stays paused whatever this notification says.
     */
    private fun rulesOnly(s: TransferSummary) = s.busy == 0 && s.pausedByRules > 0

    internal fun reasonLabel(reason: String?): String = when (reason) {
        "battery" -> LangText.pickAr("battery", "البطارية")
        "charging_only" -> LangText.pickAr("charging", "الشاحن")
        "storage_full" -> LangText.pickAr("free space", "المساحة الفارغة")
        "storage_unavailable" -> LangText.pickAr("the SD card", "بطاقة SD")
        "network_unvalidated" -> LangText.pickAr("internet", "الإنترنت")
        "vpn_required" -> LangText.pickAr("VPN", "VPN")
        else -> LangText.pickAr("Wi-Fi", "Wi-Fi")
    }

    /**
     * The title for every state the new lines above don't cover: seeding only, paused, waiting on a rule, the schedule,
     * checking, looking for info, waiting for a slot. The same words as before the summary was redone.
     */
    fun stateTitle(s: TransferSummary): String {
        val name = s.primaryName?.takeIf { it.isNotBlank() } ?: LangText.pickAr("Download", "تنزيل")
        return when {
            s.downloading == 1 -> name
            s.downloading > 1 -> LangText.pickAr("$name +${s.downloading - 1} more", "$name +${s.downloading - 1} أخرى")
            s.seeding > 0 -> if (s.seeding == 1) LangText.pickAr("Seeding 1 torrent", "بث تورنت واحد") else LangText.pickAr("Seeding ${s.seeding} torrents", "بث ${s.seeding} تورنتات")
            rulesOnly(s) && s.ruleReason == "seed_metered" -> LangText.pickAr("Paused: seeding waits for Wi-Fi", "متوقف مؤقتاً: البث ينتظر Wi-Fi")
            rulesOnly(s) && s.ruleReason == "storage_full" -> StorageGuard.PAUSED_TITLE
            rulesOnly(s) -> LangText.pickAr("Paused: waiting for ${reasonLabel(s.ruleReason)}", "متوقف مؤقتاً: ينتظر ${reasonLabel(s.ruleReason)}")
            s.busy == 0 && s.pausedBySchedule > 0 -> LangText.pickAr("Scheduled pause", "إيقاف مجدول")
            s.busy == 0 && s.pausedByUser > 0 -> if (s.pausedByUser == 1) LangText.pickAr("Paused · 1 download", "متوقف مؤقتاً · تنزيل واحد") else LangText.pickAr("Paused · ${s.pausedByUser} downloads", "متوقف مؤقتاً · ${s.pausedByUser} تنزيلات")
            else -> LangText.pickAr("Maglev", "جياد")
        }
    }

    /** "3 downloads will go on by themselves". */
    fun goOnByThemselves(count: Int): String =
        if (count == 1) LangText.pickAr("1 download will go on by itself", "سينطلق تنزيل واحد تلقائياً")
        else LangText.pickAr("$count downloads will go on by themselves", "ستنطلق $count تنزيلات تلقائياً")

    /** Empty string means no content text. */
    fun stateText(s: TransferSummary): String = when {
        s.downloading == 1 -> oneText(s.downloadingPct, s.downBps, s.primaryEtaSecs)
        s.downloading > 1 -> LangText.pickAr("${s.downloading} downloading$SEP$DOWN ${speed(s.downBps)}", "${s.downloading} قيد التنزيل$SEP$DOWN ${speed(s.downBps)}")
        s.seeding > 0 -> "$UP ${speed(s.upBps)}"
        rulesOnly(s) && s.ruleReason == "storage_full" -> StorageGuard.PAUSED_TEXT
        rulesOnly(s) && s.ruleReason == "vpn_required" -> LangText.pickAr("Turn on your VPN to go on", "فعّل VPN للمتابعة")
        rulesOnly(s) -> goOnByThemselves(s.pausedByRules)
        s.busy == 0 && s.pausedBySchedule > 0 -> s.scheduleResumeAt?.let { LangText.pickAr("Resumes $it", "يستأنف $it") } ?: ""
        s.lookingForInfo -> LangText.pickAr("Looking for torrent info$ELLIPSIS", "جاري البحث عن معلومات التورنت$ELLIPSIS")
        s.checking > 0 -> LangText.pickAr("Checking files$ELLIPSIS", "جاري فحص الملفات$ELLIPSIS")
        s.queued > 0 -> LangText.pickAr("Waiting for a free slot", "في انتظار فتحة متاحة")
        // Resume all starts only what Pause all stopped, so it is offered (and named) only when Pause all stopped something.
        s.pausedByAll > 0 -> LangText.pickAr("Tap Resume all to continue", "اضغط استئناف الكل للمتابعة")
        else -> ""
    }

    // endregion

    // region followed items' own notices

    val PAUSE: String get() = LangText.pickAr("Pause", "إيقاف مؤقت")
    val RESUME: String get() = LangText.pickAr("Resume", "استئناف")
    val CANCEL: String get() = LangText.pickAr("Cancel", "إلغاء")
    val CHILD_QUEUED: String get() = LangText.pickAr("Waiting for a free slot", "في انتظار فتحة متاحة")
    val CHILD_CHECKING: String get() = LangText.pickAr("Checking files$ELLIPSIS", "جاري فحص الملفات$ELLIPSIS")
    val CHILD_LOOKING: String get() = LangText.pickAr("Looking for info$ELLIPSIS", "جاري البحث عن المعلومات$ELLIPSIS")
    val CHILD_FINISHING: String get() = LangText.pickAr("Finishing the file$ELLIPSIS", "جاري إنهاء الملف$ELLIPSIS")

    /** "Paused · 45%"; just "Paused" when the size is unknown. */
    fun childPaused(pct: Int): String =
        if (pct >= 0) LangText.pickAr("Paused$SEP$pct%", "متوقف مؤقتاً$SEP$pct%")
        else LangText.pickAr("Paused", "متوقف مؤقتاً")

    /** "Waiting for Wi-Fi · 45%": a rule holds it and it goes on by itself. */
    fun childWaitingRule(reason: String?, pct: Int): String {
        val w = LangText.pickAr("Waiting for ${reasonLabel(reason)}", "بانتظار ${reasonLabel(reason)}")
        return if (pct >= 0) "$w$SEP$pct%" else w
    }

    // endregion

    // region lock screen (public versions)

    /** "3 on the way · 12.4 MB/s": no names. */
    fun publicOnWay(count: Int, bps: Long): String =
        LangText.pickAr("$count on the way$SEP${speed(bps)}", "$count قيد التنزيل$SEP${speed(bps)}")

    /** A followed or child notification. */
    fun publicChild(pct: Int): String =
        if (pct >= 0) LangText.pickAr("1 download$SEP$pct%", "تنزيل واحد$SEP$pct%")
        else LangText.pickAr("1 download", "تنزيل واحد")

    // endregion

    // region batch done

    /** The sound line. [stopped] and [paused] are the batch's items that didn't make it. */
    fun batchTitle(saved: List<String>, stopped: Int, paused: Int): String = when {
        stopped == 0 && paused == 0 && saved.size == 1 -> saved[0]
        stopped == 0 && paused == 0 -> LangText.pickAr("All saved$SEP${saved.size} files", "تم حفظ الكل$SEP${saved.size} ملفات")
        else -> LangText.pickAr(
            listOfNotNull(
                "${saved.size} saved",
                if (stopped > 0) "$stopped stopped" else null,
                if (paused > 0) "$paused paused" else null,
            ).joinToString(SEP),
            listOfNotNull(
                "${saved.size} محفوظ",
                if (stopped > 0) "$stopped متوقف" else null,
                if (paused > 0) "$paused متوقف مؤقتاً" else null,
            ).joinToString(SEP),
        )
    }

    /** "Saved · 1.4 GB" for one file, else the names, comma-separated. */
    fun batchText(saved: List<String>, sizeBytes: Long, single: Boolean): String =
        if (single) {
            if (sizeBytes > 0) LangText.pickAr("Saved$SEP${CompletionPolicy.size(sizeBytes)}", "تم الحفظ$SEP${CompletionPolicy.size(sizeBytes)}")
            else LangText.pickAr("Saved", "تم الحفظ")
        } else saved.joinToString(", ")

    /** The notice for a finished file that could not be moved into the person's folder. Same words as the row. */
    val COPY_FAILED: String get() = LangText.pickAr("Couldn't save to your folder. Pick the folder again in Storage settings.", "تعذّر الحفظ في مجلدك. اختر المجلد مرة أخرى في إعدادات التخزين.")
    val STORAGE_SETTINGS: String get() = LangText.pickAr("Storage settings", "إعدادات التخزين")

    /** Names in the expanded view: up to 5. */
    const val BATCH_LINES = 5

    fun batchPublic(savedCount: Int, allSaved: Boolean): String = when {
        savedCount == 1 -> LangText.pickAr("1 file saved", "تم حفظ ملف واحد")
        allSaved -> LangText.pickAr("All saved$SEP$savedCount files", "تم حفظ الكل$SEP$savedCount ملفات")
        else -> LangText.pickAr("$savedCount files saved", "تم حفظ $savedCount ملفات")
    }

    // endregion
}
