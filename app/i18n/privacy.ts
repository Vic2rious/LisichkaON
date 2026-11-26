// PRIVACY NOTICE FOR THE ATTENDANCE APP (/privacy)
//
// Supplements the club's general Datenschutzerklärung on
// lisichka-muenchen.de, which does not cover this app.
// The German version is authoritative; en/bg are translations.
//
// Keep this in sync with what the app actually does. If you add a new
// field, a new service, or change how long data is kept, update all three
// languages and the "updated" date.

import type { LangCode } from "./languages";
import {
  CLUB_EMAIL,
  CLUB_PRIVACY_URL,
  type LegalDocument,
} from "./legal";

const ADDRESS =
  "Bulgarische Tanzgruppe Lisichka e.V., c/o Tihomir Daskalov, Schaidlerstr. 13, 81379 München";
const BOARD = "Iliyan Smilyanski, Georgi Filipov, Tihomir Daskalov";
const BAYLDA =
  "Bayerisches Landesamt für Datenschutzaufsicht (BayLDA), Promenade 18, 91522 Ansbach";

export const privacyTranslations: Record<LangCode, LegalDocument> = {
  de: {
    title: "Datenschutzhinweise zur Anwesenheits-App",
    updated: "Stand: 26. November 2026",
    intro: `Diese Hinweise erklären, wie die Anwesenheits-App der Bulgarischen Tanzgruppe Lisichka e.V. mit deinen personenbezogenen Daten umgeht. Sie ergänzen die allgemeine [Datenschutzerklärung des Vereins](${CLUB_PRIVACY_URL}).`,
    sections: [
      {
        heading: "1. Verantwortlicher",
        blocks: [
          ADDRESS,
          `Vertreten durch den Vorstand: ${BOARD}`,
          `E-Mail: ${CLUB_EMAIL}. An diese Adresse kannst du dich auch mit allen Fragen zum Datenschutz wenden.`,
        ],
      },
      {
        heading: "2. Welche Daten wir verarbeiten",
        blocks: [
          [
            "Konto: E-Mail-Adresse und Passwort. Das Passwort wird nur verschlüsselt (gehasht) gespeichert; niemand im Verein kann es sehen.",
            "Profil: Name, Altersgruppe und Profilfoto.",
            "Freiwillige Angaben: wie du von Lisichka erfahren hast, deine Tanzerfahrung und ob du gern auf der Bühne stehst. Diese Felder kannst du leer lassen.",
            "Bei Personen unter 18 Jahren: die Bestätigung, dass ein Elternteil oder eine erziehungsberechtigte Person einverstanden ist.",
            "Anwesenheit: zu welcher Probe du dich eingetragen hast und wann.",
          ],
        ],
      },
      {
        heading: "3. Zwecke und Rechtsgrundlagen",
        blocks: [
          [
            "Konto, Profil und Anwesenheit: um die Proben zu organisieren und festzuhalten, wer teilnimmt (Art. 6 Abs. 1 lit. b DSGVO – Teilnahme am Vereinsangebot).",
            "Profilfoto: damit die Trainer die Teilnehmenden erkennen können und sich niemand für andere einträgt (Art. 6 Abs. 1 lit. f DSGVO – berechtigtes Interesse).",
            "Freiwillige Angaben: um zu verstehen, wie Menschen uns finden, und die Proben zu planen. Wir verarbeiten sie nur mit deiner Einwilligung, die du durch das Ausfüllen gibst (Art. 6 Abs. 1 lit. a DSGVO).",
          ],
          "Kinder und Jugendliche unter 18 Jahren dürfen sich nur mit Zustimmung eines Elternteils oder einer erziehungsberechtigten Person registrieren.",
        ],
      },
      {
        heading: "4. Wer deine Daten sieht",
        blocks: [
          [
            "Du selbst siehst deine eigenen Daten.",
            "Vom Vorstand benannte Administratoren sehen deine Profildaten (Name, Altersgruppe, Foto, freiwillige Angaben, Registrierungsdatum) und deine Anwesenheitseinträge. Deine E-Mail-Adresse und dein Passwort sehen sie nicht.",
            "Wir verkaufen deine Daten nicht und nutzen sie nicht für Werbung.",
          ],
          "Wir setzen folgende Dienstleister als Auftragsverarbeiter (Art. 28 DSGVO) ein:",
          [
            "Supabase Inc. (USA): Datenbank, Anmeldung und Speicherung der Profilfotos. Die Daten liegen auf Servern in Irland (EU).",
            "Vercel Inc. (USA): Hosting der Website. Beim Aufruf der Seite werden technische Daten wie deine IP-Adresse verarbeitet.",
          ],
          "Mit beiden Anbietern bestehen Verträge zur Auftragsverarbeitung. Soweit ein Zugriff aus den USA möglich ist, sind die Daten durch die EU-Standardvertragsklauseln bzw. das EU-US Data Privacy Framework geschützt.",
        ],
      },
      {
        heading: "5. Speicherdauer",
        blocks: [
          [
            "Anwesenheitseinträge werden nach 2 Jahren automatisch gelöscht.",
            "Konto, Profil und Foto speichern wir, bis du die Löschung verlangst oder nicht mehr am Vereinsangebot teilnimmst.",
          ],
        ],
      },
      {
        heading: "6. Speicherung auf deinem Gerät",
        blocks: [
          "Die App speichert deine Anmeldesitzung und die gewählte Sprache im lokalen Speicher deines Browsers. Beides ist für die Funktion der App unbedingt erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG). Wir verwenden keine Tracking-, Analyse- oder Werbe-Cookies.",
        ],
      },
      {
        heading: "7. Deine Rechte",
        blocks: [
          [
            "Auskunft über deine Daten (Art. 15 DSGVO)",
            "Berichtigung (Art. 16 DSGVO)",
            "Löschung (Art. 17 DSGVO)",
            "Einschränkung der Verarbeitung (Art. 18 DSGVO)",
            "Datenübertragbarkeit (Art. 20 DSGVO)",
            "Widerspruch gegen Verarbeitungen auf Grundlage berechtigter Interessen (Art. 21 DSGVO)",
            "Widerruf einer Einwilligung jederzeit mit Wirkung für die Zukunft (Art. 7 Abs. 3 DSGVO)",
          ],
          `Um diese Rechte auszuüben oder dein Konto löschen zu lassen, schreib an ${CLUB_EMAIL}.`,
          `Du kannst dich außerdem bei einer Datenschutz-Aufsichtsbehörde beschweren, zum Beispiel beim ${BAYLDA}.`,
        ],
      },
    ],
  },

  en: {
    title: "Privacy Notice for the Attendance App",
    updated: "Last updated: 26 November 2026",
    intro: `This notice explains how the attendance app of Bulgarische Tanzgruppe Lisichka e.V. handles your personal data. It supplements the club's general [privacy policy](${CLUB_PRIVACY_URL}). This is a translation; the German version is authoritative.`,
    sections: [
      {
        heading: "1. Who is responsible",
        blocks: [
          ADDRESS,
          `Represented by the board: ${BOARD}`,
          `Email: ${CLUB_EMAIL}. You can also send any data protection questions to this address.`,
        ],
      },
      {
        heading: "2. What data we process",
        blocks: [
          [
            "Account: email address and password. Your password is stored only in encrypted (hashed) form; nobody at the club can see it.",
            "Profile: name, age range and profile photo.",
            "Optional questions: how you heard about Lisichka, your dance experience and whether you enjoy being on stage. You can leave these empty.",
            "For people under 18: confirmation that a parent or legal guardian agrees.",
            "Attendance: which rehearsal you checked in to, and when.",
          ],
        ],
      },
      {
        heading: "3. Why we use it and on what legal basis",
        blocks: [
          [
            "Account, profile and attendance: to organise rehearsals and keep track of who takes part (Art. 6(1)(b) GDPR – participation in the club's activities).",
            "Profile photo: so trainers can recognise participants and nobody checks in for someone else (Art. 6(1)(f) GDPR – legitimate interest).",
            "Optional questions: to understand how people find us and to plan rehearsals. We only process them with your consent, which you give by answering (Art. 6(1)(a) GDPR).",
          ],
          "Children and teenagers under 18 may only register with the agreement of a parent or legal guardian.",
        ],
      },
      {
        heading: "4. Who can see your data",
        blocks: [
          [
            "You can see your own data.",
            "Admins appointed by the club board can see your profile (name, age range, photo, optional answers, registration date) and your attendance records. They can't see your email address or password.",
            "We don't sell your data or use it for advertising.",
          ],
          "We use these service providers as processors (Art. 28 GDPR):",
          [
            "Supabase Inc. (USA): database, sign-in and storage of profile photos. The data is stored on servers in Ireland (EU).",
            "Vercel Inc. (USA): hosts the website. When you open the site, technical data such as your IP address is processed.",
          ],
          "We have data processing agreements with both. Where access from the USA is possible, your data is protected by the EU Standard Contractual Clauses or the EU–US Data Privacy Framework.",
        ],
      },
      {
        heading: "5. How long we keep it",
        blocks: [
          [
            "Attendance records are deleted automatically after 2 years.",
            "We keep your account, profile and photo until you ask us to delete them, or until you no longer take part in the club's activities.",
          ],
        ],
      },
      {
        heading: "6. Data stored on your device",
        blocks: [
          "The app stores your sign-in session and your chosen language in your browser's local storage. Both are strictly necessary for the app to work (§ 25(2) no. 2 TDDDG). We don't use tracking, analytics or advertising cookies.",
        ],
      },
      {
        heading: "7. Your rights",
        blocks: [
          [
            "Access to your data (Art. 15 GDPR)",
            "Correction (Art. 16 GDPR)",
            "Deletion (Art. 17 GDPR)",
            "Restriction of processing (Art. 18 GDPR)",
            "Data portability (Art. 20 GDPR)",
            "Objection to processing based on legitimate interests (Art. 21 GDPR)",
            "Withdrawing consent at any time, with effect for the future (Art. 7(3) GDPR)",
          ],
          `To use these rights or to have your account deleted, write to ${CLUB_EMAIL}.`,
          `You can also complain to a data protection authority, for example the ${BAYLDA}.`,
        ],
      },
    ],
  },

  bg: {
    title: "Информация за поверителност на приложението за присъствие",
    updated: "Последна актуализация: 26 ноември 2026 г.",
    intro: `Тази информация обяснява как приложението за присъствие на Bulgarische Tanzgruppe Lisichka e.V. обработва личните ти данни. Тя допълва общата [декларация за поверителност на сдружението](${CLUB_PRIVACY_URL}). Това е превод; меродавна е германската версия.`,
    sections: [
      {
        heading: "1. Кой отговаря за данните",
        blocks: [
          ADDRESS,
          `Представлявано от управителния съвет: ${BOARD}`,
          `Имейл: ${CLUB_EMAIL}. На този адрес можеш да изпращаш и всички въпроси относно защитата на данните.`,
        ],
      },
      {
        heading: "2. Какви данни обработваме",
        blocks: [
          [
            "Профил за вход: имейл адрес и парола. Паролата се съхранява само в криптиран (хеширан) вид; никой в сдружението не може да я види.",
            "Профил: име, възрастова група и профилна снимка.",
            "Доброволни въпроси: как си научил/а за Лисичка, опитът ти в танците и дали се чувстваш добре на сцена. Можеш да ги оставиш празни.",
            "За лица под 18 години: потвърждение, че родител или законен настойник е съгласен.",
            "Присъствие: на коя репетиция си се отбелязал/а и кога.",
          ],
        ],
      },
      {
        heading: "3. Цели и правни основания",
        blocks: [
          [
            "Профил за вход, профил и присъствие: за организиране на репетициите и отчитане на участието (чл. 6, пар. 1, буква „б“ от ОРЗД – участие в дейността на сдружението).",
            "Профилна снимка: за да могат треньорите да разпознават участниците и никой да не се отбелязва вместо друг (чл. 6, пар. 1, буква „е“ от ОРЗД – легитимен интерес).",
            "Доброволни въпроси: за да разберем как хората ни намират и да планираме репетициите. Обработваме ги само с твоето съгласие, което даваш, като отговориш (чл. 6, пар. 1, буква „а“ от ОРЗД).",
          ],
          "Деца и младежи под 18 години могат да се регистрират само със съгласието на родител или законен настойник.",
        ],
      },
      {
        heading: "4. Кой вижда данните ти",
        blocks: [
          [
            "Ти виждаш собствените си данни.",
            "Администратори, определени от управителния съвет, виждат профила ти (име, възрастова група, снимка, доброволни отговори, дата на регистрация) и записите ти за присъствие. Те не виждат имейл адреса и паролата ти.",
            "Не продаваме данните ти и не ги използваме за реклама.",
          ],
          "Използваме следните доставчици като обработващи лични данни (чл. 28 от ОРЗД):",
          [
            "Supabase Inc. (САЩ): база данни, вход и съхранение на профилните снимки. Данните се съхраняват на сървъри в Ирландия (ЕС).",
            "Vercel Inc. (САЩ): хостинг на уебсайта. При отваряне на сайта се обработват технически данни като IP адреса ти.",
          ],
          "И с двамата доставчици имаме сключени договори за обработване на данни. Доколкото е възможен достъп от САЩ, данните са защитени чрез стандартните договорни клаузи на ЕС или Рамката за защита на данните ЕС–САЩ.",
        ],
      },
      {
        heading: "5. Срок на съхранение",
        blocks: [
          [
            "Записите за присъствие се изтриват автоматично след 2 години.",
            "Профилът, данните и снимката ти се пазят, докато не поискаш изтриването им или докато не спреш да участваш в дейността на сдружението.",
          ],
        ],
      },
      {
        heading: "6. Данни, съхранявани на устройството ти",
        blocks: [
          "Приложението запазва сесията ти за вход и избрания език в локалното хранилище на браузъра ти. И двете са строго необходими за работата на приложението (§ 25, ал. 2, т. 2 TDDDG). Не използваме бисквитки за проследяване, анализ или реклама.",
        ],
      },
      {
        heading: "7. Твоите права",
        blocks: [
          [
            "Достъп до данните ти (чл. 15 от ОРЗД)",
            "Коригиране (чл. 16 от ОРЗД)",
            "Изтриване (чл. 17 от ОРЗД)",
            "Ограничаване на обработването (чл. 18 от ОРЗД)",
            "Преносимост на данните (чл. 20 от ОРЗД)",
            "Възражение срещу обработване въз основа на легитимен интерес (чл. 21 от ОРЗД)",
            "Оттегляне на съгласие по всяко време, с действие за бъдещето (чл. 7, пар. 3 от ОРЗД)",
          ],
          `За да упражниш тези права или да поискаш изтриване на профила си, пиши на ${CLUB_EMAIL}.`,
          `Можеш също да подадеш жалба до надзорен орган по защита на данните, например ${BAYLDA}.`,
        ],
      },
    ],
  },
};
