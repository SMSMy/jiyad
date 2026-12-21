package com.maglev.engine.update

import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.os.Build
import androidx.core.app.NotificationCompat
import androidx.core.app.NotificationManagerCompat
import com.maglev.engine.R
import com.maglev.engine.share.ShareHandoff
import com.maglev.engine.util.LangText

/** The "Updates" notification channel and the three update notices. */
object UpdateNotices {
    const val CH_UPDATES = "maglev_updates"
    private const val ID_AVAILABLE = 4201
    private const val ID_READY = 4202
    private const val ID_UPDATED = 4203

    fun ensureChannel(context: Context) {
        LangText.attach(context)
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) return
        val nm = context.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
        val ch = NotificationChannel(
            CH_UPDATES,
            LangText.pick("Updates", "التحديثات"),
            NotificationManager.IMPORTANCE_DEFAULT,
        ).apply {
            description = LangText.pick("New Maglev versions and update results", "إصدارات جياد الجديدة ونتائج التحديث")
        }
        nm.createNotificationChannel(ch)
    }

    /** Opens Updates, where the update card is. */
    private fun aboutIntent(context: Context): PendingIntent {
        val i = ShareHandoff.routeIntent(context, "maglev://settings/updates")
        return PendingIntent.getActivity(context, 4201, i, PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT)
    }

    private fun post(context: Context, id: Int, title: String, text: String?, tap: PendingIntent?, actionLabel: String? = null, action: PendingIntent? = tap) {
        LangText.attach(context)
        ensureChannel(context)
        val nm = NotificationManagerCompat.from(context)
        if (!nm.areNotificationsEnabled()) return
        val b = NotificationCompat.Builder(context, CH_UPDATES)
            .setSmallIcon(R.drawable.ic_tile_maglev)
            .setContentTitle(title)
            .setAutoCancel(true)
            .setOnlyAlertOnce(true)
        if (text != null) b.setContentText(text)
        if (tap != null) {
            b.setContentIntent(tap)
            if (actionLabel != null && action != null) b.addAction(0, actionLabel, action)
        }
        try {
            nm.notify(id, b.build())
        } catch (e: SecurityException) {
            // POST_NOTIFICATIONS was revoked between the check and the call.
        }
    }

    /**
     * The Install action of a "ready" notice: a broadcast to [UpdateInstallReceiver] that starts the install
     * The tap on the body still opens About.
     */
    private fun installAction(context: Context, version: String, path: String, sha256: String): PendingIntent {
        val i = Intent(context, UpdateInstallReceiver::class.java).setAction(UpdateInstallReceiver.ACTION_INSTALL)
            .putExtra(UpdateInstallReceiver.EXTRA_PATH, path)
            .putExtra(UpdateInstallReceiver.EXTRA_SHA, sha256)
            .putExtra(UpdateInstallReceiver.EXTRA_VERSION, version)
        return PendingIntent.getBroadcast(context, 4204, i, PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT)
    }

    /**
     * kind: "available" (ask mode), "ready" (downloaded), "updated" (after MY_PACKAGE_REPLACED).
     * For "ready", [path] and [sha256] make the Install action start the install itself; without them it opens About.
     */
    fun show(context: Context, kind: String, version: String, path: String? = null, sha256: String? = null): Boolean {
        LangText.attach(context)
        when (kind) {
            "available" -> post(context, ID_AVAILABLE, LangText.pick("Maglev $version is available", "جياد $version متاح"), null, aboutIntent(context))
            "ready" -> {
                val about = aboutIntent(context)
                val action = if (path != null && sha256 != null) installAction(context, version, path, sha256) else about
                post(context, ID_READY, LangText.pick("Maglev $version is ready", "جياد $version جاهز"), null, about, LangText.pick("Install", "تثبيت"), action)
            }
            "updated" -> post(context, ID_UPDATED, LangText.pick("Maglev was updated to $version", "تم تحديث جياد إلى $version"), null, aboutIntent(context))
            else -> return false
        }
        return true
    }

    /**
     * "Maglev was updated to {version}, Tap to open Maglev" after an update the user started from the open app, on an
     * Android that doesn't let the app open itself. The tap opens Maglev where it starts.
     */
    fun showUpdatedOpen(context: Context, version: String) {
        LangText.attach(context)
        val launch = context.packageManager.getLaunchIntentForPackage(context.packageName)
        val tap = if (launch == null) {
            aboutIntent(context)
        } else {
            launch.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
            PendingIntent.getActivity(context, ID_UPDATED, launch, PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT)
        }
        post(context, ID_UPDATED, LangText.pick("Maglev was updated to $version", "تم تحديث جياد إلى $version"), LangText.pick("Tap to open Maglev", "اضغط لفتح جياد"), tap)
    }

    /** "Ready, Install" whose tap opens the system confirm screen. Used when the confirm intent arrives in the background. */
    fun showConfirm(context: Context, version: String?, confirm: Intent) {
        LangText.attach(context)
        confirm.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
        val tap = PendingIntent.getActivity(context, 4202, confirm, PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT)
        val title = if (version != null) LangText.pick("Maglev $version is ready", "جياد $version جاهز")
        else LangText.pick("Maglev update is ready", "تحديث جياد جاهز")
        post(context, ID_READY, title, null, tap, LangText.pick("Install", "تثبيت"))
    }

    fun clear(context: Context, kind: String) {
        val id = when (kind) {
            "available" -> ID_AVAILABLE
            "ready" -> ID_READY
            else -> return
        }
        NotificationManagerCompat.from(context).cancel(id)
    }
}
