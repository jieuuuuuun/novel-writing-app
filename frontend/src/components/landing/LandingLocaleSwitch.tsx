"use client";

import { useLocale } from "@/components/i18n/LocaleProvider";
import type { Locale } from "@/i18n/messages";
import styles from "./landing.module.css";

const languageOptions: Array<{
  value: Locale;
  labelKey: "languageKorean" | "languageEnglish";
  codeKey: "languageKoreanCode" | "languageEnglishCode";
}> = [
  {
    value: "ko",
    labelKey: "languageKorean",
    codeKey: "languageKoreanCode",
  },
  {
    value: "en",
    labelKey: "languageEnglish",
    codeKey: "languageEnglishCode",
  },
];

export default function LandingLocaleSwitch() {
  const { locale, messages: copy, setLocale } = useLocale();

  return (
    <div
      className={styles.localeSwitch}
      role="radiogroup"
      aria-label={copy.settings.languageGroupLabel}
    >
      {languageOptions.map((option) => {
        const selected = locale === option.value;
        const label = copy.settings[option.labelKey];

        return (
          <button
            key={option.value}
            className={`${styles.localeOption}${
              selected ? ` ${styles.localeOptionActive}` : ""
            }`}
            type="button"
            role="radio"
            aria-checked={selected}
            aria-label={label}
            onClick={() => setLocale(option.value)}
          >
            <span className={styles.localeLabelFull}>{label}</span>
            <span className={styles.localeLabelShort} aria-hidden="true">
              {copy.settings[option.codeKey]}
            </span>
          </button>
        );
      })}
    </div>
  );
}
