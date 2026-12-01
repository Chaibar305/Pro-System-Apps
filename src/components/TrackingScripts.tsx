'use client';

import React, { useEffect, useState } from 'react';
import Script from 'next/script';
import { doc, onSnapshot } from 'firebase/firestore';
import { db, isFirebaseConfigured } from '@/lib/firebase';
import { ConversionEventType, TrackingSettings } from '@/types';

export const DEFAULT_TRACKING_SETTINGS: TrackingSettings = {
  googleTrackingIds: [],
  conversionType: 'Lead',
  extraGoogleScript: '',
  facebookPixels: [],
  snapchatPixels: [],
  tiktokPixels: [],
  customHeadCode: '',
  customFooterCode: '',
};

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Record<string, unknown>[];
    fbq?: (...args: unknown[]) => void;
    ttq?: {
      track: (event: string, data?: Record<string, unknown>) => void;
      page: () => void;
      load: (id: string) => void;
    };
    snaptr?: (...args: unknown[]) => void;
  }
}

let activeConversionType: ConversionEventType = 'Lead';

/**
 * Fires conversion events across all configured analytics & ad pixels
 * (Google Analytics 4 / GTM, Meta Pixel, TikTok Pixel, Snapchat Pixel).
 */
export function trackConversionEvent(
  eventName: ConversionEventType | string,
  data: Record<string, unknown> = {}
) {
  if (typeof window === 'undefined') return;

  const resolvedEvent = eventName || activeConversionType || 'Lead';
  const payload = {
    conversion_type: activeConversionType,
    event_source: 'pro_system_apps',
    ...data,
  };

  try {
    // 1. Google Analytics (gtag) & Google Tag Manager (dataLayer)
    if (typeof window.gtag === 'function') {
      window.gtag('event', resolvedEvent.toLowerCase(), payload);
      if (
        activeConversionType &&
        activeConversionType.toLowerCase() !== resolvedEvent.toLowerCase()
      ) {
        window.gtag('event', activeConversionType.toLowerCase(), payload);
      }
    }
    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({
        event: `psa_${resolvedEvent.toLowerCase()}`,
        conversionEvent: resolvedEvent,
        configuredConversionType: activeConversionType,
        ...payload,
      });
    }

    // 2. Facebook / Meta Pixel (fbq)
    if (typeof window.fbq === 'function') {
      window.fbq('track', resolvedEvent, payload);
      if (activeConversionType && activeConversionType !== resolvedEvent) {
        window.fbq('track', activeConversionType, payload);
      }
    }

    // 3. TikTok Pixel (ttq)
    if (window.ttq && typeof window.ttq.track === 'function') {
      const ttEvent =
        resolvedEvent === 'Lead'
          ? 'SubmitForm'
          : resolvedEvent === 'Schedule'
          ? 'Contact'
          : resolvedEvent;
      window.ttq.track(ttEvent, payload);
    }

    // 4. Snapchat Pixel (snaptr)
    if (typeof window.snaptr === 'function') {
      const snapEvent =
        resolvedEvent === 'Purchase'
          ? 'PURCHASE'
          : resolvedEvent === 'Schedule'
          ? 'SUBSCRIBE'
          : 'SIGN_UP';
      window.snaptr('track', snapEvent, payload);
    }
  } catch (err) {
    console.warn('Tracking event dispatch warning:', err);
  }
}

export default function TrackingScripts() {
  const [settings, setSettings] = useState<TrackingSettings>(
    DEFAULT_TRACKING_SETTINGS
  );

  useEffect(() => {
    if (!isFirebaseConfigured) return;

    const docRef = doc(db, 'settings', 'tracking');
    const unsubscribe = onSnapshot(
      docRef,
      (snap) => {
        if (snap.exists()) {
          const data = snap.data();
          const convType = (
            ['Lead', 'Schedule', 'Contact', 'Purchase'].includes(
              String(data.conversionType)
            )
              ? data.conversionType
              : 'Lead'
          ) as ConversionEventType;

          activeConversionType = convType;

          setSettings({
            googleTrackingIds: Array.isArray(data.googleTrackingIds)
              ? data.googleTrackingIds
                  .map((v: unknown) => String(v || '').trim())
                  .filter(Boolean)
              : [],
            conversionType: convType,
            extraGoogleScript: String(data.extraGoogleScript || '').trim(),
            facebookPixels: Array.isArray(data.facebookPixels)
              ? data.facebookPixels
                  .map((v: unknown) => String(v || '').trim())
                  .filter(Boolean)
              : [],
            snapchatPixels: Array.isArray(data.snapchatPixels)
              ? data.snapchatPixels
                  .map((v: unknown) => String(v || '').trim())
                  .filter(Boolean)
              : [],
            tiktokPixels: Array.isArray(data.tiktokPixels)
              ? data.tiktokPixels
                  .map((v: unknown) => String(v || '').trim())
                  .filter(Boolean)
              : [],
            customHeadCode: String(data.customHeadCode || '').trim(),
            customFooterCode: String(data.customFooterCode || '').trim(),
          });
        }
      },
      () => {
        // Silent fallback if not configured yet
      }
    );

    return () => unsubscribe();
  }, []);

  // Inject custom <head> code (meta tags, verification tags, or raw scripts)
  useEffect(() => {
    if (typeof document === 'undefined' || !settings.customHeadCode) return;

    const container = document.createElement('div');
    container.innerHTML = settings.customHeadCode;
    const injectedNodes: Node[] = [];

    Array.from(container.childNodes).forEach((node) => {
      if (node.nodeName === 'SCRIPT') {
        const scriptEl = document.createElement('script');
        const srcEl = node as HTMLScriptElement;
        Array.from(srcEl.attributes).forEach((attr) =>
          scriptEl.setAttribute(attr.name, attr.value)
        );
        scriptEl.textContent = srcEl.textContent;
        document.head.appendChild(scriptEl);
        injectedNodes.push(scriptEl);
      } else {
        const clone = node.cloneNode(true);
        document.head.appendChild(clone);
        injectedNodes.push(clone);
      }
    });

    return () => {
      injectedNodes.forEach((n) => {
        if (n.parentNode) n.parentNode.removeChild(n);
      });
    };
  }, [settings.customHeadCode]);

  // Inject custom footer code before </body>
  useEffect(() => {
    if (typeof document === 'undefined' || !settings.customFooterCode) return;

    const container = document.createElement('div');
    container.innerHTML = settings.customFooterCode;
    const injectedNodes: Node[] = [];

    Array.from(container.childNodes).forEach((node) => {
      if (node.nodeName === 'SCRIPT') {
        const scriptEl = document.createElement('script');
        const srcEl = node as HTMLScriptElement;
        Array.from(srcEl.attributes).forEach((attr) =>
          scriptEl.setAttribute(attr.name, attr.value)
        );
        scriptEl.textContent = srcEl.textContent;
        document.body.appendChild(scriptEl);
        injectedNodes.push(scriptEl);
      } else {
        const clone = node.cloneNode(true);
        document.body.appendChild(clone);
        injectedNodes.push(clone);
      }
    });

    return () => {
      injectedNodes.forEach((n) => {
        if (n.parentNode) n.parentNode.removeChild(n);
      });
    };
  }, [settings.customFooterCode]);

  const gaIds = settings.googleTrackingIds.filter(
    (id) => !id.toUpperCase().startsWith('GTM-')
  );
  const gtmIds = settings.googleTrackingIds.filter((id) =>
    id.toUpperCase().startsWith('GTM-')
  );

  const primaryGaId = gaIds[0] || '';
  const fbIds = settings.facebookPixels;
  const snapIds = settings.snapchatPixels;
  const ttIds = settings.tiktokPixels;

  return (
    <>
      {/* 1. Google Analytics 4 / Google Ads (gtag.js) */}
      {primaryGaId && (
        <>
          <Script
            id="psa-gtag-src"
            strategy="afterInteractive"
            src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(
              primaryGaId
            )}`}
          />
          <Script id="psa-gtag-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              window.gtag = gtag;
              gtag('js', new Date());
              ${gaIds
                .map((id) => `gtag('config', ${JSON.stringify(id)});`)
                .join('\n')}
            `}
          </Script>
        </>
      )}

      {/* 2. Google Tag Manager (GTM-XXXX) */}
      {gtmIds.map((gtmId) => (
        <Script
          key={gtmId}
          id={`psa-gtm-${gtmId}`}
          strategy="afterInteractive"
        >
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer',${JSON.stringify(gtmId)});
          `}
        </Script>
      ))}

      {/* 3. Extra Google Analytics Script */}
      {settings.extraGoogleScript && (
        <Script id="psa-extra-google-script" strategy="afterInteractive">
          {settings.extraGoogleScript.replace(/<\/?script[^>]*>/gi, '')}
        </Script>
      )}

      {/* 4. Facebook / Meta Pixels */}
      {fbIds.length > 0 && (
        <Script id="psa-meta-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            ${fbIds
              .map((id) => `fbq('init', ${JSON.stringify(id)});`)
              .join('\n')}
            fbq('track', 'PageView');
          `}
        </Script>
      )}

      {/* 5. Snapchat Pixels */}
      {snapIds.length > 0 && (
        <Script id="psa-snapchat-pixel" strategy="afterInteractive">
          {`
            (function(e,t,n){if(e.snaptr)return;var a=e.snaptr=function()
            {a.handleRequest?a.handleRequest.apply(a,arguments):a.queue.push(arguments)};
            a.queue=[];var s='script';r=t.createElement(s);r.async=!0;
            r.src=n;var u=t.getElementsByTagName(s)[0];
            u.parentNode.insertBefore(r,u);})(window,document,
            'https://sc-static.net/scevent.min.js');
            ${snapIds
              .map((id) => `snaptr('init', ${JSON.stringify(id)}, {});`)
              .join('\n')}
            snaptr('track', 'PAGE_VIEW');
          `}
        </Script>
      )}

      {/* 6. TikTok Pixels */}
      {ttIds.length > 0 && (
        <Script id="psa-tiktok-pixel" strategy="afterInteractive">
          {`
            !function (w, d, t) {
              w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];
              ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"],
              ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};
              for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);
              ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e},
              ttq.load=function(e,n){var i="https://analytics.tiktok.com/i18n/pixel/events.js";
              ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=i,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};
              var o=document.createElement("script");o.type="text/javascript",o.async=!0,o.src=i+"?sdkid="+e+"&lib="+t;
              var a=document.getElementsByTagName("script")[0];a.parentNode.insertBefore(o,a)};
              ${ttIds
                .map((id) => `ttq.load(${JSON.stringify(id)});`)
                .join('\n')}
              ttq.page();
            }(window, document, 'ttq');
          `}
        </Script>
      )}
    </>
  );
}
