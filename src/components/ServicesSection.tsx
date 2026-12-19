import { useMemo, useState } from 'react';
import { ArrowUpRight, Check, Hand, SprayCan } from 'lucide-react';
import { PLAY_STORE_URL, SERVICE_ITEMS } from '../data/services';
import { localizeService, UI_COPY, type Language } from '../data/translations';
import type { ServicePillar } from '../types';
import {
  calculateCleaningEstimate,
  calculateMassageEstimate,
  formatRupiah,
} from '../utils/pricing';

interface ServicesSectionProps {
  lang: Language;
}

export function ServicesSection({ lang }: ServicesSectionProps) {
  const t = UI_COPY[lang].services;
  const [activePillar, setActivePillar] = useState<ServicePillar>('massage');

  const massageServices = useMemo(
    () =>
      SERVICE_ITEMS.filter((item) => item.pillar === 'massage').map((item) =>
        localizeService(item, lang)
      ),
    [lang]
  );
  const cleaningServices = useMemo(
    () =>
      SERVICE_ITEMS.filter((item) => item.pillar === 'cleaning').map((item) =>
        localizeService(item, lang)
      ),
    [lang]
  );

  const [selectedMassageId, setSelectedMassageId] = useState(SERVICE_ITEMS[0].id);
  const [massageDuration, setMassageDuration] = useState<60 | 90 | 120>(90);
  const [massageSessions, setMassageSessions] = useState<number>(1);
  const [addAromatherapy, setAddAromatherapy] = useState(false);
  const [addWarmCompress, setAddWarmCompress] = useState(false);

  const [selectedCleaningId, setSelectedCleaningId] = useState('daily-home-cleaning');
  const [cleaningHours, setCleaningHours] = useState<2 | 3 | 4>(2);
  const [cleanersCount, setCleanersCount] = useState<1 | 2>(1);
  const [addBathroomDeep, setAddBathroomDeep] = useState(false);
  const [addBasicSupplies, setAddBasicSupplies] = useState(true);

  const visibleServices = activePillar === 'massage' ? massageServices : cleaningServices;

  const selectedMassage =
    massageServices.find((item) => item.id === selectedMassageId) ?? massageServices[0];
  const selectedCleaning =
    cleaningServices.find((item) => item.id === selectedCleaningId) ?? cleaningServices[0];

  const estimatedTotal =
    activePillar === 'massage'
      ? calculateMassageEstimate({
          basePriceIdr: selectedMassage.basePriceIdr,
          baseDurationMinutes: selectedMassage.baseDurationMinutes,
          selectedDurationMinutes: massageDuration,
          sessions: massageSessions,
          addAromatherapyOil: addAromatherapy,
          addWarmCompress,
        })
      : calculateCleaningEstimate({
          basePriceIdr: selectedCleaning.basePriceIdr,
          hours: cleaningHours,
          cleaners: cleanersCount,
          addBathroomDeepClean: addBathroomDeep,
          addBasicSupplies,
        });

  return (
    <section id="layanan" className="py-16 lg:py-24 bg-white scroll-mt-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-orange-700 mb-2">{t.eyebrow}</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-zinc-900">
              {t.title}
            </h2>
            <p className="mt-3 text-base text-zinc-600 leading-relaxed">{t.subtitle}</p>
          </div>

          <div
            role="tablist"
            aria-label={t.tabLabel}
            className="inline-flex items-center p-1 bg-zinc-100 rounded-xl border border-zinc-200 self-start md:self-auto shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activePillar === 'massage'}
              onClick={() => setActivePillar('massage')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${
                activePillar === 'massage'
                  ? 'bg-orange-600 text-white shadow-sm'
                  : 'text-zinc-700 hover:text-zinc-900'
              }`}
            >
              <Hand className="w-4 h-4 shrink-0" aria-hidden="true" />
              Gett Massage
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activePillar === 'cleaning'}
              onClick={() => setActivePillar('cleaning')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${
                activePillar === 'cleaning'
                  ? 'bg-orange-600 text-white shadow-sm'
                  : 'text-zinc-700 hover:text-zinc-900'
              }`}
            >
              <SprayCan className="w-4 h-4 shrink-0" aria-hidden="true" />
              Gett Cleaning
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleServices.map((service) => {
            const isSelected =
              activePillar === 'massage'
                ? selectedMassageId === service.id
                : selectedCleaningId === service.id;

            return (
              <div
                key={service.id}
                className={`rounded-2xl p-6 border transition-colors flex flex-col h-full ${
                  isSelected
                    ? 'border-orange-500 bg-orange-50/40'
                    : 'border-zinc-200 bg-white hover:border-orange-300'
                }`}
              >
                <div className="flex items-baseline justify-between gap-4 mb-3">
                  <span className="text-sm font-semibold text-orange-700 tabular-nums">
                    {service.number}. {service.pillar === 'massage' ? 'Massage' : 'Cleaning'}
                  </span>
                  <span className="text-xs font-medium text-zinc-500 tabular-nums whitespace-nowrap">
                    {service.durationLabel}
                  </span>
                </div>

                <h3 className="font-display font-bold text-xl text-zinc-900 mb-2">
                  {service.name}
                </h3>
                <p className="text-sm text-zinc-600 leading-relaxed mb-4">{service.shortDesc}</p>

                <ul className="space-y-2 mb-6 text-sm text-zinc-700">
                  {service.inclusions.map((inc) => (
                    <li key={inc} className="flex items-start gap-2">
                      <Check
                        className="w-4 h-4 text-orange-600 mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-4 border-t border-zinc-200/80 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-xs text-zinc-500">{t.startingFrom}</p>
                    <p className="font-display font-bold text-lg text-zinc-900 tabular-nums">
                      {formatRupiah(service.basePriceIdr)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      if (activePillar === 'massage') {
                        setSelectedMassageId(service.id);
                      } else {
                        setSelectedCleaningId(service.id);
                      }
                      document
                        .getElementById('estimator-layanan')
                        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                      isSelected
                        ? 'bg-orange-600 text-white'
                        : 'bg-zinc-100 text-zinc-800 hover:bg-orange-100 hover:text-orange-800'
                    }`}
                  >
                    {isSelected ? t.selectedBtn : t.calcBtn}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive Estimator */}
        <div
          id="estimator-layanan"
          className="mt-12 rounded-2xl border border-zinc-200 bg-zinc-50 p-6 sm:p-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold text-orange-700 mb-1">{t.estEyebrow}</p>
              <h3 className="font-display font-bold text-2xl text-zinc-900 mb-5">
                {t.estTitlePrefix} {activePillar === 'massage' ? 'Gett Massage' : 'Gett Cleaning'}
              </h3>

              {activePillar === 'massage' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <label className="flex flex-col gap-1.5 text-sm font-medium text-zinc-800">
                    <span>{t.treatmentLabel}</span>
                    <select
                      value={selectedMassageId}
                      onChange={(e) => setSelectedMassageId(e.target.value)}
                      className="h-11 rounded-lg border border-zinc-300 bg-white px-3 text-sm text-zinc-900 focus:border-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-600/20"
                    >
                      {massageServices.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="flex flex-col gap-1.5 text-sm font-medium text-zinc-800">
                    <span>{t.sessionsLabel}</span>
                    <select
                      value={massageSessions}
                      onChange={(e) => setMassageSessions(Number(e.target.value))}
                      className="h-11 rounded-lg border border-zinc-300 bg-white px-3 text-sm text-zinc-900 focus:border-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-600/20"
                    >
                      {[1, 2, 3, 4].map((n) => (
                        <option key={n} value={n}>
                          {n} {t.personUnit}
                        </option>
                      ))}
                    </select>
                  </label>

                  <div className="sm:col-span-2">
                    <span className="block text-sm font-medium text-zinc-800 mb-2">
                      {t.durationLabel}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {([60, 90, 120] as const).map((dur) => (
                        <button
                          key={dur}
                          type="button"
                          onClick={() => setMassageDuration(dur)}
                          className={`px-4 py-2 text-sm font-semibold rounded-lg border transition-colors tabular-nums ${
                            massageDuration === dur
                              ? 'bg-orange-600 text-white border-orange-600'
                              : 'bg-white text-zinc-800 border-zinc-300 hover:border-orange-400'
                          }`}
                        >
                          {dur} {t.minuteUnit}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="sm:col-span-2 flex flex-wrap gap-x-6 gap-y-3 pt-1">
                    <label className="inline-flex items-center gap-2.5 text-sm text-zinc-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={addAromatherapy}
                        onChange={(e) => setAddAromatherapy(e.target.checked)}
                        className="w-4 h-4 accent-orange-600 rounded"
                      />
                      <span>{t.addOil}</span>
                    </label>
                    <label className="inline-flex items-center gap-2.5 text-sm text-zinc-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={addWarmCompress}
                        onChange={(e) => setAddWarmCompress(e.target.checked)}
                        className="w-4 h-4 accent-orange-600 rounded"
                      />
                      <span>{t.addCompress}</span>
                    </label>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <label className="flex flex-col gap-1.5 text-sm font-medium text-zinc-800">
                    <span>{t.packageLabel}</span>
                    <select
                      value={selectedCleaningId}
                      onChange={(e) => setSelectedCleaningId(e.target.value)}
                      className="h-11 rounded-lg border border-zinc-300 bg-white px-3 text-sm text-zinc-900 focus:border-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-600/20"
                    >
                      {cleaningServices.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="flex flex-col gap-1.5 text-sm font-medium text-zinc-800">
                    <span>{t.cleanersLabel}</span>
                    <select
                      value={cleanersCount}
                      onChange={(e) => setCleanersCount(Number(e.target.value) as 1 | 2)}
                      className="h-11 rounded-lg border border-zinc-300 bg-white px-3 text-sm text-zinc-900 focus:border-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-600/20"
                    >
                      <option value={1}>{t.cleaner1}</option>
                      <option value={2}>{t.cleaner2}</option>
                    </select>
                  </label>

                  <div className="sm:col-span-2">
                    <span className="block text-sm font-medium text-zinc-800 mb-2">
                      {t.hoursLabel}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {([2, 3, 4] as const).map((hrs) => (
                        <button
                          key={hrs}
                          type="button"
                          onClick={() => setCleaningHours(hrs)}
                          className={`px-4 py-2 text-sm font-semibold rounded-lg border transition-colors tabular-nums ${
                            cleaningHours === hrs
                              ? 'bg-orange-600 text-white border-orange-600'
                              : 'bg-white text-zinc-800 border-zinc-300 hover:border-orange-400'
                          }`}
                        >
                          {hrs} {t.hourUnit}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="sm:col-span-2 flex flex-wrap gap-x-6 gap-y-3 pt-1">
                    <label className="inline-flex items-center gap-2.5 text-sm text-zinc-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={addBathroomDeep}
                        onChange={(e) => setAddBathroomDeep(e.target.checked)}
                        className="w-4 h-4 accent-orange-600 rounded"
                      />
                      <span>{t.addBathroom}</span>
                    </label>
                    <label className="inline-flex items-center gap-2.5 text-sm text-zinc-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={addBasicSupplies}
                        onChange={(e) => setAddBasicSupplies(e.target.checked)}
                        className="w-4 h-4 accent-orange-600 rounded"
                      />
                      <span>{t.addSupplies}</span>
                    </label>
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-4 rounded-xl bg-white border border-zinc-200 p-6 flex flex-col gap-4">
              <div>
                <p className="text-xs font-medium text-zinc-500">{t.totalLabel}</p>
                <p
                  data-testid="estimator-total"
                  className="mt-1 font-display font-bold text-3xl text-orange-600 tabular-nums"
                >
                  {formatRupiah(estimatedTotal)}
                </p>
                <p className="mt-2 text-xs text-zinc-500 leading-relaxed">{t.totalDisclaimer}</p>
              </div>
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full px-4 py-3 text-sm font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors"
              >
                {t.continueOffer}
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
