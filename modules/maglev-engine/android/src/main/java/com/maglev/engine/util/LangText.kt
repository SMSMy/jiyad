package com.maglev.engine.util

import android.content.Context
import com.maglev.engine.share.QuickSharePrefs

/**
 * Picks Arabic or English copy for Kotlin UI and notifications.
 *
 * Defaults to English until [attach] runs so pure JVM unit tests keep asserting English strings.
 * On Android, [attach] reads the saved app language from [QuickSharePrefs], which defaults to Arabic.
 */
object LangText {
    @Volatile
    private var currentIsAr: Boolean = false

    fun attach(c: Context) {
        currentIsAr = QuickSharePrefs.appLanguage(c.applicationContext) == "ar"
    }

    fun isAr(c: Context? = null): Boolean =
        if (c != null) QuickSharePrefs.appLanguage(c.applicationContext) == "ar" else currentIsAr

    fun pick(en: String, ar: String, c: Context? = null): String = if (isAr(c)) ar else en

    fun pickAr(en: String, ar: String): String = if (currentIsAr) ar else en
}
