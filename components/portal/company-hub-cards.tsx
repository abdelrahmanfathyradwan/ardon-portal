'use client'

import { Check, Copy, ExternalLink, FileDown, Globe, Mail, MapPin, Share2, Star } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { useI18n } from '@/components/i18n-provider'
import { cn } from '@/lib/utils'

const GBP_PERFORMANCE_URL =
  'https://www.google.com/search?sca_esv=1efd984f17802c71&sxsrf=AKL5yDim7WhHAhrCHugvLuoDPVkpyGPXYA%3A1798666499171&q=Ardon%20Engineering%20Office%20%D9%85%D9%83%D8%AA%D8%A8%20%D8%A3%D8%B1%D8%B6%D9%88%D9%86%20%D9%84%D9%84%D8%A7%D8%B3%D8%AA%D8%B4%D8%A7%D8%B1%D8%A7%D8%AA%20%D8%A7%D9%84%D9%87%D9%86%D8%AF%D8%B3%D9%8A%D8%A9&stick=H4sIAAAAAAAAAONgU1I1qDA0TTY0T0k1SDVLNjM0MbS0MqgwNzVJNTc1TjExNkwyTTZOWsQa5FiUkp-n4JqXnpmXmlqUmZeu4J-WlpmcqnCz9WbzjVU3VijcWHxj441tNztutincbLnZcmP5jc1A8S1AeiMQr1K4sRwo3H6z7cb6G5tvdt1YCQAg66dpfgAAAA&mat=CYfyaQU1R-g8&ved=2ahUKEwjx84HuivyYAxX72QIHHTk1NkIQrMcEegQIJBAF#mpd=promote/performance'

function CopyValueButton({ value, labelAr, labelEn }: { value: string; labelAr: string; labelEn: string }) {
  const { lang } = useI18n()
  const [copied, setCopied] = useState(false)

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // ignore clipboard failures
    }
  }

  return (
    <Button
      type="button"
      variant="outline"
      onClick={onCopy}
      className={cn(
        'h-9 rounded-xl px-3 text-xs font-semibold',
        copied && 'border-success/30 bg-success-soft text-success hover:bg-success-soft',
      )}
    >
      {copied ? <Check className="size-3.5" aria-hidden="true" /> : <Copy className="size-3.5" aria-hidden="true" />}
      {copied ? (lang === 'ar' ? 'تم النسخ' : 'Copied') : lang === 'ar' ? labelAr : labelEn}
    </Button>
  )
}

export function CompanyHubCards() {
  const { lang } = useI18n()
  const isAr = lang === 'ar'

  const dailyLinks = [
    {
      title: isAr ? 'البريد الرسمي للشركة (Webmail)' : 'Company Webmail',
      desc: isAr ? 'فتح صندوق بريد الشركة الرسمي مباشرة' : 'Open official company inbox directly',
      href: 'https://ams204.greengeeks.net:2096/',
      icon: Mail,
      accent: 'bg-brand-soft text-brand-strong',
    },
    {
      title: isAr ? 'أداء خرائط جوجل (Google Business)' : 'Google Business Performance',
      desc: isAr ? 'متابعة المكالمات والمشاهدات على خرائط جوجل' : 'Track calls & views on Google Maps',
      href: GBP_PERFORMANCE_URL,
      icon: MapPin,
      accent: 'bg-navy-soft text-navy',
    },
    {
      title: isAr ? 'حساب إنستغرام (@ardon_company)' : 'Instagram (@ardon_company)',
      desc: isAr ? 'صفحة أرضون الرسمية على إنستغرام' : 'Official Ardon Instagram profile',
      href: 'https://www.instagram.com/ardon_company/',
      icon: Share2,
      accent: 'bg-muted text-foreground',
    },
    {
      title: isAr ? 'حساب تيك توك (@ardon_company)' : 'TikTok (@ardon_company)',
      desc: isAr ? 'فيديوهات ومشاريع أرضون على تيك توك' : 'Ardon projects on TikTok',
      href: 'https://www.tiktok.com/@ardon_company',
      icon: Share2,
      accent: 'bg-muted text-foreground',
    },
    {
      title: isAr ? 'الموقع الرسمي (ardonoffice.com)' : 'Official Website',
      desc: isAr ? 'تصفح الموقع الرسمي ثنائي اللغة' : 'Browse the bilingual website',
      href: 'https://www.ardonoffice.com/ar/',
      icon: Globe,
      accent: 'bg-muted text-foreground',
    },
  ]

  const reviewLink = 'https://g.page/r/CTtcG0M9dU51EAE/review'
  const profileAr = 'https://www.ardonoffice.com/downloads/ardon-company-profile-2026-ar.pdf'
  const profileEn = 'https://www.ardonoffice.com/downloads/ardon-company-profile-2026-en.pdf'

  return (
    <div className="flex flex-col gap-6">
      <section className="rounded-2xl border border-border bg-card p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:p-6">
        <h2 className="text-base font-bold text-foreground sm:text-lg">
          {isAr ? 'مركز الروابط اليومية' : 'Daily Quick Links'}
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {isAr
            ? 'وصول سريع بضغطة واحدة لجميع منصات وأدوات الشركة اليومية.'
            : 'One-click access to all company daily platforms and tools.'}
        </p>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {dailyLinks.map((item) => {
            const Icon = item.icon
            return (
              <a
                key={item.title}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between gap-3 rounded-xl border border-border/80 bg-background/60 p-4 transition-all hover:-translate-y-0.5 hover:border-brand/30 hover:bg-card hover:shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className={cn('inline-flex size-10 shrink-0 items-center justify-center rounded-xl', item.accent)}>
                    <Icon className="size-4.5" aria-hidden="true" />
                  </span>
                  <ExternalLink className="size-4 text-muted-foreground transition-colors group-hover:text-brand" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{item.desc}</p>
                </div>
              </a>
            )
          })}
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-card p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:p-6">
        <h2 className="text-base font-bold text-foreground sm:text-lg">
          {isAr ? 'خزينة أصول الشركة' : 'Company Assets Vault'}
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {isAr
            ? 'روابط جاهزة للنسخ والإرسال المباشر للعملاء عبر الواتساب.'
            : 'Ready-to-copy links for sending straight to clients.'}
        </p>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div className="flex flex-col justify-between gap-4 rounded-xl border border-brand/25 bg-brand-soft/40 p-4">
            <div className="flex items-start gap-3">
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand text-white">
                <Star className="size-4.5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h3 className="text-sm font-bold text-foreground">
                  {isAr ? 'رابط تقييمات جوجل المباشر للعملاء' : 'Direct Google Review Link'}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {isAr
                    ? 'انسخ الرابط وأرسله لأي عميل بعد التسليم ليرفع تقييم الشركة على خرائط جوجل.'
                    : 'Copy and send to clients after handover to boost Google Maps reviews.'}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <CopyValueButton value={reviewLink} labelAr="نسخ رابط التقييم" labelEn="Copy Review Link" />
              <a
                href={reviewLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-border bg-card px-3 text-xs font-medium text-foreground hover:bg-muted"
              >
                <ExternalLink className="size-3.5" aria-hidden="true" />
                {isAr ? 'فتح الرابط' : 'Open'}
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 rounded-xl border border-border bg-background/60 p-4">
            <div className="flex items-start gap-3">
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-navy-soft text-navy">
                <FileDown className="size-4.5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h3 className="text-sm font-bold text-foreground">
                  {isAr ? 'الملف التعريفي للشركة (PDF 2026)' : 'Company Profile PDF (2026)'}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {isAr
                    ? 'النسخة العربية والإنجليزية جاهزة للتحميل أو نسخ الرابط وإرساله للعملاء.'
                    : 'Arabic & English official PDFs ready to download or share.'}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={profileAr}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-ink px-3 text-xs font-semibold text-white hover:opacity-90"
              >
                <FileDown className="size-3.5" aria-hidden="true" />
                {isAr ? 'تحميل العربي' : 'Arabic PDF'}
              </a>
              <CopyValueButton value={profileAr} labelAr="نسخ رابط العربي" labelEn="Copy AR Link" />
              <a
                href={profileEn}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-border bg-card px-3 text-xs font-medium text-foreground hover:bg-muted"
              >
                <FileDown className="size-3.5" aria-hidden="true" />
                {isAr ? 'الإنجليزي' : 'English PDF'}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
