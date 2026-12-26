import { FormEvent, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowUpRight,
  Calendar as CalendarIcon,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Info,
  Phone,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SERVICES } from '../data/services';
import { SITE_CONFIG } from '../data/siteConfig';
import { BookingFormData, BookingSubmissionResult } from '../types';
import { isSelectableWorkday, toIsoDate } from '../utils/businessHours';
import { submitAppointmentRequest } from '../utils/appointmentService';
import { BookingEmailDraft } from './BookingEmailDraft';

interface BookingFormProps {
  initialServiceSlug?: string;
}

type FormErrors = Partial<Record<keyof BookingFormData, string>>;

function getInitialMonth(): Date {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), 1);
}

export function BookingForm({ initialServiceSlug = '' }: BookingFormProps) {
  const { language, t } = useLanguage();

  const [form, setForm] = useState<BookingFormData>({
    fullName: '',
    phone: '',
    email: '',
    brand: 'BMW',
    model: '',
    year: '',
    licensePlate: '',
    serviceSlug: initialServiceSlug,
    date: '',
    time: '',
    description: '',
    privacyAccepted: false,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submissionFailed, setSubmissionFailed] = useState(false);
  const [result, setResult] = useState<BookingSubmissionResult | null>(null);
  const [calendarMonth, setCalendarMonth] = useState<Date>(getInitialMonth);

  const todayStart = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  const calendarDays = useMemo(() => {
    const year = calendarMonth.getFullYear();
    const month = calendarMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const startOffset = (firstDay.getDay() + 6) % 7; // Monday = 0
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const cells: ({ date: Date; iso: string; selectable: boolean; isWeekend: boolean } | null)[] = [];
    for (let i = 0; i < startOffset; i++) cells.push(null);

    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const iso = toIsoDate(date);
      const dow = date.getDay();
      const isWeekend = dow === 0 || dow === 6;
      const selectable = !isWeekend && date >= todayStart;
      cells.push({ date, iso, selectable, isWeekend });
    }
    return cells;
  }, [calendarMonth, todayStart]);

  const canGoPrevMonth =
    calendarMonth.getFullYear() > todayStart.getFullYear() ||
    (calendarMonth.getFullYear() === todayStart.getFullYear() &&
      calendarMonth.getMonth() > todayStart.getMonth());

  const updateField = <K extends keyof BookingFormData>(key: K, value: BookingFormData[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    const v = t.booking.validation;

    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = v.fullNameRequired;
    }

    const phoneDigits = form.phone.replace(/[^\d+]/g, '');
    if (!form.phone.trim()) {
      next.phone = v.phoneRequired;
    } else if (phoneDigits.length < 8 || phoneDigits.length > 16) {
      next.phone = v.phoneInvalid;
    }

    if (!form.email.trim()) {
      next.email = v.emailRequired;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      next.email = v.emailInvalid;
    }

    if (!form.model.trim()) {
      next.model = v.modelRequired;
    }

    const yearNum = Number(form.year);
    const maxYear = new Date().getFullYear() + 1;
    if (!form.year.trim() || !/^\d{4}$/.test(form.year.trim()) || yearNum < 1990 || yearNum > maxYear) {
      next.year = v.yearInvalid;
    }

    if (!form.serviceSlug) {
      next.serviceSlug = v.serviceRequired;
    }

    if (!form.date) {
      next.date = v.dateRequired;
    } else if (!isSelectableWorkday(form.date)) {
      next.date = v.dateInvalid;
    }

    if (!form.time) {
      next.time = v.timeRequired;
    }

    if (!form.description.trim() || form.description.trim().length < 5) {
      next.description = v.descriptionRequired;
    }

    if (!form.privacyAccepted) {
      next.privacyAccepted = v.privacyRequired;
    }

    return next;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstKey = Object.keys(validationErrors)[0];
      const el = document.querySelector(`[data-field="${firstKey}"]`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    setSubmitting(true);
    setSubmissionFailed(false);
    try {
      const submission = await submitAppointmentRequest(form);
      setResult(submission);
    } catch {
      setSubmissionFailed(true);
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setResult(null);
    setErrors({});
    setForm({
      fullName: '',
      phone: '',
      email: '',
      brand: 'BMW',
      model: '',
      year: '',
      licensePlate: '',
      serviceSlug: initialServiceSlug,
      date: '',
      time: '',
      description: '',
      privacyAccepted: false,
    });
  };

  const selectedService = SERVICES.find((s) => s.slug === form.serviceSlug);

  if (result?.mode === 'draft') {
    return <BookingEmailDraft data={result.data} onEdit={() => setResult(null)} />;
  }

  if (result) {
    return (
      <div className="bg-[#111317] border border-white/15 p-8 sm:p-10 text-white space-y-6">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 shrink-0 border border-[#0066FF] text-[#0066FF] inline-flex items-center justify-center">
            <Info className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="space-y-2">
            <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#6FA6FF]">
              {t.booking.demoBannerTitle} · {t.booking.demoReferenceLabel}: {result.referenceId}
            </p>
            <h3 className="text-2xl font-semibold tracking-tight">{language === 'lt' ? 'Užklausa pateikta' : 'Запрос отправлен'}</h3>
            <p className="text-sm sm:text-[15px] text-[#B5BAC3] leading-relaxed">
              {language === 'lt' ? 'Serviso komanda patvirtins vizito laiką.' : 'Команда сервиса подтвердит время визита.'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 py-5 border-t border-b border-white/10 text-sm">
          <div>
            <span className="text-[#9499A2] block text-xs mb-0.5">{t.booking.fields.fullName}</span>
            <span className="text-white font-medium">{result.data.fullName}</span>
          </div>
          <div>
            <span className="text-[#9499A2] block text-xs mb-0.5">{t.booking.fields.phone}</span>
            <span className="text-white tabular-nums">{result.data.phone}</span>
          </div>
          <div>
            <span className="text-[#9499A2] block text-xs mb-0.5">{t.booking.fields.brand} / {t.booking.fields.model}</span>
            <span className="text-white">
              {result.data.brand} {result.data.model} ({result.data.year})
            </span>
          </div>
          <div>
            <span className="text-[#9499A2] block text-xs mb-0.5">{t.booking.fields.service}</span>
            <span className="text-white">
              {selectedService ? selectedService.title[language] : result.data.serviceSlug}
            </span>
          </div>
          <div>
            <span className="text-[#9499A2] block text-xs mb-0.5">{t.booking.fields.date}</span>
            <span className="text-white tabular-nums">
              {result.data.date} · {result.data.time}
            </span>
          </div>
          {result.data.licensePlate && (
            <div>
              <span className="text-[#9499A2] block text-xs mb-0.5">{t.booking.fields.licensePlate}</span>
              <span className="text-white uppercase font-mono">{result.data.licensePlate}</span>
            </div>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href={SITE_CONFIG.phonePrimaryHref}
            className="inline-flex items-center justify-center gap-2 bg-[#0066FF] hover:bg-[#0052CC] text-white font-semibold py-3.5 px-6 text-sm transition-colors"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span>{t.booking.callInstead}</span>
          </a>
          <button
            type="button"
            onClick={resetForm}
            className="inline-flex items-center justify-center gap-2 border border-white/25 hover:border-white text-white font-medium py-3.5 px-6 text-sm transition-colors cursor-pointer"
          >
            {t.booking.demoReset}
          </button>
        </div>
      </div>
    );
  }

  const inputBase =
    'w-full bg-[#111317] border border-white/15 focus:border-[#0066FF] focus:outline-none text-white placeholder-[#6B7280] px-4 py-3 text-sm transition-colors';

  const errorText = (msg?: string) =>
    msg ? (
      <p className="mt-1.5 text-xs text-[#FF8A8A] flex items-center gap-1.5" role="alert">
        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>{msg}</span>
      </p>
    ) : null;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-8">
      {submissionFailed && (
        <div role="alert" className="border border-red-400/50 bg-red-400/10 p-4 text-sm text-red-200">
          {language === 'lt' ? 'Nepavyko pateikti užklausos. Bandykite dar kartą arba skambinkite' : 'Не удалось отправить запрос. Попробуйте ещё раз или позвоните'}{' '}
          <a className="underline" href={SITE_CONFIG.phonePrimaryHref}>{SITE_CONFIG.phonePrimary}</a>.
        </div>
      )}
      {/* Explain the email handoff before collecting details. */}
      <div className="border border-[#0066FF]/40 bg-[#0066FF]/[0.07] p-4 sm:p-5 flex items-start gap-3.5">
        <Info className="w-4 h-4 text-[#6FA6FF] shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-1 text-xs sm:text-[13px] leading-relaxed">
          <p className="font-semibold text-white">{language === 'lt' ? 'Registracija el. paštu' : 'Запись по электронной почте'}</p>
          <p className="text-[#C2C6CE]">{language === 'lt' ? 'Užpildę formą galėsite paruošti laišką servisui. Laišką išsiųsite patys savo el. pašto programoje.' : 'После заполнения формы можно подготовить письмо сервису и отправить его из своего почтового приложения.'}</p>
        </div>
      </div>

      {/* Contact row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div data-field="fullName">
          <label htmlFor="booking-name" className="block text-xs font-medium tracking-[0.04em] text-[#C2C6CE] mb-2">
            {t.booking.fields.fullName} *
          </label>
          <input
            id="booking-name"
            aria-invalid={Boolean(errors.fullName)}
            type="text"
            autoComplete="name"
            value={form.fullName}
            onChange={(e) => updateField('fullName', e.target.value)}
            placeholder={t.booking.fields.fullNamePlaceholder}
            className={`${inputBase} ${errors.fullName ? 'border-[#FF6B6B]' : ''}`}
          />
          {errorText(errors.fullName)}
        </div>

        <div data-field="phone">
          <label htmlFor="booking-phone" className="block text-xs font-medium tracking-[0.04em] text-[#C2C6CE] mb-2">
            {t.booking.fields.phone} *
          </label>
          <input
            id="booking-phone"
            aria-invalid={Boolean(errors.phone)}
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={(e) => updateField('phone', e.target.value)}
            placeholder={t.booking.fields.phonePlaceholder}
            className={`${inputBase} tabular-nums ${errors.phone ? 'border-[#FF6B6B]' : ''}`}
          />
          {errorText(errors.phone)}
        </div>

        <div data-field="email">
          <label htmlFor="booking-email" className="block text-xs font-medium tracking-[0.04em] text-[#C2C6CE] mb-2">
            {t.booking.fields.email} *
          </label>
          <input
            id="booking-email"
            aria-invalid={Boolean(errors.email)}
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => updateField('email', e.target.value)}
            placeholder={t.booking.fields.emailPlaceholder}
            className={`${inputBase} ${errors.email ? 'border-[#FF6B6B]' : ''}`}
          />
          {errorText(errors.email)}
        </div>
      </div>

      {/* Vehicle row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div>
          <span id="booking-brand-label" className="block text-xs font-medium tracking-[0.04em] text-[#C2C6CE] mb-2">
            {t.booking.fields.brand} *
          </span>
          <div role="group" aria-labelledby="booking-brand-label" className="grid grid-cols-2 border border-white/15 bg-[#111317]">
            {(['BMW', 'MINI'] as const).map((brand) => (
              <button
                key={brand}
                type="button"
                aria-pressed={form.brand === brand}
                onClick={() => updateField('brand', brand)}
                className={`py-3 text-sm font-semibold tracking-[0.06em] transition-colors cursor-pointer ${
                  form.brand === brand
                    ? 'bg-[#0066FF] text-white'
                    : 'text-[#9499A2] hover:text-white'
                }`}
              >
                {brand}
              </button>
            ))}
          </div>
        </div>

        <div data-field="model">
          <label htmlFor="booking-model" className="block text-xs font-medium tracking-[0.04em] text-[#C2C6CE] mb-2">
            {t.booking.fields.model} *
          </label>
          <input
            id="booking-model"
            aria-invalid={Boolean(errors.model)}
            type="text"
            value={form.model}
            onChange={(e) => updateField('model', e.target.value)}
            placeholder={t.booking.fields.modelPlaceholder}
            className={`${inputBase} ${errors.model ? 'border-[#FF6B6B]' : ''}`}
          />
          {errorText(errors.model)}
        </div>

        <div data-field="year">
          <label htmlFor="booking-year" className="block text-xs font-medium tracking-[0.04em] text-[#C2C6CE] mb-2">
            {t.booking.fields.year} *
          </label>
          <input
            id="booking-year"
            aria-invalid={Boolean(errors.year)}
            type="text"
            inputMode="numeric"
            maxLength={4}
            value={form.year}
            onChange={(e) => updateField('year', e.target.value.replace(/\D/g, ''))}
            placeholder={t.booking.fields.yearPlaceholder}
            className={`${inputBase} tabular-nums ${errors.year ? 'border-[#FF6B6B]' : ''}`}
          />
          {errorText(errors.year)}
        </div>

        <div>
          <label htmlFor="booking-plate" className="block text-xs font-medium tracking-[0.04em] text-[#C2C6CE] mb-2">
            {t.booking.fields.licensePlate}{' '}
            <span className="text-[#9499A2] font-normal">{t.booking.fields.licensePlateOptional}</span>
          </label>
          <input
            id="booking-plate"
            type="text"
            value={form.licensePlate}
            onChange={(e) => updateField('licensePlate', e.target.value.toUpperCase())}
            placeholder={t.booking.fields.licensePlatePlaceholder}
            className={`${inputBase} uppercase font-mono`}
          />
        </div>
      </div>

      {/* Service selection */}
      <div data-field="serviceSlug">
        <label htmlFor="booking-service" className="block text-xs font-medium tracking-[0.04em] text-[#C2C6CE] mb-2">
          {t.booking.fields.service} *
        </label>
        <select
          id="booking-service"
          aria-invalid={Boolean(errors.serviceSlug)}
          value={form.serviceSlug}
          onChange={(e) => updateField('serviceSlug', e.target.value)}
          className={`${inputBase} ${errors.serviceSlug ? 'border-[#FF6B6B]' : ''}`}
        >
          <option value="" className="bg-[#111317]">
            {t.booking.fields.servicePlaceholder}
          </option>
          {SERVICES.map((service) => (
            <option key={service.id} value={service.slug} className="bg-[#111317]">
              {service.number}. {service.title[language]}
            </option>
          ))}
        </select>
        {errorText(errors.serviceSlug)}
      </div>

      {/* Custom Calendar & Time Picker */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Custom Date Picker */}
        <div className="lg:col-span-6 space-y-2" data-field="date">
          <span id="booking-date-label" className="block text-xs font-medium tracking-[0.04em] text-[#C2C6CE]">
            {t.booking.fields.date} *
          </span>

          <div
            className={`bg-[#111317] border p-4 ${
              errors.date ? 'border-[#FF6B6B]' : 'border-white/15'
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <button
                type="button"
                disabled={!canGoPrevMonth}
                aria-label={t.booking.calendar.prevMonth}
                onClick={() =>
                  setCalendarMonth(
                    (prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1)
                  )
                }
                className="w-8 h-8 inline-flex items-center justify-center border border-white/15 text-white disabled:opacity-30 disabled:cursor-not-allowed hover:border-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <span className="text-sm font-semibold text-white tracking-tight">
                {t.booking.calendar.months[calendarMonth.getMonth()]}{' '}
                <span className="tabular-nums text-[#9499A2]">{calendarMonth.getFullYear()}</span>
              </span>

              <button
                type="button"
                aria-label={t.booking.calendar.nextMonth}
                onClick={() =>
                  setCalendarMonth(
                    (prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1)
                  )
                }
                className="w-8 h-8 inline-flex items-center justify-center border border-white/15 text-white hover:border-white transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-7 gap-1 mb-2 text-center">
              {t.booking.calendar.weekdays.map((wd, i) => (
                <span
                  key={wd}
                  className={`text-[11px] font-medium py-1 ${
                    i >= 5 ? 'text-[#6B7280]' : 'text-[#9499A2]'
                  }`}
                >
                  {wd}
                </span>
              ))}
            </div>

            <div role="group" aria-labelledby="booking-date-label" className="grid grid-cols-7 gap-1">
              {calendarDays.map((cell, idx) => {
                if (!cell) return <div key={`empty-${idx}`} />;
                const selected = form.date === cell.iso;
                return (
                  <button
                    key={cell.iso}
                    type="button"
                    aria-pressed={selected}
                    disabled={!cell.selectable}
                    title={cell.isWeekend ? t.booking.calendar.closedDayHint : cell.iso}
                    onClick={() => {
                      updateField('date', cell.iso);
                    }}
                    className={`h-9 text-xs font-medium tabular-nums transition-colors ${
                      selected
                        ? 'bg-[#0066FF] text-white font-semibold'
                        : cell.selectable
                          ? 'text-white hover:bg-white/10 cursor-pointer'
                          : 'text-[#4B515C] cursor-not-allowed line-through'
                    }`}
                  >
                    {cell.date.getDate()}
                  </button>
                );
              })}
            </div>

            <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between gap-2 text-[11px] text-[#9499A2]">
              <span className="inline-flex items-center gap-1.5">
                <CalendarIcon className="w-3.5 h-3.5 text-[#0066FF]" aria-hidden="true" />
                <span>{form.date || t.booking.fields.datePlaceholder}</span>
              </span>
              <span className="hidden sm:inline">{t.booking.calendar.closedDayHint}</span>
            </div>
          </div>
          {errorText(errors.date)}
        </div>

        {/* Custom Time Picker */}
        <div className="lg:col-span-6 space-y-2" data-field="time">
          <span id="booking-time-label" className="block text-xs font-medium tracking-[0.04em] text-[#C2C6CE]">
            {t.booking.fields.time} *
          </span>
          <div
            className={`bg-[#111317] border p-4 ${
              errors.time ? 'border-[#FF6B6B]' : 'border-white/15'
            }`}
          >
            <div role="group" aria-labelledby="booking-time-label" className="grid grid-cols-4 gap-2">
              {SITE_CONFIG.timeSlots.map((slot) => {
                const selected = form.time === slot;
                return (
                  <button
                    key={slot}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => updateField('time', slot)}
                    className={`py-2.5 text-xs font-medium tabular-nums border transition-colors cursor-pointer ${
                      selected
                        ? 'bg-[#0066FF] border-[#0066FF] text-white font-semibold'
                        : 'border-white/10 text-[#D4D7DD] hover:border-white/40 hover:text-white'
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
            <div className="mt-4 pt-3 border-t border-white/10 flex items-center gap-2 text-[11px] text-[#9499A2]">
              <Clock className="w-3.5 h-3.5 text-[#0066FF] shrink-0" aria-hidden="true" />
              <span>{t.booking.calendar.workingHoursHint}</span>
            </div>
          </div>
          {errorText(errors.time)}
        </div>
      </div>

      {/* Description */}
      <div data-field="description">
        <label htmlFor="booking-description" className="block text-xs font-medium tracking-[0.04em] text-[#C2C6CE] mb-2">
          {t.booking.fields.description} *
        </label>
        <textarea
          id="booking-description"
          aria-invalid={Boolean(errors.description)}
          rows={4}
          value={form.description}
          onChange={(e) => updateField('description', e.target.value)}
          placeholder={t.booking.fields.descriptionPlaceholder}
          className={`${inputBase} resize-y min-h-[112px] ${
            errors.description ? 'border-[#FF6B6B]' : ''
          }`}
        />
        {errorText(errors.description)}
      </div>

      {/* Privacy consent */}
      <div data-field="privacyAccepted" className="space-y-2">
        <label className="flex items-start gap-3 cursor-pointer">
          <button
            type="button"
            role="checkbox"
            aria-label={t.booking.fields.privacy}
            aria-checked={form.privacyAccepted}
            onClick={() => updateField('privacyAccepted', !form.privacyAccepted)}
            className={`mt-0.5 w-5 h-5 shrink-0 border inline-flex items-center justify-center transition-colors cursor-pointer ${
              form.privacyAccepted
                ? 'bg-[#0066FF] border-[#0066FF] text-white'
                : errors.privacyAccepted
                  ? 'border-[#FF6B6B] bg-[#111317]'
                  : 'border-white/30 bg-[#111317] hover:border-white'
            }`}
          >
            {form.privacyAccepted && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
          </button>
          <span className="text-xs sm:text-sm text-[#B5BAC3] leading-relaxed">
            {t.booking.fields.privacy}{' '}
            <Link
              to="/privatumo-politika"
              className="text-white underline underline-offset-4 hover:text-[#6FA6FF] transition-colors"
            >
              {t.booking.fields.privacyLink}
            </Link>
            .
          </span>
        </label>
        {errorText(errors.privacyAccepted)}
      </div>

      {/* Submit */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-white/10">
        <p className="text-xs text-[#9499A2] max-w-md leading-relaxed">
          {language === 'lt' ? 'Galutinį vizito laiką patvirtins serviso komanda.' : 'Окончательное время визита подтвердит команда сервиса.'}
        </p>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2.5 bg-[#0066FF] hover:bg-[#0052CC] disabled:opacity-60 text-white text-sm font-semibold py-4 px-8 transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <span>{submitting ? t.booking.submitting : language === 'lt' ? 'Paruošti laišką' : 'Подготовить письмо'}</span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
