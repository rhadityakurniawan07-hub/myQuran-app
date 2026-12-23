export type GuideSubRule = {
  title: string
  explanation: string
  lettersLabel?: string
  letters?: string
  exampleLabel?: string
  examples?: string[]
}

export type GuideCategory = {
  title: string
  rules: GuideSubRule[]
}

export const TAJWID_GUIDE: GuideCategory[] = [
  {
    title: "Hukum Nun Mati dan Tanwin",
    rules: [
      {
        title: "Idzhar Halqi",
        explanation:
          "Apabila Nun Sukun atau Tanwin bertemu dengan salah satu huruf Idzhar, maka huruf Nun Sukun atau Tanwin dibaca jelas tanpa ada dengung atau samar dan tidak ditahan",
        lettersLabel: "Huruf-huruf Idzhar Halqi adalah sebagai berikut:",
        letters: "أ هـ ح خ ع غ",
        exampleLabel: "Contoh Idzhar:",
        examples: ["مِنْ إِنْسَانٍ", "مِنْ أَمْرِنَا", "يَوْمَئِذٍ", "مِنْ خَوْفٍ", "مِنْ عِلْمٍ", "مِنْ غِلٍّ"],
      },
      {
        title: "Idgham Bighunnah",
        explanation:
          "Apabila Nun Sukun atau Tanwin bertemu dengan salah satu huruf Idgham Bighunnah pada dua kata yang berbeda, maka cara membacanya dimasukkan ke dalam huruf berikutnya dengan tempo ghunnah (dengung) yang dipanjangkan.",
        lettersLabel: "Huruf-huruf Idgham Bighunnah adalah sebagai berikut:",
        letters: "ي ن م و",
        exampleLabel: "Contoh Idgham Bighunnah:",
        examples: ["مَنْ يَعْمَلْ", "مِنْ نِعْمَةٍ", "مِنْ مَاءٍ", "مِنْ وَلِيٍّ"],
      },
      {
        title: "Idgham Bilaghunnah",
        explanation:
          "Apabila Nun Sukun atau Tanwin bertemu dengan huruf Lam atau Ra, maka cara membacanya dimasukkan ke dalam huruf berikutnya tanpa dengung.",
        lettersLabel: "Huruf-huruf Idgham Bilaghunnah adalah sebagai berikut:",
        letters: "ل ر",
        exampleLabel: "Contoh Idgham Bilaghunnah:",
        examples: ["مِنْ رَبِّهِمْ", "فَإِنْ لَمْ تَفْعَلُوا"],
      },
      {
        title: "Iqlab",
        explanation:
          "Apabila Nun Sukun atau Tanwin bertemu dengan huruf Ba, maka cara membacanya dengan mengganti huruf Nun atau Tanwin menjadi Mim disertai dengung.",
        lettersLabel: "Huruf Iqlab adalah sebagai berikut:",
        letters: "ب",
        exampleLabel: "Contoh Iqlab:",
        examples: ["مِنْ بَعْدِ", "أَنْبِئْهُمْ", "سَمِيعٌ بَصِيرٌ"],
      },
      {
        title: "Ikhfa Haqiqi",
        explanation:
          "Apabila Nun Sukun atau Tanwin bertemu dengan salah satu huruf Ikhfa, maka cara membacanya samar-samar antara jelas dan dengung disertai ghunnah.",
        lettersLabel: "Huruf-huruf Ikhfa Haqiqi adalah sebagai berikut:",
        letters: "ت ث ج د ذ ز س ش ص ض ط ظ ف ق ك",
        exampleLabel: "Contoh Ikhfa:",
        examples: ["مِنْ شَرٍّ", "أَنْتُمْ", "مِنْ قَبْلِ"],
      },
    ],
  },
  {
    title: "Hukum Nun dan Mim Bertasydid",
    rules: [
      {
        title: "Ghunnah Nun Tasydid",
        explanation:
          "Apabila terdapat huruf Nun bertasydid, maka wajib dibaca dengan dengung (ghunnah) selama dua harakat.",
        lettersLabel: "Hurufnya adalah sebagai berikut:",
        letters: "ن",
        exampleLabel: "Contoh Ghunnah Nun:",
        examples: ["إِنَّ", "أَنَّهُمْ", "مِنَّا"],
      },
      {
        title: "Ghunnah Mim Tasydid",
        explanation:
          "Apabila terdapat huruf Mim bertasydid, maka wajib dibaca dengan dengung (ghunnah) selama dua harakat.",
        lettersLabel: "Hurufnya adalah sebagai berikut:",
        letters: "م",
        exampleLabel: "Contoh Ghunnah Mim:",
        examples: ["ثُمَّ", "عَمَّ", "إِنَّمَا"],
      },
    ],
  },
  {
    title: "Hukum Mim Mati",
    rules: [
      {
        title: "Ikhfa Syafawi",
        explanation:
          "Apabila Mim Sukun bertemu dengan huruf Ba, maka cara membacanya samar-samar di bibir disertai dengung.",
        lettersLabel: "Huruf Ikhfa Syafawi adalah sebagai berikut:",
        letters: "ب",
        exampleLabel: "Contoh Ikhfa Syafawi:",
        examples: ["تَرْمِيهِمْ بِحِجَارَةٍ", "أَنْتُمْ بِهِ"],
      },
      {
        title: "Idgham Mimi",
        explanation:
          "Apabila Mim Sukun bertemu dengan huruf Mim, maka cara membacanya dileburkan ke huruf Mim berikutnya disertai dengung.",
        lettersLabel: "Huruf Idgham Mimi adalah sebagai berikut:",
        letters: "م",
        exampleLabel: "Contoh Idgham Mimi:",
        examples: ["لَهُمْ مَا", "لَهُمْ مَغْفِرَةٌ"],
      },
      {
        title: "Izhar Syafawi",
        explanation:
          "Apabila Mim Sukun bertemu dengan huruf selain Ba dan Mim, maka cara membacanya jelas di bibir tanpa dengung.",
        lettersLabel: "Huruf-hurufnya adalah seluruh huruf hijaiyah selain:",
        letters: "ب م",
        exampleLabel: "Contoh Izhar Syafawi:",
        examples: ["عَلَيْهِمْ غَيْرِ", "أَمْ لَمْ"],
      },
    ],
  },
  {
    title: "Hukum Idgham",
    rules: [
      {
        title: "Idgham Mutamatsilain",
        explanation:
          "Apabila dua huruf yang sama bertemu, yaitu huruf pertama sukun dan huruf kedua berharakat, maka huruf pertama dimasukkan ke dalam huruf kedua.",
        exampleLabel: "Contoh Idgham Mutamatsilain:",
        examples: ["قَدْ دَخَلُوا", "وَاذْكُرْ رَبَّكَ"],
      },
      {
        title: "Idgham Mutajanisain",
        explanation:
          "Apabila dua huruf yang bertemu memiliki makhraj yang sama tetapi sifat yang berbeda, maka huruf pertama dimasukkan ke dalam huruf kedua.",
        exampleLabel: "Contoh Idgham Mutajanisain:",
        examples: ["قَدْ تَبَيَّنَ", "أُجِيبَتْ دَعْوَتُكُمَا"],
      },
      {
        title: "Idgham Mutaqaribayn",
        explanation:
          "Apabila dua huruf yang bertemu memiliki makhraj dan sifat yang berdekatan, maka huruf pertama dimasukkan ke dalam huruf kedua.",
        exampleLabel: "Contoh Idgham Mutaqaribayn:",
        examples: ["قُلْ رَبِّ", "لَقَدْ كَانَ"],
      },
    ],
  },
  {
    title: "Hukum Mad",
    rules: [
      {
        title: "Mad Thabi'i",
        explanation:
          "Apabila huruf mad (Alif, Wau, Ya) tidak diikuti oleh hamzah atau sukun, maka dibaca panjang dua harakat.",
        lettersLabel: "Huruf-huruf mad adalah sebagai berikut:",
        letters: "ا و ي",
        exampleLabel: "Contoh Mad Thabi'i:",
        examples: ["كِتَابٌ", "يَقُولُ", "الرَّحْمَنِ"],
      },
      {
        title: "Mad Wajib Muttasil",
        explanation:
          "Apabila huruf mad bertemu dengan hamzah dalam satu kata, maka dibaca panjang empat sampai lima harakat.",
        lettersLabel: "Huruf-huruf mad adalah sebagai berikut:",
        letters: "ا و ي",
        exampleLabel: "Contoh Mad Wajib Muttasil:",
        examples: ["جَاءَ", "السَّمَاءِ", "سَوَاءٌ"],
      },
      {
        title: "Mad Jaiz Munfasil",
        explanation:
          "Apabila huruf mad berada di akhir kata dan bertemu hamzah di awal kata berikutnya, maka boleh dibaca dua sampai lima harakat.",
        lettersLabel: "Huruf-huruf mad adalah sebagai berikut:",
        letters: "ا و ي",
        exampleLabel: "Contoh Mad Jaiz Munfasil:",
        examples: ["بِمَا أُنْزِلَ", "مَا أَنْزَلَ"],
      },
      {
        title: "Mad Arid Lissukun",
        explanation:
          "Apabila huruf mad diikuti huruf hidup yang diwaqafkan (berhenti), maka dibaca panjang dua, empat, atau enam harakat.",
        lettersLabel: "Huruf-huruf mad adalah sebagai berikut:",
        letters: "ا و ي",
        exampleLabel: "Contoh Mad Arid Lissukun:",
        examples: ["الرَّحِيمِ", "نَسْتَعِينُ"],
      },
    ],
  },
  {
    title: "Hukum Ra",
    rules: [
      {
        title: "Ra Tafkhim",
        explanation:
          "Apabila huruf Ra berharakat fathah atau dhamah, atau sukun yang didahului fathah atau dhamah, maka dibaca tebal.",
        lettersLabel: "Hurufnya adalah sebagai berikut:",
        letters: "ر",
        exampleLabel: "Contoh Ra Tafkhim:",
        examples: ["رَبُّكَ", "وَالرَّحْمَنِ", "قُرْآنُ"],
      },
      {
        title: "Ra Tarqiq",
        explanation:
          "Apabila huruf Ra berharakat kasrah, atau sukun yang didahului kasrah, maka dibaca tipis.",
        lettersLabel: "Hurufnya adalah sebagai berikut:",
        letters: "ر",
        exampleLabel: "Contoh Ra Tarqiq:",
        examples: ["رِزْقًا", "فِرْعَوْنِ", "بَشِيرٌ"],
      },
    ],
  },
]
