package com.maglev.engine.share

import com.maglev.engine.util.LangText

/** Card copy. Mirrors `quickShareCopy` in constants/copy.ts; scripts/test-quick-share.js keeps the two equal. */
object QuickShareText {
    private const val EN_COPY_DETAILS = "Copy details"
    private const val EN_PHOTO = "Photo"
    private const val EN_ALL = "All"

    val GETTING_DETAILS: String get() = LangText.pick("Getting details…", "جاري جلب التفاصيل…")
    val MAGNET_NAME: String get() = LangText.pick("Magnet link", "رابط مغناطيسي")
    val TORRENT_NAME: String get() = LangText.pick("Torrent file", "ملف تورنت")
    val ADDING: String get() = LangText.pick("Adding…", "جاري الإضافة…")
    val SIZE_UNKNOWN: String get() = LangText.pick("Size unknown", "الحجم غير معروف")
    val SAVES_TO: String get() = LangText.pick("Saves to", "يُحفظ في")
    val DOWNLOAD: String get() = LangText.pick("Download", "تنزيل")
    val DOWNLOAD_ANYWAY: String get() = LangText.pick("Download anyway", "تنزيل على أي حال")
    val OPEN_IN_MAGLEV: String get() = LangText.pick("Open in Maglev", "فتح في جياد")
    val FREE_UP_SPACE: String get() = LangText.pick("Free up space", "تحرير مساحة")
    val FIND_VIDEOS: String get() = LangText.pick("Find videos on this page", "البحث عن فيديوهات في هذه الصفحة")
    val CLOSE: String get() = LangText.pick("Close", "إغلاق")
    val CANCEL: String get() = LangText.pick("Cancel", "إلغاء")
    val WEB_PAGE: String get() = LangText.pick("This is a web page, not a file", "هذه صفحة ويب وليست ملفاً")
    val CHECKING: String get() = LangText.pick("Checking the link…", "جاري التحقق من الرابط…")
    val SERVER_BUSY: String get() = LangText.pick("The server is busy", "الخادم مشغول")
    val COULD_NOT_CHECK: String get() = LangText.pick("Couldn't check this link", "تعذّر التحقق من هذا الرابط")
    val TRY_AGAIN: String get() = LangText.pick("Try again", "حاول مرة أخرى")
    val PASTE_ANOTHER: String get() = LangText.pick("Paste another link", "لصق رابط آخر")

    /** The card's title over a share link's own words (`SHARE_*`, http_dl/share_link.rs), short enough for one line. */
    fun shareTitle(code: String): String = when (code) {
        "SHARE_PRIVATE" -> LangText.pick("Private file", "ملف خاص")
        "SHARE_QUOTA" -> LangText.pick("Too many downloads today", "تنزيلات كثيرة جداً اليوم")
        "SHARE_NOT_A_FILE" -> LangText.pick("Not a download", "ليس ملفاً للتنزيل")
        "SHARE_FOLDER" -> LangText.pick("A folder, not a file", "مجلد وليس ملفاً")
        "SHARE_GONE" -> LangText.pick("Couldn't find the file", "تعذّر العثور على الملف")
        else -> LangText.pick("Couldn't find the file", "تعذّر العثور على الملف")
    }
    val NO_LINK: String get() = LangText.pick("No link in what you shared", "لا يوجد رابط في ما شاركته")
    val COPY_DETAILS: String get() = LangText.pick(EN_COPY_DETAILS, "نسخ التفاصيل")
    val DETAILS_COPIED: String get() = LangText.pick("Copied. Paste it into your bug report.", "تم النسخ. الصقه في تقرير الخطأ.")
    val ALREADY_IN: String get() = LangText.pick("Already in Maglev", "موجود بالفعل في جياد")
    val ADD_TO_QUEUE: String get() = LangText.pick("Add to queue", "إضافة إلى قائمة الانتظار")
    val ADDED_TO_QUEUE: String get() = LangText.pick("Added to queue", "تمت الإضافة إلى قائمة الانتظار")
    val ADDING_TO_QUEUE: String get() = LangText.pick("Adding to queue", "جاري الإضافة إلى قائمة الانتظار")
    val ADDED: String get() = LangText.pick("Added to Maglev", "تمت الإضافة إلى جياد")
    val ADDED_SERVICE_LATER: String get() = LangText.pick("Added to Maglev. It starts when you open the app.", "تمت الإضافة إلى جياد. سيبدأ عند فتح التطبيق.")
    val COULD_NOT_ADD: String get() = LangText.pick("Couldn't add that. Try again.", "تعذّر إضافة ذلك. حاول مرة أخرى.")
    val ENGINE_FAILED: String get() = LangText.pick("Maglev couldn't start. Open the app and try again.", "تعذّر تشغيل جياد. افتح التطبيق وحاول مرة أخرى.")

    /** The low-space line: the space to free, as formatted by the card. Mirrors `quickShareCopy.notEnoughSpace`. */
    fun notEnoughSpace(shortfall: String, othersPending: Boolean): String = LangText.pick(
        "Not enough space. Free up $shortfall to download this." + if (othersPending) " Your other downloads are using the rest." else "",
        "لا توجد مساحة كافية. حرّر $shortfall لتنزيل هذا." + if (othersPending) " تنزيلاتك الأخرى تستخدم المساحة المتبقية." else "",
    )

    /** A magnet sent to the default debrid service; it reaches the service a few seconds later. Mirrors `quickShareCopy.sendingTo`. */
    fun sendingTo(service: String): String = LangText.pick("Sending to $service", "جاري الإرسال إلى $service")

    /** Some files of a share were skipped. [total] is how many the user shared. Mirrors `quickShareCopy.someKept`. */
    fun someKept(kept: Int, total: Int): String = LangText.pick(
        "Added $kept of $total files. The rest couldn't be read.",
        "تمت إضافة $kept من $total ملفات. تعذّرت قراءة البقية.",
    )

    // The Quick card for a video link. Mirrors `quickShareCopy.video`.
    val EXPERIMENTAL: String get() = LangText.pick("Experimental", "تجريبي")
    val READING_VIDEO: String get() = LangText.pick("Reading the video…", "جاري قراءة الفيديو…")
    val LOOKING_FOR_VIDEO: String get() = LangText.pick("Looking for a video on this page…", "جاري البحث عن فيديو في هذه الصفحة…")
    val READING_PLAYLIST: String get() = LangText.pick("Reading the playlist…", "جاري قراءة قائمة التشغيل…")
    val STILL_READING: String get() = LangText.pick("Still reading. Some sites take a while.", "ما زال جاري القراءة. بعض المواقع تستغرق وقتاً أطول.")
    val DOWNLOAD_AFTER_READ: String get() = LangText.pick("Download saves it as soon as it's read.", "سيُحفظ عند الانتهاء من القراءة فوراً.")
    val GETTING_READY: String get() = LangText.pick("Getting video support ready…", "جاري تجهيز دعم الفيديو…")
    val MORE_OPTIONS: String get() = LangText.pick("More options", "خيارات أكثر")
    val PICK_QUALITY: String get() = LangText.pick("Pick a quality", "اختر الجودة")
    val READ_THIS_VIDEO: String get() = LangText.pick("Read this video", "قراءة هذا الفيديو")
    val PAGE_LINK_TITLE: String get() = LangText.pick("A link to a video page", "رابط لصفحة فيديو")
    val PART_OF_PLAYLIST: String get() = LangText.pick("Part of a playlist", "جزء من قائمة تشغيل")
    val GET_PLAYLIST: String get() = LangText.pick("Get the playlist", "جلب قائمة التشغيل")
    val CHOOSE_VIDEOS: String get() = LangText.pick("Choose videos", "اختيار فيديوهات")
    val CHOOSE_SONGS: String get() = LangText.pick("Choose songs", "اختيار أغانٍ")
    val OPEN_IN_BROWSER: String get() = LangText.pick("Open in Maglev's browser", "فتح في متصفح جياد")
    val UPDATE_NOW: String get() = LangText.pick("Update now", "تحديث الآن")
    val ADDING_TO_MAGLEV: String get() = LangText.pick("Adding to Maglev", "جاري الإضافة إلى جياد")
    val SLOW_TITLE: String get() = LangText.pick("This site is taking too long", "هذا الموقع يستغرق وقتاً طويلاً")
    val SLOW_BODY: String get() = LangText.pick("Maglev keeps trying for a little longer. You can also open it in Maglev's browser.", "سيواصل جياد المحاولة قليلاً. يمكنك أيضاً فتحه في متصفح جياد.")
    val PLAYLIST_TITLE: String get() = LangText.pick("This link is a playlist", "هذا الرابط قائمة تشغيل")
    val PLAYLIST_BODY: String get() = LangText.pick("Choose which videos to download.", "اختر الفيديوهات التي تريد تنزيلها.")
    val TOO_LONG_BODY: String get() = LangText.pick("Try again, or open it in Maglev's browser.", "حاول مرة أخرى أو افتحه في متصفح جياد.")
    val NO_SPACE_TITLE: String get() = LangText.pick("Not enough space for this video", "لا توجد مساحة كافية لهذا الفيديو")
    val ALREADY_BODY: String get() = LangText.pick("It's in Transfers.", "إنه في عمليات النقل.")
    val SHOW: String get() = LangText.pick("Show", "عرض")
    // Download right away: the bar, and the lines a card shows when the share opened it anyway. Mirrors
    // `quickShareCopy.bar` and `quickShareCopy.video` in constants/copy.ts.
    val BAR_STARTS_LATER: String get() = LangText.pick("It starts when you open the app.", "سيبدأ عند فتح التطبيق.")
    val BAR_ALREADY: String get() = LangText.pick("Already adding this video", "جاري إضافة هذا الفيديو بالفعل")
    val BAR_CANCELLED: String get() = LangText.pick("Canceled", "أُلغي")
    val UNDO: String get() = LangText.pick("Undo", "تراجع")
    val ASK_HINT: String get() = LangText.pick("You chose Ask each time for video quality. To download without this card, pick a quality in Settings › Video sites.", "اخترت «اسأل في كل مرة» لجودة الفيديو. للتنزيل دون هذه البطاقة، اختر جودة من الإعدادات › مواقع الفيديو.")
    val CHANGE: String get() = LangText.pick("Change", "تغيير")
    val NEEDS_NOTIFICATIONS: String get() = LangText.pick("Download right away needs notifications. Turn them on in Settings.", "التنزيل الفوري يحتاج إلى الإشعارات. فعّلها في الإعدادات.")
    /** The bar's muted line before anything is read: the site and what will be saved, never a claim about the video. */
    fun barLine(site: String, what: String): String = LangText.pick("$site · $what", "$site · $what")
    val STORAGE_TITLE: String get() = LangText.pick("Maglev can't save to your download folder", "تعذّر على جياد الحفظ في مجلد التنزيلات")
    val STORAGE_BODY: String get() = LangText.pick("Pick the folder again in Storage settings.", "اختر المجلد مرة أخرى في إعدادات التخزين.")
    val OPEN_STORAGE: String get() = LangText.pick("Storage settings", "إعدادات التخزين")

    // Sign-in for video sites. Mirrors `signInCopy` in constants/copy.ts (the card's words).
    val NEEDS_TITLE_SHORT: String get() = LangText.pick("Needs your account", "يحتاج إلى حسابك")
    val SIGN_IN_CAPTION: String get() = LangText.pick("Opens Maglev's browser. Come back here when you're done.", "يفتح متصفح جياد. عُد إلى هنا عند الانتهاء.")
    val TRY_WITH_ACCOUNT: String get() = LangText.pick("Try again with my account", "حاول مرة أخرى باستخدام حسابي")
    val ANOTHER_ACCOUNT: String get() = LangText.pick("Sign in with another account", "تسجيل الدخول بحساب آخر")
    val OTHER_WAYS: String get() = LangText.pick("Use a cookies file", "استخدام ملف تعريف الارتباط (كوكيز)")
    val OPEN_COOKIES_FILE: String get() = LangText.pick("Open cookies file", "فتح ملف الكوكيز")
    val OPEN_SETTINGS: String get() = LangText.pick("Open settings", "فتح الإعدادات")
    val OPEN: String get() = LangText.pick("Open", "فتح")
    val YES: String get() = LangText.pick("Yes", "نعم")
    val NO: String get() = LangText.pick("No", "لا")
    val YT_RISK: String get() = LangText.pick("Using your account for lots of downloads can get it limited or banned by YouTube.", "استخدام حسابك في تنزيلات كثيرة قد يؤدي إلى تقييده أو حظره من يوتيوب.")
    val PRIVATE_SIGN_IN_TITLE: String get() = LangText.pick("Private browsing is on", "التصفح الخاص مفعّل")
    val PRIVATE_SIGN_IN_BODY: String get() = LangText.pick("On this phone, signing in only lasts until you leave the browser.", "على هذا الهاتف، يستمر تسجيل الدخول حتى تغادر المتصفح فقط.")
    fun signInTo(site: String): String = LangText.pick("Sign in to $site", "تسجيل الدخول إلى $site")
    fun signedInTo(site: String): String = LangText.pick("Signed in to $site", "مسجّل الدخول إلى $site")
    fun askNextTime(site: String): String = LangText.pick("Use your account on $site automatically next time?", "استخدام حسابك على $site تلقائياً في المرة القادمة؟")

    /** The site's name in a sentence, or "This site" when the read didn't name one. */
    private fun siteOr(site: String?): String = site?.takeIf { it.isNotEmpty() } ?: LangText.pick("This site", "هذا الموقع")

    /** The quality line before the read: the setting, never a claim about the video. */
    fun upTo(quality: String): String = LangText.pick("Up to $quality", "حتى $quality")

    /** The Video | Audio switch. */
    val SWITCH_LABEL: String get() = LangText.pick("Save as", "حفظ باسم")
    val VIDEO: String get() = LangText.pick("Video", "فيديو")
    val AUDIO: String get() = LangText.pick("Audio", "صوت")
    val PHOTO: String get() = LangText.pick(EN_PHOTO, "صورة")
    /** On Photo: one photo with its size when the read gave one, or every photo of a carousel. As `photoCopy` in constants/copy.ts. */
    fun youllGetPhoto(width: Int?, height: Int?): String = LangText.pick(
        if (width != null && height != null) "You'll get the photo · $width × $height" else "You'll get the photo",
        if (width != null && height != null) "ستحصل على الصورة · $width × $height" else "ستحصل على الصورة",
    )
    fun youllGetAllPhotos(n: Int): String = LangText.pick("You'll get all $n photos", "ستحصل على جميع الصور ($n)")
    val PHOTOS_ONE_BY_ONE: String get() = LangText.pick("Full size, saved one after another.", "بالحجم الكامل، تُحفظ واحدة تلو الأخرى.")
    /** All, for a post of photos and videos: every item, photos as photos and videos as video. As `photoCopy` in constants/copy.ts. */
    val ALL: String get() = LangText.pick(EN_ALL, "الكل")
    fun youllGetEverything(photos: Int, videos: Int): String = LangText.pick(
        "You'll get " + (if (photos == 1) "1 photo" else "$photos photos") + " and " + (if (videos == 1) "1 video" else "$videos videos"),
        "ستحصل على " + (if (photos == 1) "صورة واحدة" else "$photos صور") + " و" + (if (videos == 1) "فيديو واحد" else "$videos فيديوهات"),
    )
    fun allOneByOne(quality: String): String = LangText.pick(
        if (quality == "best") "Photos full size, videos at their best, saved one after another." else "Photos full size, videos up to $quality, saved one after another.",
        if (quality == "best") "الصور بالحجم الكامل، والفيديوهات بأفضل جودة، تُحفظ واحدة تلو الأخرى." else "الصور بالحجم الكامل، والفيديوهات حتى $quality، تُحفظ واحدة تلو الأخرى.",
    )

    /** The quality line before the read, in Audio: the format, never a claim about the video. */
    val M4A_AUDIO: String get() = LangText.pick("M4A audio", "صوت M4A")
    val MP3_AUDIO: String get() = LangText.pick("MP3 audio", "صوت MP3")

    /** The Audio format setting as the line before the read says it: what will be saved, not a claim about the video. */
    fun audioBeforeRead(format: String): String = when (format) {
        "best" -> LangText.pick("Best quality audio", "صوت بأفضل جودة")
        "original" -> LangText.pick("Original audio", "الصوت الأصلي")
        "opus" -> LangText.pick("Opus audio", "صوت Opus")
        "mp3" -> MP3_AUDIO
        else -> M4A_AUDIO
    }
    val NO_AUDIO: String get() = LangText.pick("This video has no sound Maglev can save.", "لا يحتوي هذا الفيديو على صوت يمكن لجياد حفظه.")
    val TALLEST: String get() = LangText.pick("The tallest this video has", "أعلى جودة متاحة لهذا الفيديو")
    /** The picked height has no decoder on this phone (every other height is the same, or it was picked by hand). */
    val WONT_PLAY: String get() = LangText.pick("This phone's player can't play this format.", "مشغّل هذا الهاتف لا يدعم هذا التنسيق.")
    /** The Video quality setting reaches a taller height, but this phone can't play it, so a shorter one is picked. */
    val TALLER_WONT_PLAY: String get() = LangText.pick("Taller sizes won't play on this phone", "الدقات الأعلى لن تعمل على هذا الهاتف")

    /** "You'll get 1080p video · 252 MB", "You'll get 1080p video · ~252 MB", "You'll get M4A audio · size unknown": what the read says the file will be. */
    /** [size] is already a size label from `VideoSiteInfo.sizeLabel`, null when the site gave none. */
    fun youllGet(what: String, size: String?): String = LangText.pick(
        "You'll get $what · ${size ?: "size unknown"}",
        "ستحصل على $what · ${size ?: "الحجم غير معروف"}",
    )
    /** [line] is the Audio plan's own line ("Opus audio, 160 kbps · ~4.1 MB"): the kind, the bitrate and the size in one. */
    fun youllGetLine(line: String): String = LangText.pick("You'll get $line", "ستحصل على $line")
    fun postVideos(n: Int): String = LangText.pick("This post has $n videos. Maglev saves the first.", "يحتوي هذا المنشور على $n فيديوهات. سيحفظ جياد الأول.")
    fun playlistMeta(n: Int, music: Boolean = false): String = LangText.pick(
        (if (music) (if (n == 1) "Playlist · 1 song" else "Playlist · $n songs") else if (n == 1) "Playlist · 1 video" else "Playlist · $n videos"),
        (if (music) (if (n == 1) "قائمة تشغيل · أغنية واحدة" else "قائمة تشغيل · $n أغانٍ") else if (n == 1) "قائمة تشغيل · فيديو واحد" else "قائمة تشغيل · $n فيديوهات"),
    )
    fun firstOf(shown: Int, total: Int): String = LangText.pick("Showing the first $shown of $total", "عرض أول $shown من $total")
    fun unavailableLine(n: Int, songs: Boolean = false): String {
        val en = run {
            val one = if (songs) "song" else "video"
            if (n == 1) "1 $one can't be downloaded. It's private or removed." else "$n ${one}s can't be downloaded. They're private or removed."
        }
        val ar = if (songs) {
            if (n == 1) "لا يمكن تنزيل أغنية واحدة. إنها خاصة أو محذوفة." else "لا يمكن تنزيل $n أغانٍ. إنها خاصة أو محذوفة."
        } else {
            if (n == 1) "لا يمكن تنزيل فيديو واحد. إنه خاص أو محذوف." else "لا يمكن تنزيل $n فيديوهات. إنها خاصة أو محذوفة."
        }
        return LangText.pick(en, ar)
    }
    fun tooLong(host: String): String = LangText.pick("$host took too long to answer", "$host استغرق وقتاً طويلاً للرد")
    fun freeUp(size: String): String = LangText.pick("Free up $size to download it.", "حرّر $size لتنزيله.")

    /**
     * Error titles (banner style) per read error code. An unknown code is "Couldn't read this video". [source] only
     * matters for a missing sign-in: the cookies file has nothing for the site, or the browser isn't signed in.
     */
    fun errorTitle(code: String?, source: String? = null, post: Boolean = false): String = when (code) {
        "SITE_NOT_SUPPORTED" -> LangText.pick("No video Maglev can read here", "لا يوجد فيديو يمكن لجياد قراءته هنا")
        "SITE_STREAM_ONLY" -> LangText.pick("Save this one from Maglev's browser", "احفظ هذا من متصفح جياد")
        "SITE_NO_FORMAT" -> LangText.pick("Maglev can't save this video", "لا يمكن لجياد حفظ هذا الفيديو")
        "SITE_PROTECTED" -> LangText.pick("This video is locked", "هذا الفيديو مقفل")
        "SITE_UNAVAILABLE" -> LangText.pick("This video isn't available", "هذا الفيديو غير متاح")
        "SITE_NEEDS_LOGIN" -> LangText.pick("Needs your account", "يحتاج إلى حسابك")
        "SITE_SIGN_IN_REFUSED" -> LangText.pick("Your account can't watch this", "لا يمكن لحسابك مشاهدة هذا")
        "SITE_BLOCKED_WITH_SIGN_IN" -> LangText.pick("YouTube blocked it", "حظر يوتيوب ذلك")
        "SITE_RATE_LIMITED" -> LangText.pick("Too many videos for now", "فيديوهات كثيرة جداً حالياً")
        "SIGN_IN_PRIVATE" -> LangText.pick("Private browsing is on", "التصفح الخاص مفعّل")
        "SIGN_IN_BROWSER_UNSUPPORTED" -> LangText.pick("Can't use Maglev's browser", "لا يمكن استخدام متصفح جياد")
        "SIGN_IN_MISSING" -> if (source == "file") LangText.pick("Not in your cookies file", "غير موجود في ملف الكوكيز") else LangText.pick("Needs your account", "يحتاج إلى حسابك")
        "SIGN_IN_FILE_UNREADABLE" -> LangText.pick("Import your cookies file again", "استورد ملف الكوكيز مرة أخرى")
        "SIGN_IN_UNAVAILABLE" -> LangText.pick("Couldn't use your account", "تعذّر استخدام حسابك")
        "SITE_NO_VIDEO" -> LangText.pick("No video in this post", "لا يوجد فيديو في هذا المنشور")
        "SITE_SNAPCHAT_DOWN" -> "Try Snapchat again later".let { LangText.pick(it, "حاول مع سناب شات لاحقاً") }
        "SITE_SNAPCHAT_STORY" -> "Maglev can't save this from Snapchat".let { LangText.pick(it, "لا يمكن لجياد حفظ هذا من سناب شات") }
        "STREAM_LIVE" -> LangText.pick("This is a live stream", "هذا بث مباشر")
        "SITE_UPCOMING" -> LangText.pick("This video hasn't started yet", "لم يبدأ هذا الفيديو بعد")
        "NETWORK" -> LangText.pick("You're offline", "أنت غير متصل بالإنترنت")
        "VIDEO_SITES_OUTDATED" -> LangText.pick("Video support needs an update", "دعم الفيديو يحتاج إلى تحديث")
        "SITE_JS_ENGINE_FAILED" -> LangText.pick("Can't read YouTube on this phone", "لا يمكن قراءة يوتيوب على هذا الهاتف")
        "SITE_BLOCKS_READER" -> LangText.pick("This site is blocking Maglev", "هذا الموقع يحظر جياد")
        "VIDEO_SITES_UNAVAILABLE" -> LangText.pick("Video sites aren't available", "مواقع الفيديو غير متاحة")
        "PLAYLIST_EMPTY" -> LangText.pick("Nothing to download in this playlist", "لا شيء لتنزيله في قائمة التشغيل هذه")
        "LAN_ADDRESS" -> LangText.pick("This address is on your own network", "هذا العنوان على شبكتك الخاصة")
        // A photo post is not a video: the general title names the post instead. As `videoReadErrorTitle` in constants/copy.ts.
        else -> LangText.pick(
            if (post) "Couldn't read this post" else "Couldn't read this video",
            if (post) "تعذّر قراءة هذا المنشور" else "تعذّر قراءة هذا الفيديو",
        )
    }

    /**
     * The error's body. An unknown code gets the failed read's. [site] is the site that asked for an account
     * (`details.site`) and [source] where the account would have come from (`details.source`); neither is ever yt-dlp's text.
     */
    fun errorBody(code: String?, site: String? = null, source: String? = null, post: Boolean = false): String = when (code) {
        // [post] is a link to a post site (`VideoHosts.isPostLink`): its words say "post", as `videoSiteErrorMessage` does.
        "SITE_NOT_SUPPORTED" -> LangText.pick(
            "Open it in Maglev's browser to find the video.",
            "افتحه في متصفح جياد للعثور على الفيديو.",
        )
        "SITE_STREAM_ONLY" -> LangText.pick(
            "This site sends the video in small pieces. Open it in Maglev's browser, play it, then tap the video in Find videos.",
            "يرسل هذا الموقع الفيديو على شكل أجزاء صغيرة. افتحه في متصفح جياد وشغّله ثم اضغط على الفيديو في «البحث عن فيديوهات».",
        )
        "SITE_NO_FORMAT" -> LangText.pick(
            "The site offers it in a way Maglev can't save yet. Open it in Maglev's browser to look for another copy.",
            "يعرضه الموقع بطريقة لا يستطيع جياد حفظها بعد. افتحه في متصفح جياد للبحث عن نسخة أخرى.",
        )
        "SITE_PROTECTED" -> LangText.pick(
            "The site locks this video, so Maglev can't save it.",
            "يقفل الموقع هذا الفيديو، لذا لا يمكن لجياد حفظه.",
        )
        "SITE_UNAVAILABLE" -> LangText.pick(
            "It may be private, removed or blocked where you are.",
            "قد يكون خاصاً أو محذوفاً أو محظوراً في منطقتك.",
        )
        "SITE_NEEDS_LOGIN" -> LangText.pick(
            "${siteOr(site)} only shows this ${if (post) "post" else "video"} to people who are signed in.",
            "${siteOr(site)} لا يعرض هذا ${if (post) "المنشور" else "الفيديو"} إلا للأشخاص المسجّلين الدخول.",
        )
        "SITE_SIGN_IN_REFUSED" -> LangText.pick(
            if (post) "Your ${if (site != null) "$site " else ""}account can't see this post. It may be for members only or private."
            else "Your ${if (site != null) "$site " else ""}account can't watch this video. It may be for members only or private.",
            if (post) "لا يمكن لحسابك ${if (site != null) "على $site " else ""}رؤية هذا المنشور. قد يكون للأعضاء فقط أو خاصاً."
            else "لا يمكن لحسابك ${if (site != null) "على $site " else ""}مشاهدة هذا الفيديو. قد يكون للأعضاء فقط أو خاصاً.",
        )
        "SITE_BLOCKED_WITH_SIGN_IN" -> LangText.pick(
            "YouTube blocked this video even with your account. Signing in again won't help. Try again later.",
            "حظر يوتيوب هذا الفيديو حتى مع حسابك. لن يساعد تسجيل الدخول مرة أخرى. حاول لاحقاً.",
        )
        "SITE_RATE_LIMITED" -> {
            val s = site?.trim()?.ifEmpty { null }
            LangText.pick(
                if (s != null && s != "youtube.com") "$s is limiting your account or connection for now. Try again later."
                else "YouTube is limiting your account or connection for up to an hour. Try again later.",
                if (s != null && s != "youtube.com") "$s يقيّد حسابك أو اتصالك حالياً. حاول لاحقاً."
                else "يقيّد يوتيوب حسابك أو اتصالك لمدة تصل إلى ساعة. حاول لاحقاً.",
            )
        }
        "SIGN_IN_PRIVATE" -> LangText.pick(
            "Turn off private browsing to use your account. On this phone, turning it off also signs you out of every site in Maglev's browser.",
            "أوقف التصفح الخاص لاستخدام حسابك. على هذا الهاتف، إيقافه يسجّل خروجك أيضاً من كل موقع في متصفح جياد.",
        )
        "SIGN_IN_BROWSER_UNSUPPORTED" -> LangText.pick(
            "Maglev's browser can't share its sign-in on this phone.",
            "لا يمكن لمتصفح جياد مشاركة تسجيل الدخول على هذا الهاتف.",
        )
        "SIGN_IN_MISSING" -> LangText.pick(
            if (source == "file") "The cookies file you imported has nothing for ${site ?: "this site"}." else "${siteOr(site)} only shows this ${if (post) "post" else "video"} to people who are signed in.",
            if (source == "file") "ملف الكوكيز الذي استوردته لا يحتوي على شيء لـ ${site ?: "هذا الموقع"}." else "${siteOr(site)} لا يعرض هذا ${if (post) "المنشور" else "الفيديو"} إلا للأشخاص المسجّلين الدخول.",
        )
        "SIGN_IN_FILE_UNREADABLE" -> LangText.pick(
            "Maglev can't open the cookies file you imported any more.",
            "لم يعد جياد قادراً على فتح ملف الكوكيز الذي استوردته.",
        )
        "SIGN_IN_UNAVAILABLE" -> LangText.pick(
            "Maglev couldn't use your account just now. Try again.",
            "تعذّر على جياد استخدام حسابك الآن. حاول مرة أخرى.",
        )
        "SITE_NO_VIDEO" -> LangText.pick(
            "There's no video in this post. Open it in Maglev's browser to see it.",
            "لا يوجد فيديو في هذا المنشور. افتحه في متصفح جياد لمشاهدته.",
        )
        "SITE_SNAPCHAT_DOWN" -> LangText.pick(
            "Snapchat isn't working right now. Maglev updates its video reader on its own, so try again later.",
            "سناب شات لا يعمل حالياً. يحدّث جياد قارئ الفيديو تلقائياً، لذا حاول لاحقاً.",
        )
        "SITE_SNAPCHAT_STORY" -> "Snapchat stories and profiles can't be saved.".let {
            LangText.pick(it, "لا يمكن حفظ قصص وملفات سناب شات.")
        }
        "STREAM_LIVE" -> LangText.pick(
            "Maglev can save it once the stream has ended.",
            "يمكن لجياد حفظه بعد انتهاء البث.",
        )
        "SITE_UPCOMING" -> LangText.pick("Try again once it's out.", "حاول مرة أخرى بعد صدوره.")
        "READ_TIMEOUT" -> LangText.pick("The site didn't answer in time. Try again.", "لم يجب الموقع في الوقت المحدد. حاول مرة أخرى.")
        "NETWORK" -> LangText.pick("Connect to the internet, then try again.", "اتصل بالإنترنت ثم حاول مرة أخرى.")
        "VIDEO_SITES_OUTDATED" -> LangText.pick(
            "Video support still runs the version that came with the app, and sites refuse it. Maglev gets the new one by itself on Wi-Fi, or tap Update now.",
            "لا يزال دعم الفيديو يعمل بالإصدار المرفق مع التطبيق، وترفضه المواقع. يجلب جياد الإصدار الجديد تلقائياً عبر Wi-Fi، أو اضغط تحديث الآن.",
        )
        "SITE_JS_ENGINE_FAILED" -> LangText.pick(
            "YouTube needs a part of Maglev that doesn't run on this phone. Reinstalling Maglev may fix it.",
            "يحتاج يوتيوب إلى جزء من جياد لا يعمل على هذا الهاتف. قد تحل إعادة تثبيت جياد المشكلة.",
        )
        "SITE_BLOCKS_READER" -> LangText.pick(
            "This site isn't letting Maglev read this page right now. Open it in Maglev's browser instead.",
            "هذا الموقع لا يسمح لجياد بقراءة هذه الصفحة حالياً. افتحها في متصفح جياد بدلاً من ذلك.",
        )
        "VIDEO_SITES_UNAVAILABLE" -> LangText.pick("Video sites aren't available in this build.", "مواقع الفيديو غير متاحة في هذه النسخة.")
        "PLAYLIST_EMPTY" -> LangText.pick("It's empty, or every video in it is private or removed.", "إنها فارغة، أو كل فيديو فيها خاص أو محذوف.")
        "LAN_ADDRESS" -> LangText.pick("Maglev doesn't read video from addresses on your own network.", "لا يقرأ جياد الفيديو من عناوين على شبكتك الخاصة.")
        else -> LangText.pick(
            if (post) "Couldn't read this post. Try again." else "Something went wrong on the site's side. Try again.",
            if (post) "تعذّر قراءة هذا المنشور. حاول مرة أخرى." else "حدث خطأ من جانب الموقع. حاول مرة أخرى.",
        )
    }
}

/**
 * What a read error offers: Maglev's browser, a new read, Close, the video support update, or Open (Download options for
 * the link, where the sign-in block is).
 */
enum class ErrorStep { BROWSER, RETRY, CLOSE, UPDATE, OPEN }

/**
 * The main and second action for each read error. Mirrors `videoSiteErrorAction` in utils/videoSites.ts: Try again
 * only where a second read can work, Maglev's browser where it can still save the video, Close where neither helps.
 * Any code not listed is a failed read.
 */
object VideoErrorSteps {
    fun of(code: String?): Pair<ErrorStep, ErrorStep?> = when (code) {
        // A sign-in code opens Download options, which reads again and shows the code's block (RATE_LIMITED has no way on).
        "SITE_NEEDS_LOGIN", "SITE_SIGN_IN_REFUSED", "SITE_BLOCKED_WITH_SIGN_IN", "SIGN_IN_PRIVATE", "SIGN_IN_MISSING",
        "SIGN_IN_FILE_UNREADABLE", "SIGN_IN_BROWSER_UNSUPPORTED", "SIGN_IN_UNAVAILABLE" -> ErrorStep.OPEN to ErrorStep.CLOSE
        "SITE_RATE_LIMITED" -> ErrorStep.CLOSE to null
        "SITE_NOT_SUPPORTED", "SITE_NO_FORMAT", "SITE_STREAM_ONLY", "SITE_UNAVAILABLE", "SITE_NO_VIDEO", "PLAYLIST_EMPTY" ->
            ErrorStep.BROWSER to ErrorStep.CLOSE
        "SITE_PROTECTED", "SITE_UPCOMING", "SITE_SNAPCHAT_DOWN", "SITE_SNAPCHAT_STORY", "LAN_ADDRESS", "VIDEO_SITES_UNAVAILABLE" -> ErrorStep.CLOSE to null
        "STREAM_LIVE", "SITE_JS_ENGINE_FAILED", "SITE_BLOCKS_READER" -> ErrorStep.CLOSE to ErrorStep.BROWSER
        "VIDEO_SITES_OUTDATED" -> ErrorStep.UPDATE to ErrorStep.CLOSE
        "NETWORK" -> ErrorStep.RETRY to ErrorStep.CLOSE
        else -> ErrorStep.RETRY to ErrorStep.BROWSER
    }

    /**
     * The one action a background job's notification and its Transfers line offer, as `VideoJob.action` names it.
     * Mirrors `videoJobAction` in utils/videoSites.ts. Every code has one: where the card would only close, a job that
     * may be out by now offers Try again, a post with nothing to save opens it in Maglev's browser, and the rest Show
     * (Transfers, where the line explains and can be dismissed). A full or lost download folder opens Storage settings.
     */
    fun jobAction(code: String?): String = when (code) {
        "SITE_UPCOMING" -> "try_again"
        "SITE_PROTECTED", "LAN_ADDRESS", "VIDEO_SITES_UNAVAILABLE", "SITE_RATE_LIMITED" -> "show"
        "PERMISSION", "DISK_FULL" -> "storage"
        else -> {
            val (main, second) = of(code)
            when (if (main != ErrorStep.CLOSE) main else second ?: ErrorStep.CLOSE) {
                ErrorStep.BROWSER -> "open_browser"
                ErrorStep.RETRY -> "try_again"
                ErrorStep.UPDATE -> "update"
                ErrorStep.OPEN -> "open"
                ErrorStep.CLOSE -> "show"
            }
        }
    }
}
