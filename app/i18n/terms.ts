// TERMS OF USE FOR THE ATTENDANCE APP (/terms)
//
// The German version is authoritative; en/bg are translations.
// If you change the terms, update all three languages and the "updated" date.

import type { LangCode } from "./languages";
import {
  CLUB_EMAIL,
  CLUB_IMPRESSUM_URL,
  type LegalDocument,
} from "./legal";

export const termsTranslations: Record<LangCode, LegalDocument> = {
  de: {
    title: "Nutzungsbedingungen der Anwesenheits-App",
    updated: "Stand: 26. November 2026",
    sections: [
      {
        heading: "1. Über die App",
        blocks: [
          `Die App wird von der Bulgarischen Tanzgruppe Lisichka e.V. betrieben (siehe [Impressum](${CLUB_IMPRESSUM_URL})). Sie dient der Registrierung für die Proben des Vereins und der Erfassung der Anwesenheit. Die Nutzung ist kostenlos.`,
        ],
      },
      {
        heading: "2. Wer sich registrieren kann",
        blocks: [
          "Registrieren kann sich, wer an den Proben des Vereins teilnimmt. Wer unter 18 Jahre alt ist, braucht die Zustimmung eines Elternteils oder einer erziehungsberechtigten Person.",
        ],
      },
      {
        heading: "3. Dein Konto",
        blocks: [
          `Halte dein Passwort geheim und trag dich nur für dich selbst ein. Wenn du glaubst, dass jemand anderes dein Konto nutzt, melde dich unter ${CLUB_EMAIL}.`,
        ],
      },
      {
        heading: "4. Regeln für die Nutzung",
        blocks: [
          [
            "Mach wahrheitsgemäße Angaben.",
            "Trag dich nicht für andere ein und nicht für Proben, an denen du nicht teilgenommen hast.",
            "Versuch nicht, auf Daten anderer oder auf Bereiche der App zuzugreifen, für die du keine Berechtigung hast.",
            "Lade keine beleidigenden oder rechtswidrigen Inhalte hoch.",
          ],
        ],
      },
      {
        heading: "5. Profilfoto",
        blocks: [
          "Das Profilfoto muss dich gut erkennbar zeigen, und du musst es verwenden dürfen. Es darf keine Nacktheit, Hasssymbole oder anstößigen Inhalte enthalten. Der Verein kann Fotos entfernen, die gegen diese Regeln verstoßen.",
        ],
      },
      {
        heading: "6. Deine Daten",
        blocks: [
          "Wie wir mit deinen Daten umgehen, steht in den [Datenschutzhinweisen](/privacy).",
        ],
      },
      {
        heading: "7. Verfügbarkeit",
        blocks: [
          "Wir bemühen uns, die App erreichbar zu halten, können das aber nicht garantieren. Der Verein kann die App ändern oder einstellen.",
        ],
      },
      {
        heading: "8. Konto beenden",
        blocks: [
          `Du kannst jederzeit verlangen, dass dein Konto gelöscht wird: Schreib dazu an ${CLUB_EMAIL}. Der Verein kann Konten sperren, die gegen diese Bedingungen verstoßen.`,
        ],
      },
      {
        heading: "9. Haftung",
        blocks: [
          "Der Verein haftet unbeschränkt bei Vorsatz und grober Fahrlässigkeit sowie bei Verletzung von Leben, Körper oder Gesundheit. Bei leichter Fahrlässigkeit haftet der Verein nur für die Verletzung wesentlicher Pflichten und begrenzt auf den vorhersehbaren Schaden. Im Übrigen gelten die gesetzlichen Regelungen.",
        ],
      },
      {
        heading: "10. Änderungen",
        blocks: [
          "Wir können diese Bedingungen ändern. Das Datum oben zeigt den aktuellen Stand. Bei wesentlichen Änderungen informieren wir dich vorher.",
        ],
      },
      {
        heading: "11. Sprache und Recht",
        blocks: [
          "Es gilt deutsches Recht. Diese Bedingungen gibt es auch auf Englisch und Bulgarisch; maßgeblich ist die deutsche Fassung.",
        ],
      },
    ],
  },

  en: {
    title: "Terms of Use for the Attendance App",
    updated: "Last updated: 26 November 2026",
    intro:
      "This is a translation; the German version is authoritative.",
    sections: [
      {
        heading: "1. About the app",
        blocks: [
          `The app is run by Bulgarische Tanzgruppe Lisichka e.V. (see [Impressum](${CLUB_IMPRESSUM_URL})). It is used to register for the club's rehearsals and to record attendance. Using it is free.`,
        ],
      },
      {
        heading: "2. Who can register",
        blocks: [
          "Anyone taking part in the club's rehearsals can register. If you are under 18, you need the agreement of a parent or legal guardian.",
        ],
      },
      {
        heading: "3. Your account",
        blocks: [
          `Keep your password secret and only check in for yourself. If you think someone else is using your account, contact us at ${CLUB_EMAIL}.`,
        ],
      },
      {
        heading: "4. Rules for using the app",
        blocks: [
          [
            "Give truthful information.",
            "Don't check in for other people or for rehearsals you didn't attend.",
            "Don't try to access other people's data or parts of the app you aren't allowed to use.",
            "Don't upload offensive or illegal content.",
          ],
        ],
      },
      {
        heading: "5. Profile photo",
        blocks: [
          "Your profile photo must clearly show you, and you must have the right to use it. It must not contain nudity, hate symbols or offensive content. The club may remove photos that break these rules.",
        ],
      },
      {
        heading: "6. Your data",
        blocks: [
          "How we handle your data is explained in the [privacy notice](/privacy).",
        ],
      },
      {
        heading: "7. Availability",
        blocks: [
          "We try to keep the app available but can't guarantee it. The club may change or discontinue the app.",
        ],
      },
      {
        heading: "8. Closing your account",
        blocks: [
          `You can ask for your account to be deleted at any time by writing to ${CLUB_EMAIL}. The club may block accounts that break these terms.`,
        ],
      },
      {
        heading: "9. Liability",
        blocks: [
          "The club is liable without limitation for intent and gross negligence, and for injury to life, body or health. For slight negligence, the club is only liable for breach of essential obligations, limited to foreseeable damage. Otherwise, the statutory rules apply.",
        ],
      },
      {
        heading: "10. Changes",
        blocks: [
          "We may change these terms. The date at the top shows the current version. We will tell you in advance about significant changes.",
        ],
      },
      {
        heading: "11. Language and law",
        blocks: [
          "German law applies. These terms are also available in German and Bulgarian; the German version is authoritative.",
        ],
      },
    ],
  },

  bg: {
    title: "Условия за ползване на приложението за присъствие",
    updated: "Последна актуализация: 26 ноември 2026 г.",
    intro: "Това е превод; меродавна е германската версия.",
    sections: [
      {
        heading: "1. За приложението",
        blocks: [
          `Приложението се поддържа от Bulgarische Tanzgruppe Lisichka e.V. (виж [Импресум](${CLUB_IMPRESSUM_URL})). То служи за регистрация за репетициите на сдружението и за отчитане на присъствието. Ползването е безплатно.`,
        ],
      },
      {
        heading: "2. Кой може да се регистрира",
        blocks: [
          "Всеки, който участва в репетициите на сдружението. Ако си под 18 години, ти е нужно съгласието на родител или законен настойник.",
        ],
      },
      {
        heading: "3. Твоят профил",
        blocks: [
          `Пази паролата си в тайна и се отбелязвай само за себе си. Ако смяташ, че някой друг използва профила ти, пиши ни на ${CLUB_EMAIL}.`,
        ],
      },
      {
        heading: "4. Правила за ползване",
        blocks: [
          [
            "Давай вярна информация.",
            "Не отбелязвай други хора и не се отбелязвай за репетиции, на които не си присъствал/а.",
            "Не опитвай да достъпваш чужди данни или части от приложението, до които нямаш право.",
            "Не качвай обидно или незаконно съдържание.",
          ],
        ],
      },
      {
        heading: "5. Профилна снимка",
        blocks: [
          "Профилната снимка трябва ясно да показва теб и трябва да имаш право да я използваш. Не трябва да съдържа голота, символи на омраза или обидно съдържание. Сдружението може да премахва снимки, които нарушават тези правила.",
        ],
      },
      {
        heading: "6. Твоите данни",
        blocks: [
          "Как обработваме данните ти е обяснено в [информацията за поверителност](/privacy).",
        ],
      },
      {
        heading: "7. Достъпност",
        blocks: [
          "Стараем се приложението да е достъпно, но не можем да го гарантираме. Сдружението може да промени или спре приложението.",
        ],
      },
      {
        heading: "8. Закриване на профила",
        blocks: [
          `Можеш по всяко време да поискаш изтриване на профила си, като пишеш на ${CLUB_EMAIL}. Сдружението може да блокира профили, които нарушават тези условия.`,
        ],
      },
      {
        heading: "9. Отговорност",
        blocks: [
          "Сдружението носи неограничена отговорност при умисъл и груба небрежност, както и при увреждане на живота, тялото или здравето. При лека небрежност сдружението отговаря само за нарушаване на съществени задължения и до размера на предвидимите вреди. Във всички останали случаи важат законовите разпоредби.",
        ],
      },
      {
        heading: "10. Промени",
        blocks: [
          "Може да променяме тези условия. Датата горе показва актуалната версия. При съществени промени ще те уведомим предварително.",
        ],
      },
      {
        heading: "11. Език и приложимо право",
        blocks: [
          "Прилага се германското право. Условията са налични и на немски и английски език; меродавна е германската версия.",
        ],
      },
    ],
  },
};
