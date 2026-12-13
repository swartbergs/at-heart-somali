# Project rules

- Keep Swedish and English page copy in `src/i18n/translations.ts` and select it through the existing LanguageContext, so language switching stays consistent.
- Reference uploaded page media through Lovable Assets JSON pointers using their `.url`, so binary uploads stay outside the repository.