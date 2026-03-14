import { Injectable } from '@angular/core';
import { TRANSLATIONS } from '../constant/translate';

@Injectable({
  providedIn: 'root'
})
export class TranslationService {
  currentLang: 'en' | 'ar' = 'en';
  labels = TRANSLATIONS.en;

  constructor() {
    // Optional: Check if the user has a saved preference in LocalStorage
    const savedLang = localStorage.getItem('lang') as 'en' | 'ar';
    if (savedLang) {
      this.setLanguage(savedLang);
    }
  }

  setLanguage(lang: 'en' | 'ar') {
    this.currentLang = lang;
    this.labels = TRANSLATIONS[lang];
    document.dir = lang === 'ar' ? 'rtl' : 'ltr';
    localStorage.setItem('lang', lang);
  }

  toggleLanguage() {
    const newLang = this.currentLang === 'en' ? 'ar' : 'en';
    this.setLanguage(newLang);
  }
}
