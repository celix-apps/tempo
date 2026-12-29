// scripts/build_site_texts.py üretir; elle düzenlenmez.
const TEXTS = {
 "en": {
  "label": "English",
  "features": "Features",
  "support": "Support",
  "policy": "Privacy Policy",
  "terms": "Terms of Use",
  "soon": "Coming soon to the App Store",
  "download": "Download on the App Store",
  "featuresTitle": "Made for people who train",
  "name": "Tempo: Habit & Workout Tracker",
  "subtitle": "Streaks & goals for athletes",
  "title": "Your discipline, day by day",
  "intro": "Tempo is a habit tracker made for people who train. Your workouts, sleep, water, protein and mobility sit in one list. One tap and the day is done.",
  "devices": "iPhone, iPad and Apple Watch. 24 languages.",
  "medical": "Tempo is not a medical device and doesn't give medical advice.",
  "privacy": "Privacy",
  "widgets": "Widgets",
  "chips": [
   "Free to download",
   "No account",
   "No ads"
  ],
  "featureList": [
   [
    "BUILT FOR A REAL TRAINING WEEK",
    [
     "Rest days don't break your streak.",
     "Too busy today? Skip it, move it to another day, or let a freeze save you.",
     "Injured, ill or on vacation? Break mode pauses your streaks until you're back."
    ]
   ],
   [
    "SEE YOUR DISCIPLINE",
    [
     "A streak for each habit, and one for your discipline",
     "A grid for every habit that fills in day by day",
     "Tempo score, badges and records",
     "A weekly report with a suggestion for next week"
    ]
   ],
   [
    "CALISTHENICS, STEP BY STEP",
    [
     "Six skill paths: pull-ups, push-ups, dips, handstand, L-sit and pistol squat.",
     "Log your sets, use the hold timer and move to the next step when you’re ready."
    ]
   ],
   [
    "QUIT OR CUT DOWN",
    [
     "Sugar, late-night snacks, coffee, social media: stop completely or set a daily limit.",
     "Every clean day adds to your streak.",
     "If you slip, the streak starts again but your history stays."
    ]
   ],
   [
    "SET GOALS",
    [
     "Training days this month, kilometers to run, hours of practice, your weight.",
     "See where you stand against your plan."
    ]
   ],
   [
    "Widgets and Apple Watch",
    [
     "Apple Watch app: today's list and check-ins on your wrist",
     "Interactive Home Screen widgets and Live Activities"
    ]
   ]
  ],
  "widgetsTitle": "Widgets and Apple Watch",
  "widgetsSub": "Interactive Home Screen widgets and Live Activities",
  "lock": "Lock Screen",
  "lockTitle": "On your Lock Screen and your wrist",
  "live": [
   "Live Activity",
   "Start the timer on a duration habit and it appears on the Lock Screen."
  ],
  "watch": [
   "Watch app",
   "Check off today's habits from your wrist."
  ],
  "ring": [
   "Day ring",
   "How much of today is done."
  ],
  "streak": [
   "Discipline streak",
   "Your discipline streak and habits left today."
  ],
  "privacyTitle": "Your data is yours",
  "privacyList": [
   "No account. No tracking. We never see your data.",
   "It stays on your device and, if iCloud is on, habits and check-ins sync through your own iCloud account.",
   "Weight, measurements and photos are never synced with iCloud by Tempo."
  ],
  "proTitle": "TEMPO PRO",
  "pro": [
   "Unlimited habits",
   "Automatic check-ins from Apple Health: workouts, sleep, steps, water, protein and calories",
   "Apple Watch app: today's list and check-ins on your wrist",
   "Interactive Home Screen widgets and Live Activities",
   "Discipline grid, insights and detailed statistics",
   "More than one active goal",
   "Body measurements and progress photos; photos are encrypted and locked with Face ID",
   "Accent colors, app icons and card themes"
  ],
  "freeTitle": "FREE, FOR REAL",
  "free": "3 active habits, streaks, freezes, skips and break mode, weekly report, weight log with trend, one active goal, Lock Screen ring, backup and restore. No ads."
 },
 "tr": {
  "label": "Türkçe",
  "features": "Özellikler",
  "support": "Destek",
  "policy": "Gizlilik Politikası",
  "terms": "Kullanım Koşulları",
  "soon": "Yakında App Store'da",
  "download": "App Store'dan indir",
  "featuresTitle": "Spor yapanlar için",
  "name": "Tempo: Alışkanlık, Spor Takibi",
  "subtitle": "Antrenman, rutin ve seriler",
  "title": "Disiplinin, gün gün",
  "intro": "Tempo, spor yapanlar için bir alışkanlık ve antrenman takibi uygulaması. Antrenman, uyku, su, protein ve mobilite tek listede. Tek dokunuş, gün tamam.",
  "devices": "iPhone, iPad ve Apple Watch. 24 dil.",
  "medical": "Tempo tıbbi cihaz değildir, tıbbi tavsiye vermez.",
  "privacy": "Gizlilik",
  "widgets": "Widget'lar",
  "chips": [
   "Ücretsiz indirilir",
   "Hesap yok",
   "Reklam yok"
  ],
  "featureList": [
   [
    "GERÇEK BİR SPORCU HAFTASINA GÖRE",
    [
     "Dinlenme günü serini bozmaz.",
     "Bugün yoğun musun? Atla, başka güne taşı ya da dondurma hakkın serini korusun.",
     "Sakatlandın, hastalandın ya da tatile mi çıktın? Ara modu sen dönene kadar serilerini duraklatır."
    ]
   ],
   [
    "DİSİPLİNİNİ GÖR",
    [
     "Her alışkanlığın serisi ve tek bir disiplin serisi",
     "Her alışkanlık için gün gün dolan takvim",
     "Tempo skoru, rozetler ve rekorlar",
     "Gelecek hafta için önerisiyle haftalık rapor"
    ]
   ],
   [
    "KALİSTENİK, ADIM ADIM",
    [
     "Altı beceri yolu: barfiks, şınav, dips, amuda kalkma, L-sit ve pistol squat.",
     "Setlerini yaz, tutuşları sayaçla ölç, hazır olunca sonraki basamağa geç."
    ]
   ],
   [
    "BIRAK YA DA AZALT",
    [
     "Şeker, gece atıştırması, kahve, sosyal medya: tamamen bırak ya da kendine günlük bir sınır koy.",
     "Her temiz gün serini uzatır.",
     "Kaçamak olursa seri baştan başlar, geçmişin durur."
    ]
   ],
   [
    "HEDEF KOY",
    [
     "Bu ay antrenman günü, koşulacak kilometre, çalışma saati, kilon.",
     "Planına göre neredesin, gör."
    ]
   ],
   [
    "Widget'lar ve Apple Watch",
    [
     "Apple Watch uygulaması: bugünün listesi ve bileğinden işaretleme",
     "Dokunarak işaretlenen ana ekran widget'ları ve Canlı Etkinlik"
    ]
   ]
  ],
  "widgetsTitle": "Widget'lar ve Apple Watch",
  "widgetsSub": "Dokunarak işaretlenen ana ekran widget'ları ve Canlı Etkinlik",
  "lock": "Kilit ekranı",
  "lockTitle": "Kilit ekranında ve bileğinde",
  "live": [
   "Canlı etkinlik",
   "Süreli bir alışkanlıkta zamanlayıcıyı başlatınca kilit ekranında görünür."
  ],
  "watch": [
   "Saat uygulaması",
   "Bugünün alışkanlıklarını saatten işaretle."
  ],
  "ring": [
   "Gün halkası",
   "Bugünün ne kadarı tamam."
  ],
  "streak": [
   "Disiplin serisi",
   "Disiplin serin ve bugün kalan alışkanlıklar."
  ],
  "privacyTitle": "Verilerin senin",
  "privacyList": [
   "Hesap yok. İzleme yok. Verilerini biz görmeyiz.",
   "Cihazında durur; iCloud açıksa alışkanlıkların ve işaretlemelerin kendi iCloud hesabın üzerinden eşitlenir.",
   "Tempo kilo, ölçü ve fotoğrafları iCloud'a eşitlemez."
  ],
  "proTitle": "TEMPO PRO",
  "pro": [
   "Sınırsız alışkanlık",
   "Apple Sağlık'tan otomatik işaretleme: antrenman, uyku, adım, su, protein ve kalori",
   "Apple Watch uygulaması: bugünün listesi ve bileğinden işaretleme",
   "Dokunarak işaretlenen ana ekran widget'ları ve Canlı Etkinlik",
   "Disiplin takvimi, kişisel ipuçları ve ayrıntılı istatistik",
   "Birden fazla aktif hedef",
   "Vücut ölçüleri ve ilerleme fotoğrafları; fotoğraflar şifreli ve Face ID kilidinde",
   "Vurgu renkleri, uygulama ikonları ve kart temaları"
  ],
  "freeTitle": "ÜCRETSİZ SÜRÜM",
  "free": "3 aktif alışkanlık, seriler, dondurma, atlama ve ara modu, haftalık rapor, kilo kaydı ve trendi, bir aktif hedef, kilit ekranı halkası, yedekleme ve geri yükleme. Reklam yok."
 },
 "es": {
  "label": "Español",
  "features": "Funciones",
  "support": "Ayuda",
  "policy": "Política de privacidad",
  "terms": "Condiciones de uso",
  "soon": "Muy pronto en el App Store",
  "download": "Descargar en el App Store",
  "featuresTitle": "Hecha para quienes entrenan",
  "name": "Tempo: Hábitos y entrenamiento",
  "subtitle": "Rachas y objetivos diarios",
  "title": "Tu disciplina, día a día",
  "intro": "Tempo es un registro de hábitos hecho para quienes entrenan. Tus entrenamientos, sueño, agua, proteína y movilidad están en una sola lista. Un toque y el día está hecho.",
  "devices": "iPhone, iPad y Apple Watch. 24 idiomas.",
  "medical": "Tempo no es un dispositivo médico y no ofrece consejos médicos.",
  "privacy": "Privacidad",
  "widgets": "Widgets",
  "chips": [
   "Descarga gratis",
   "Sin cuenta",
   "Sin anuncios"
  ],
  "featureList": [
   [
    "PENSADO PARA UNA SEMANA DE ENTRENAMIENTO REAL",
    [
     "Los días de descanso no rompen tu racha.",
     "¿Mucho trabajo hoy? Omítelo, muévelo a otro día o deja que una congelación te salve.",
     "¿Lesión, enfermedad o vacaciones? El modo pausa detiene tus rachas hasta que vuelvas."
    ]
   ],
   [
    "MIRA TU DISCIPLINA",
    [
     "Una racha para cada hábito y una racha de disciplina",
     "Una cuadrícula para cada hábito que se llena día a día",
     "Puntuación Tempo, insignias y récords",
     "Un informe semanal con una sugerencia para la próxima semana"
    ]
   ],
   [
    "CALISTENIA, PASO A PASO",
    [
     "Seis rutas de habilidades: dominadas, flexiones, fondos, pino, L-sit y pistol squat.",
     "Anota tus series, mide las posiciones con el temporizador y pasa al siguiente paso cuando quieras."
    ]
   ],
   [
    "DEJA O REDUCE UN HÁBITO",
    [
     "Azúcar, picoteo nocturno, café, redes sociales: déjalo por completo o ponte un límite diario.",
     "Cada día cumplido suma a tu racha.",
     "Si tienes un desliz, la racha vuelve a empezar, pero tu historial se queda."
    ]
   ],
   [
    "FIJA METAS",
    [
     "Días de entrenamiento este mes, kilómetros que correr, horas de práctica, tu peso.",
     "Mira dónde estás respecto a tu plan."
    ]
   ],
   [
    "Widgets y Apple Watch",
    [
     "App para Apple Watch: la lista de hoy y registros desde tu muñeca",
     "Widgets interactivos en la pantalla de inicio y Actividades en directo"
    ]
   ]
  ],
  "widgetsTitle": "Widgets y Apple Watch",
  "widgetsSub": "Widgets interactivos en la pantalla de inicio y Actividades en directo",
  "lock": "Pantalla bloqueada",
  "lockTitle": "En la pantalla bloqueada y en tu muñeca",
  "live": [
   "Actividad en vivo",
   "Inicia el temporizador en un hábito con duración y aparece en la pantalla bloqueada."
  ],
  "watch": [
   "App del reloj",
   "Marca los hábitos de hoy desde la muñeca."
  ],
  "ring": [
   "Anillo del día",
   "Cuánto de hoy está hecho."
  ],
  "streak": [
   "Racha de disciplina",
   "Tu racha de disciplina y los hábitos que te quedan hoy."
  ],
  "privacyTitle": "Tus datos son tuyos",
  "privacyList": [
   "Sin cuenta. Sin rastreo. Nunca vemos tus datos.",
   "Se quedan en tu dispositivo y, si iCloud está activado, los hábitos y registros se sincronizan a través de tu propia cuenta de iCloud.",
   "Tempo nunca sincroniza con iCloud el peso, las medidas ni las fotos."
  ],
  "proTitle": "TEMPO PRO",
  "pro": [
   "Hábitos ilimitados",
   "Registros automáticos desde la app Salud: entrenamientos, sueño, pasos, agua, proteína y calorías",
   "App para Apple Watch: la lista de hoy y registros desde tu muñeca",
   "Widgets interactivos en la pantalla de inicio y Actividades en directo",
   "Cuadrícula de disciplina, observaciones y estadísticas detalladas",
   "Más de una meta activa",
   "Medidas corporales y fotos de progreso; las fotos están cifradas y protegidas con Face ID",
   "Colores de acento, iconos de la app y temas de tarjetas"
  ],
  "freeTitle": "GRATIS DE VERDAD",
  "free": "3 hábitos activos, rachas, congelaciones, omisiones y modo pausa, informe semanal, registro de peso con tendencia, una meta activa, anillo en la pantalla bloqueada, copia de seguridad y restauración. Sin anuncios."
 },
 "de": {
  "label": "Deutsch",
  "features": "Funktionen",
  "support": "Support",
  "policy": "Datenschutz",
  "terms": "Nutzungsbedingungen",
  "soon": "Bald im App Store",
  "download": "Im App Store laden",
  "featuresTitle": "Für alle, die trainieren",
  "name": "Tempo: Gewohnheiten Tracker",
  "subtitle": "Trainingstagebuch & Serien",
  "title": "Deine Disziplin, Tag für Tag",
  "intro": "Tempo ist ein Habit-Tracker für alle, die trainieren. Deine Trainings, Schlaf, Wasser, Protein und Mobilität stehen in einer Liste. Einmal tippen, und der Tag ist erledigt.",
  "devices": "iPhone, iPad und Apple Watch. 24 Sprachen.",
  "medical": "Tempo ist kein Medizinprodukt und gibt keine medizinischen Ratschläge.",
  "privacy": "Datenschutz",
  "widgets": "Widgets",
  "chips": [
   "Kostenlos laden",
   "Kein Account",
   "Keine Werbung"
  ],
  "featureList": [
   [
    "GEMACHT FÜR EINE ECHTE TRAININGSWOCHE",
    [
     "Ruhetage brechen deine Serie nicht.",
     "Heute keine Zeit? Lass es aus, verschieb es auf einen anderen Tag oder lass dich von einem Freeze retten.",
     "Verletzt, krank oder im Urlaub? Der Pausenmodus pausiert deine Serien, bis du zurück bist."
    ]
   ],
   [
    "SIEH DEINE DISZIPLIN",
    [
     "Eine Serie für jede Gewohnheit und eine Disziplin-Serie",
     "Ein Raster für jede Gewohnheit, das sich Tag für Tag füllt",
     "Tempo-Score, Abzeichen und Rekorde",
     "Ein Wochenbericht mit einem Vorschlag für die nächste Woche"
    ]
   ],
   [
    "CALISTHENICS, SCHRITT FÜR SCHRITT",
    [
     "Sechs Progressionen: Klimmzüge, Liegestütze, Dips, Handstand, L-Sit und Pistol Squat.",
     "Trag deine Sätze ein, stopp Halteübungen mit dem Timer und geh zur nächsten Stufe, wenn du bereit bist."
    ]
   ],
   [
    "ABLEGEN ODER REDUZIEREN",
    [
     "Zucker, Snacks am späten Abend, Kaffee, Social Media: Hör ganz auf oder setz dir ein Tageslimit.",
     "Jeder eingehaltene Tag verlängert deine Serie.",
     "Nach einem Ausrutscher beginnt die Serie neu, dein Verlauf bleibt."
    ]
   ],
   [
    "SETZ DIR ZIELE",
    [
     "Trainingstage in diesem Monat, Kilometer, die du laufen willst, Trainingsstunden, dein Gewicht.",
     "Sieh, wo du im Vergleich zu deinem Plan stehst."
    ]
   ],
   [
    "Widgets und Apple Watch",
    [
     "Apple Watch-App: die heutige Liste und Check-ins am Handgelenk",
     "Interaktive Widgets für den Home-Bildschirm und Live-Aktivitäten"
    ]
   ]
  ],
  "widgetsTitle": "Widgets und Apple Watch",
  "widgetsSub": "Interaktive Widgets für den Home-Bildschirm und Live-Aktivitäten",
  "lock": "Sperrbildschirm",
  "lockTitle": "Auf dem Sperrbildschirm und am Handgelenk",
  "live": [
   "Live-Aktivität",
   "Starte den Timer bei einer Gewohnheit mit Dauer, dann erscheint er auf dem Sperrbildschirm."
  ],
  "watch": [
   "Watch-App",
   "Hake die heutigen Gewohnheiten am Handgelenk ab."
  ],
  "ring": [
   "Tagesring",
   "Wie viel vom heutigen Tag erledigt ist."
  ],
  "streak": [
   "Disziplin-Serie",
   "Deine Disziplin-Serie und die heute offenen Gewohnheiten."
  ],
  "privacyTitle": "Deine Daten gehören dir",
  "privacyList": [
   "Kein Account. Kein Tracking. Wir sehen deine Daten nie.",
   "Sie bleiben auf deinem Gerät, und wenn iCloud aktiviert ist, werden Gewohnheiten und Check-ins über deinen eigenen iCloud-Account synchronisiert.",
   "Gewicht, Maße und Fotos synchronisiert Tempo nie mit iCloud."
  ],
  "proTitle": "TEMPO PRO",
  "pro": [
   "Unbegrenzt viele Gewohnheiten",
   "Automatische Check-ins aus Health: Trainings, Schlaf, Schritte, Wasser, Protein und Kalorien",
   "Apple Watch-App: die heutige Liste und Check-ins am Handgelenk",
   "Interaktive Widgets für den Home-Bildschirm und Live-Aktivitäten",
   "Disziplin-Raster, Erkenntnisse und detaillierte Statistiken",
   "Mehr als ein aktives Ziel",
   "Körpermaße und Fortschrittsfotos; Fotos sind verschlüsselt und mit Face ID geschützt",
   "Akzentfarben, App-Symbole und Kartendesigns"
  ],
  "freeTitle": "WIRKLICH GRATIS",
  "free": "3 aktive Gewohnheiten, Serien, Freezes, Auslassen und Pausenmodus, Wochenbericht, Gewichtsprotokoll mit Trend, ein aktives Ziel, Ring auf dem Sperrbildschirm, Backup und Wiederherstellung. Keine Werbung."
 },
 "fr": {
  "label": "Français",
  "features": "Fonctionnalités",
  "support": "Assistance",
  "policy": "Politique de confidentialité",
  "terms": "Conditions d’utilisation",
  "soon": "Bientôt sur l’App Store",
  "download": "Télécharger sur l’App Store",
  "featuresTitle": "Pour celles et ceux qui s’entraînent",
  "name": "Tempo: Habitudes quotidiennes",
  "subtitle": "Carnet d’entraînement, séries",
  "title": "Ta discipline, jour après jour",
  "intro": "Tempo est un suivi d’habitudes conçu pour celles et ceux qui s’entraînent. Tes séances, ton sommeil, ton eau, tes protéines et ta mobilité tiennent dans une seule liste. Un geste, et la journée est validée.",
  "devices": "iPhone, iPad et Apple Watch. 24 langues.",
  "medical": "Tempo n’est pas un dispositif médical et ne fournit pas de conseils médicaux.",
  "privacy": "Confidentialité",
  "widgets": "Widgets",
  "chips": [
   "Téléchargement gratuit",
   "Pas de compte",
   "Sans pub"
  ],
  "featureList": [
   [
    "PENSÉ POUR UNE VRAIE SEMAINE D’ENTRAÎNEMENT",
    [
     "Les jours de repos ne cassent pas ta série.",
     "Journée chargée ? Saute, déplace à un autre jour ou laisse un gel te sauver.",
     "Blessure, maladie ou vacances ? Le mode pause met tes séries en pause jusqu’à ton retour."
    ]
   ],
   [
    "VOIS TA DISCIPLINE",
    [
     "Une série pour chaque habitude, et une pour ta discipline",
     "Une grille pour chaque habitude, qui se remplit jour après jour",
     "Score Tempo, badges et records",
     "Un rapport hebdo avec une suggestion pour la semaine suivante"
    ]
   ],
   [
    "CALLISTHÉNIE, ÉTAPE PAR ÉTAPE",
    [
     "Six parcours : tractions, pompes, dips, équilibre sur les mains, L-sit et pistol squat.",
     "Note tes séries, chronomètre tes maintiens et passe à l’étape suivante quand tu te sens à l’aise."
    ]
   ],
   [
    "ARRÊTER OU RÉDUIRE",
    [
     "Sucre, grignotage du soir, café, réseaux sociaux : arrête complètement ou fixe-toi une limite par jour.",
     "Chaque jour tenu prolonge ta série.",
     "En cas d’écart, la série repart de zéro, mais ton historique reste."
    ]
   ],
   [
    "FIXE-TOI DES OBJECTIFS",
    [
     "Jours d’entraînement ce mois-ci, kilomètres à courir, des heures de pratique, ton poids.",
     "Vois où tu en es par rapport à ton plan."
    ]
   ],
   [
    "Widgets et Apple Watch",
    [
     "App Apple Watch : la liste du jour et les validations à ton poignet",
     "Widgets interactifs sur l’écran d’accueil et Activités en direct"
    ]
   ]
  ],
  "widgetsTitle": "Widgets et Apple Watch",
  "widgetsSub": "Widgets interactifs sur l’écran d’accueil et Activités en direct",
  "lock": "Écran verrouillé",
  "lockTitle": "Sur l’écran verrouillé et à ton poignet",
  "live": [
   "Activité en direct",
   "Lance le minuteur sur une habitude avec durée : il s’affiche sur l’écran verrouillé."
  ],
  "watch": [
   "App Watch",
   "Coche les habitudes du jour depuis ton poignet."
  ],
  "ring": [
   "Anneau du jour",
   "La part de la journée déjà faite."
  ],
  "streak": [
   "Série de discipline",
   "Ta série de discipline et les habitudes restantes du jour."
  ],
  "privacyTitle": "Tes données t’appartiennent",
  "privacyList": [
   "Pas de compte. Pas de pistage. Nous ne voyons jamais tes données.",
   "Elles restent sur ton appareil et, si iCloud est activé, tes habitudes et validations se synchronisent via ton propre compte iCloud.",
   "Tempo ne synchronise jamais le poids, les mensurations ni les photos avec iCloud."
  ],
  "proTitle": "TEMPO PRO",
  "pro": [
   "Habitudes illimitées",
   "Validations automatiques depuis l’app Santé : séances, sommeil, pas, eau, protéines et calories",
   "App Apple Watch : la liste du jour et les validations à ton poignet",
   "Widgets interactifs sur l’écran d’accueil et Activités en direct",
   "Grille de discipline, tendances et statistiques détaillées",
   "Plus d’un objectif actif",
   "Mensurations et photos de progression ; les photos sont chiffrées et verrouillées par Face ID",
   "Couleurs d’accent, icônes de l’app et thèmes de cartes"
  ],
  "freeTitle": "VRAIMENT GRATUIT",
  "free": "3 habitudes actives, séries, gels, sauts et mode pause, rapport hebdo, suivi du poids avec tendance, un objectif actif, anneau sur l’écran verrouillé, sauvegarde et restauration. Sans pub."
 },
 "pt-BR": {
  "label": "Português (Brasil)",
  "features": "Recursos",
  "support": "Suporte",
  "policy": "Política de Privacidade",
  "terms": "Termos de Uso",
  "soon": "Em breve na App Store",
  "download": "Baixar na App Store",
  "featuresTitle": "Feito para quem treina",
  "name": "Tempo: Hábitos e treino diário",
  "subtitle": "Sequências e metas do atleta",
  "title": "Sua disciplina, dia após dia",
  "intro": "O Tempo é um rastreador de hábitos feito para quem treina. Seus treinos, sono, água, proteína e mobilidade ficam em uma única lista. Um toque e o dia está feito.",
  "devices": "iPhone, iPad e Apple Watch. 24 idiomas.",
  "medical": "O Tempo não é um dispositivo médico e não oferece aconselhamento médico.",
  "privacy": "Privacidade",
  "widgets": "Widgets",
  "chips": [
   "Grátis para baixar",
   "Sem conta",
   "Sem anúncios"
  ],
  "featureList": [
   [
    "FEITO PARA UMA SEMANA DE TREINO DE VERDADE",
    [
     "Dias de descanso não quebram sua sequência.",
     "Dia corrido hoje? Pule, mova para outro dia ou deixe um congelamento salvar você.",
     "Lesão, doença ou férias? O modo pausa suspende suas sequências até você voltar."
    ]
   ],
   [
    "VEJA SUA DISCIPLINA",
    [
     "Uma sequência para cada hábito e uma sequência de disciplina",
     "Uma grade para cada hábito que se preenche dia após dia",
     "Pontuação Tempo, medalhas e recordes",
     "Um relatório semanal com uma sugestão para a próxima semana"
    ]
   ],
   [
    "CALISTENIA, PASSO A PASSO",
    [
     "Seis trilhas: barra fixa, flexões, paralelas, parada de mão, L-sit e agachamento pistol.",
     "Anote suas séries, meça as posições com o timer e avance para a próxima etapa quando quiser."
    ]
   ],
   [
    "LARGUE OU REDUZA",
    [
     "Açúcar, beliscos à noite, café, redes sociais: largue de vez ou defina um limite diário.",
     "Cada dia cumprido aumenta sua sequência.",
     "Se houver um deslize, a sequência recomeça, mas seu histórico fica."
    ]
   ],
   [
    "DEFINA METAS",
    [
     "Dias de treino neste mês, quilômetros a correr, horas de prática, seu peso.",
     "Veja onde você está em relação ao seu plano."
    ]
   ],
   [
    "Widgets e Apple Watch",
    [
     "App para Apple Watch: a lista de hoje e registros pelo pulso",
     "Widgets interativos na Tela de Início e Atividades ao Vivo"
    ]
   ]
  ],
  "widgetsTitle": "Widgets e Apple Watch",
  "widgetsSub": "Widgets interativos na Tela de Início e Atividades ao Vivo",
  "lock": "Tela Bloqueada",
  "lockTitle": "Na Tela Bloqueada e no seu pulso",
  "live": [
   "Atividade ao Vivo",
   "Inicie o timer em um hábito com duração e ele aparece na tela bloqueada."
  ],
  "watch": [
   "App do relógio",
   "Marque os hábitos de hoje pelo pulso."
  ],
  "ring": [
   "Anel do dia",
   "Quanto do dia de hoje já está feito."
  ],
  "streak": [
   "Sequência de disciplina",
   "Sua sequência de disciplina e os hábitos que faltam hoje."
  ],
  "privacyTitle": "Seus dados são seus",
  "privacyList": [
   "Sem conta. Sem rastreamento. Nunca vemos seus dados.",
   "Eles ficam no seu dispositivo e, se o iCloud estiver ativado, hábitos e registros são sincronizados pela sua própria conta do iCloud.",
   "O Tempo nunca sincroniza peso, medidas e fotos com o iCloud."
  ],
  "proTitle": "TEMPO PRO",
  "pro": [
   "Hábitos ilimitados",
   "Registros automáticos do app Saúde: treinos, sono, passos, água, proteína e calorias",
   "App para Apple Watch: a lista de hoje e registros pelo pulso",
   "Widgets interativos na Tela de Início e Atividades ao Vivo",
   "Grade de disciplina, insights e estatísticas detalhadas",
   "Mais de uma meta ativa",
   "Medidas corporais e fotos de progresso; as fotos são criptografadas e protegidas com Face ID",
   "Cores de destaque, ícones do app e temas de cartões"
  ],
  "freeTitle": "GRÁTIS DE VERDADE",
  "free": "3 hábitos ativos, sequências, congelamentos, pulos e modo pausa, relatório semanal, registro de peso com tendência, uma meta ativa, anel na Tela Bloqueada, backup e restauração. Sem anúncios."
 },
 "ja": {
  "label": "日本語",
  "features": "機能",
  "support": "サポート",
  "policy": "プライバシーポリシー",
  "terms": "利用規約",
  "soon": "App Storeで近日公開",
  "download": "App Storeからダウンロード",
  "featuresTitle": "トレーニングする人のために",
  "name": "Tempo: 習慣トラッカー・筋トレ記録",
  "subtitle": "アスリートの習慣化。連続日数と目標達成",
  "title": "あなたの規律を、1日ずつ",
  "intro": "Tempoは、トレーニングする人のための習慣トラッカーです。ワークアウト、睡眠、水分、タンパク質、モビリティをひとつのリストにまとめます。ワンタップで、その日は完了。",
  "devices": "iPhone、iPad、Apple Watchに対応。24言語。",
  "medical": "Tempoは医療機器ではなく、医学的なアドバイスを提供するものではありません。",
  "privacy": "プライバシー",
  "widgets": "ウィジェット",
  "chips": [
   "無料でダウンロード",
   "アカウント不要",
   "広告はありません"
  ],
  "featureList": [
   [
    "リアルなトレーニングの1週間に合わせて",
    [
     "休息日で連続記録は途切れません。",
     "今日は忙しい？ スキップする、別の日に移す、またはフリーズで連続記録を守れます。",
     "ケガや体調不良、休暇のときは、休止モードが復帰するまで連続記録を一時停止します。"
    ]
   ],
   [
    "規律を見える化",
    [
     "習慣ごとの連続記録と、規律の連続記録",
     "1日ずつ埋まっていく、習慣ごとのグリッド",
     "Tempoスコア、バッジ、自己ベスト",
     "来週へのアドバイス付きの週間レポート"
    ]
   ],
   [
    "自重トレーニングを段階的に",
    [
     "懸垂、腕立て伏せ、ディップス、倒立、Lシット、ピストルスクワットの6コース。",
     "セットを記録し、ホールドはタイマーで計測。",
     "準備ができたら次のステップへ。"
    ]
   ],
   [
    "やめる・減らす",
    [
     "砂糖、夜遅い間食、コーヒー、SNS。",
     "きっぱりやめるか、1日の上限を決めるかを選べます。",
     "守れた日ごとに連続記録が伸びます。",
     "つまずくと連続記録は新しく始まりますが、これまでの履歴は残ります。"
    ]
   ],
   [
    "目標を設定",
    [
     "今月のトレーニング日数、走る距離（km）、練習時間、体重。",
     "プランに対して今どこにいるかがわかります。"
    ]
   ],
   [
    "ウィジェットとApple Watch",
    [
     "Apple Watchアプリ：今日のリストを手首で確認して記録",
     "タップで記録できるホーム画面ウィジェットとライブアクティビティ"
    ]
   ]
  ],
  "widgetsTitle": "ウィジェットとApple Watch",
  "widgetsSub": "タップで記録できるホーム画面ウィジェットとライブアクティビティ",
  "lock": "ロック画面",
  "lockTitle": "ロック画面でも、手首でも",
  "live": [
   "ライブアクティビティ",
   "時間で記録する習慣でタイマーを開始すると、ロック画面に表示されます。"
  ],
  "watch": [
   "Apple Watch App",
   "今日の習慣を手首からチェックできます。"
  ],
  "ring": [
   "今日のリング",
   "今日の達成度。"
  ],
  "streak": [
   "規律の連続記録",
   "規律の連続記録と、今日残っている習慣。"
  ],
  "privacyTitle": "あなたのデータはあなたのもの",
  "privacyList": [
   "アカウント不要。トラッキングなし。私たちがあなたのデータを見ることはありません。",
   "データはデバイスに保存され、iCloudがオンの場合は、習慣と記録があなた自身のiCloudアカウントで同期されます。",
   "体重、サイズ、写真をTempoがiCloudと同期することはありません。"
  ],
  "proTitle": "Tempo Pro",
  "pro": [
   "習慣の数は無制限",
   "ヘルスケアから自動記録：ワークアウト、睡眠、歩数、水分、タンパク質、カロリー",
   "Apple Watchアプリ：今日のリストを手首で確認して記録",
   "タップで記録できるホーム画面ウィジェットとライブアクティビティ",
   "規律グリッド、インサイト、詳しい統計",
   "複数の目標を同時に設定",
   "体のサイズ記録と進捗写真。写真は暗号化され、Face IDでロックされます",
   "アクセントカラー、アプリアイコン、カードテーマ"
  ],
  "freeTitle": "無料でもしっかり使える",
  "free": "アクティブな習慣3つ、連続記録、フリーズ、スキップ、休止モード、週間レポート、推移つきの体重記録、アクティブな目標1つ、ロック画面のリング、バックアップと復元。広告はありません。"
 },
 "ko": {
  "label": "한국어",
  "features": "기능",
  "support": "지원",
  "policy": "개인정보 처리방침",
  "terms": "이용 약관",
  "soon": "App Store 출시 예정",
  "download": "App Store에서 다운로드",
  "featuresTitle": "운동하는 사람을 위해",
  "name": "Tempo: 습관 트래커·운동 기록",
  "subtitle": "운동선수를 위한 루틴, 연속 달성과 목표",
  "title": "하루하루 쌓는 규율",
  "intro": "Tempo는 운동하는 사람을 위한 습관 트래커예요. 운동, 수면, 물, 단백질, 모빌리티를 하나의 목록에 담았어요. 한 번 탭하면 오늘 하루 완료.",
  "devices": "iPhone, iPad, Apple Watch 지원. 24개 언어.",
  "medical": "Tempo는 의료 기기가 아니며 의학적 조언을 제공하지 않아요.",
  "privacy": "개인정보 보호",
  "widgets": "위젯",
  "chips": [
   "무료 다운로드",
   "계정 없음",
   "광고 없음"
  ],
  "featureList": [
   [
    "실제 훈련 일주일에 맞춰",
    [
     "휴식일에도 연속 기록은 끊기지 않아요.",
     "오늘 바쁜가요? 건너뛰기를 하거나, 다른 날로 옮기거나, 동결로 연속 기록을 지킬 수 있어요.",
     "다치거나 아프거나 휴가 중이라면? 일시 정지 모드가 복귀할 때까지 연속 기록을 일시 정지해요."
    ]
   ],
   [
    "규율을 한눈에",
    [
     "습관별 연속 기록과 하나의 규율 연속 기록",
     "하루하루 채워지는 습관별 그리드",
     "Tempo 점수, 배지, 개인 기록",
     "다음 주를 위한 제안이 담긴 주간 리포트"
    ]
   ],
   [
    "단계별 맨몸 운동",
    [
     "턱걸이, 푸시업, 딥스, 물구나무서기, 엘싯, 피스톨 스쿼트까지 여섯 가지 코스.",
     "세트를 기록하고, 버티기는 타이머로 재고, 준비되면 다음 단계로 넘어가세요."
    ]
   ],
   [
    "끊거나 줄이기",
    [
     "설탕, 야식, 커피, SNS.",
     "완전히 끊거나 하루 한도를 정하세요.",
     "지킨 날마다 연속 기록이 늘어나요.",
     "실수하면 연속 기록은 다시 시작되지만 지난 기록은 그대로 남아요."
    ]
   ],
   [
    "목표 설정",
    [
     "이번 달 훈련 일수, 달릴 거리(km), 연습 시간, 체중.",
     "계획 대비 지금 어디쯤인지 확인하세요."
    ]
   ],
   [
    "위젯과 Apple Watch",
    [
     "Apple Watch 앱: 오늘의 목록과 손목에서 체크인",
     "탭해서 체크인하는 홈 화면 위젯과 실시간 현황"
    ]
   ]
  ],
  "widgetsTitle": "위젯과 Apple Watch",
  "widgetsSub": "탭해서 체크인하는 홈 화면 위젯과 실시간 현황",
  "lock": "잠금 화면",
  "lockTitle": "잠금 화면과 손목 위에서",
  "live": [
   "실시간 현황",
   "시간 기록 습관에서 타이머를 시작하면 잠금 화면에 표시됩니다."
  ],
  "watch": [
   "Apple Watch 앱",
   "오늘의 습관을 손목에서 체크하세요."
  ],
  "ring": [
   "하루 링",
   "오늘을 얼마나 완료했는지."
  ],
  "streak": [
   "규율 연속 기록",
   "규율 연속 기록과 오늘 남은 습관."
  ],
  "privacyTitle": "내 데이터는 내 것",
  "privacyList": [
   "계정 없음. 추적 없음. 저희는 사용자의 데이터를 보지 않아요.",
   "데이터는 기기에 저장되며, iCloud가 켜져 있으면 습관과 체크인이 사용자 본인의 iCloud 계정을 통해 동기화돼요.",
   "Tempo는 체중, 신체 치수, 사진을 iCloud와 동기화하지 않아요."
  ],
  "proTitle": "Tempo Pro",
  "pro": [
   "무제한 습관",
   "건강 앱으로 자동 체크인: 운동, 수면, 걸음 수, 물, 단백질, 칼로리",
   "Apple Watch 앱: 오늘의 목록과 손목에서 체크인",
   "탭해서 체크인하는 홈 화면 위젯과 실시간 현황",
   "규율 그리드, 인사이트, 상세 통계",
   "여러 개의 활성 목표",
   "신체 치수와 진행 사진. 사진은 암호화되고 Face ID로 잠겨요",
   "강조 색상, 앱 아이콘, 카드 테마"
  ],
  "freeTitle": "무료로도 충분히",
  "free": "활성 습관 3개, 연속 기록, 동결, 건너뛰기, 일시 정지 모드, 주간 리포트, 추이를 보여 주는 체중 기록, 활성 목표 1개, 잠금 화면 링, 백업 및 복원. 광고 없음."
 },
 "zh-Hans": {
  "label": "简体中文",
  "features": "功能",
  "support": "支持",
  "policy": "隐私政策",
  "terms": "使用条款",
  "soon": "即将登陆 App Store",
  "download": "在 App Store 下载",
  "featuresTitle": "为坚持训练的人打造",
  "name": "Tempo: 习惯打卡·健身记录",
  "subtitle": "运动员的自律计划、训练与连胜目标",
  "title": "你的自律，一天一天",
  "intro": "Tempo是一款为坚持训练的人打造的习惯追踪工具。体能训练、睡眠、饮水、蛋白质和灵活性训练都在一个列表里。轻点一下，今天就完成了。",
  "devices": "支持iPhone、iPad和Apple Watch。24种语言。",
  "medical": "Tempo不是医疗器械，不提供医疗建议。",
  "privacy": "隐私",
  "widgets": "小组件",
  "chips": [
   "免费下载",
   "无需账户",
   "无广告"
  ],
  "featureList": [
   [
    "贴合真实的训练周",
    [
     "休息日不会中断你的连续记录。",
     "今天太忙？可以跳过、移到另一天，或者用冻结保住连续记录。",
     "受伤、生病或在度假？暂停模式会让你的连续记录暂停，直到你回归。"
    ]
   ],
   [
    "看见你的自律",
    [
     "每个习惯各有连续记录，另有一个自律连续记录",
     "每个习惯都有一张逐日填满的网格",
     "Tempo得分、徽章和个人纪录",
     "附带下周建议的周报"
    ]
   ],
   [
    "自重训练，循序渐进",
    [
     "六条路线：引体向上、俯卧撑、双杠臂屈伸、倒立、L型支撑和手枪深蹲。",
     "记录每组成绩，用计时器测量静力动作，准备好了就进入下一阶段。"
    ]
   ],
   [
    "戒掉或减少",
    [
     "糖、深夜零食、咖啡、社交媒体：彻底戒掉，或设定每日上限。",
     "每守住一天，连续记录就会增加。",
     "破例后连续记录会重新开始，但历史记录仍会保留。"
    ]
   ],
   [
    "设定目标",
    [
     "本月训练天数、要跑的公里数、练习时长、你的体重。",
     "对照计划，看看你进展到哪里了。"
    ]
   ],
   [
    "小组件和 Apple Watch",
    [
     "Apple Watch App：在手腕上查看今日列表并打卡",
     "可交互的主屏幕小组件和实时活动"
    ]
   ]
  ],
  "widgetsTitle": "小组件和 Apple Watch",
  "widgetsSub": "可交互的主屏幕小组件和实时活动",
  "lock": "锁定屏幕",
  "lockTitle": "锁定屏幕和手腕上都能看",
  "live": [
   "实时活动",
   "在按时长记录的习惯中开始计时，它会显示在锁定屏幕上。"
  ],
  "watch": [
   "Apple Watch App",
   "在手腕上勾选今天的习惯。"
  ],
  "ring": [
   "今日圆环",
   "今天完成了多少。"
  ],
  "streak": [
   "自律连续记录",
   "你的自律连续记录和今天剩余的习惯。"
  ],
  "privacyTitle": "你的数据属于你",
  "privacyList": [
   "无需账户。不追踪。我们永远看不到你的数据。",
   "数据保存在你的设备上；如果开启了iCloud，习惯和打卡记录会通过你自己的iCloud账户同步。",
   "Tempo绝不会将体重、身体围度和照片同步到iCloud。"
  ],
  "proTitle": "Tempo Pro",
  "pro": [
   "无限习惯",
   "通过“健康”自动打卡：体能训练、睡眠、步数、饮水、蛋白质和热量",
   "Apple Watch App：在手腕上查看今日列表并打卡",
   "可交互的主屏幕小组件和实时活动",
   "自律网格、洞察和详细统计",
   "可同时设置多个进行中的目标",
   "身体围度和进度照片；照片经过加密，并用Face ID锁定",
   "强调色、App图标和卡片主题"
  ],
  "freeTitle": "免费版也够用",
  "free": "3个进行中的习惯、连续记录、冻结、跳过和暂停模式、周报、带趋势的体重记录、1个进行中的目标、锁定屏幕圆环、备份与恢复。无广告。"
 },
 "zh-Hant": {
  "label": "繁體中文",
  "features": "功能",
  "support": "支援",
  "policy": "隱私權政策",
  "terms": "使用條款",
  "soon": "即將在 App Store 推出",
  "download": "在 App Store 下載",
  "featuresTitle": "為持續訓練的人打造",
  "name": "Tempo: 習慣養成・健身紀錄",
  "subtitle": "運動員的自律計畫、重訓與連續天數",
  "title": "你的自律，一天一天累積",
  "intro": "Tempo是專為規律訓練的人打造的習慣追蹤工具。體能訓練、睡眠、水、蛋白質和活動度訓練，全都在同一個清單裡。輕點一下，今天就完成了。",
  "devices": "支援iPhone、iPad和Apple Watch。24種語言。",
  "medical": "Tempo不是醫療器材，也不提供醫療建議。",
  "privacy": "隱私權",
  "widgets": "小工具",
  "chips": [
   "免費下載",
   "不需要帳號",
   "沒有廣告"
  ],
  "featureList": [
   [
    "貼近真實的訓練週",
    [
     "休息日不會中斷你的連續紀錄。",
     "今天太忙？可以略過、移到其他天，或用凍結保住連續紀錄。",
     "受傷、生病或在度假？暫停模式會讓你的連續紀錄暫停，直到你回歸。"
    ]
   ],
   [
    "看見你的自律",
    [
     "每個習慣各自的連續紀錄，以及一個自律連續紀錄",
     "每個習慣都有一張逐日填滿的格子圖",
     "Tempo分數、徽章和個人紀錄",
     "附下週建議的每週報告"
    ]
   ],
   [
    "徒手訓練，循序漸進",
    [
     "六條路線：引體向上、伏地挺身、雙槓撐體、倒立、L-sit 和 Pistol Squat。",
     "記錄每組成績，用計時器測量靜力動作，準備好了就進入下一階段。"
    ]
   ],
   [
    "戒掉或減少",
    [
     "糖、深夜零食、咖啡、社群媒體：徹底戒掉，或設定每日上限。",
     "每守住一天，連續紀錄就會增加。",
     "破例後連續紀錄會重新開始，但歷史紀錄仍會保留。"
    ]
   ],
   [
    "設定目標",
    [
     "這個月的訓練天數、要跑的公里數、練習時數、你的體重。",
     "對照計畫，看看自己進度如何。"
    ]
   ],
   [
    "小工具和 Apple Watch",
    [
     "Apple Watch App：在手腕上查看今天的清單並打卡",
     "可互動的主畫面小工具和即時動態"
    ]
   ]
  ],
  "widgetsTitle": "小工具和 Apple Watch",
  "widgetsSub": "可互動的主畫面小工具和即時動態",
  "lock": "鎖定畫面",
  "lockTitle": "鎖定畫面和手腕上都能看",
  "live": [
   "即時動態",
   "在以時長記錄的習慣中開始計時，就會顯示在鎖定畫面上。"
  ],
  "watch": [
   "Apple Watch App",
   "在手腕上勾選今天的習慣。"
  ],
  "ring": [
   "每日圓環",
   "今天完成了多少。"
  ],
  "streak": [
   "自律連續紀錄",
   "你的自律連續紀錄和今天剩下的習慣。"
  ],
  "privacyTitle": "你的資料屬於你",
  "privacyList": [
   "不需要帳號。不追蹤。我們絕不會看到你的資料。",
   "資料會留在你的裝置上；若開啟iCloud，習慣和打卡紀錄會透過你自己的iCloud帳號同步。",
   "Tempo絕不會將體重、身體圍度和照片同步到iCloud。"
  ],
  "proTitle": "Tempo Pro",
  "pro": [
   "無限習慣",
   "透過「健康」自動打卡：體能訓練、睡眠、步數、水、蛋白質和熱量",
   "Apple Watch App：在手腕上查看今天的清單並打卡",
   "可互動的主畫面小工具和即時動態",
   "自律格子圖、洞察和詳細統計",
   "可同時設定多個進行中的目標",
   "身體圍度和進度照片；照片經過加密，並以Face ID鎖定",
   "強調色、App圖像和卡片主題"
  ],
  "freeTitle": "免費版也很夠用",
  "free": "3個進行中的習慣、連續紀錄、凍結、略過和暫停模式、每週報告、含趨勢的體重紀錄、1個進行中的目標、鎖定畫面圓環、備份與回復。沒有廣告。"
 },
 "nl": {
  "label": "Nederlands",
  "features": "Functies",
  "support": "Ondersteuning",
  "policy": "Privacybeleid",
  "terms": "Gebruiksvoorwaarden",
  "soon": "Binnenkort in de App Store",
  "download": "Download in de App Store",
  "featuresTitle": "Voor wie traint",
  "name": "Tempo: Gewoontes & training",
  "subtitle": "Habit tracker voor sporters",
  "title": "Je discipline, dag na dag",
  "intro": "Tempo is een gewoontetracker voor mensen die trainen. Je trainingen, slaap, water, eiwit en mobiliteit staan in één lijst. Eén tik en de dag zit erop.",
  "devices": "iPhone, iPad en Apple Watch. 24 talen.",
  "medical": "Tempo is geen medisch hulpmiddel en geeft geen medisch advies.",
  "privacy": "Privacy",
  "widgets": "Widgets",
  "chips": [
   "Gratis te downloaden",
   "Geen account",
   "Geen advertenties"
  ],
  "featureList": [
   [
    "GEMAAKT VOOR EEN ECHTE TRAININGSWEEK",
    [
     "Rustdagen breken je reeks niet.",
     "Te druk vandaag? Sla het over, verplaats het naar een andere dag of laat een bevriezing je redden.",
     "Geblesseerd, ziek of op vakantie? De pauzemodus pauzeert je reeksen tot je terug bent."
    ]
   ],
   [
    "BEKIJK JE DISCIPLINE",
    [
     "Een reeks voor elke gewoonte, en één voor je discipline",
     "Een raster voor elke gewoonte dat zich dag na dag vult",
     "Tempo-score, badges en records",
     "Een weekrapport met een suggestie voor volgende week"
    ]
   ],
   [
    "CALISTHENICS, STAP VOOR STAP",
    [
     "Zes progressies: pull-ups, push-ups, dips, handstand, L-sit en pistol squat.",
     "Noteer je sets, meet je holds met de timer en ga naar de volgende stap als je er klaar voor bent."
    ]
   ],
   [
    "STOPPEN OF MINDEREN",
    [
     "Suiker, late snacks, koffie, social media: stop helemaal of stel een daglimiet in.",
     "Elke volgehouden dag verlengt je reeks.",
     "Na een uitglijder begint de reeks opnieuw, maar je geschiedenis blijft."
    ]
   ],
   [
    "STEL DOELEN",
    [
     "Trainingsdagen deze maand, te lopen kilometers, oefenuren, je gewicht.",
     "Zie waar je staat ten opzichte van je plan."
    ]
   ],
   [
    "Widgets en Apple Watch",
    [
     "Apple Watch-app: de lijst van vandaag en afvinken vanaf je pols",
     "Interactieve widgets op het beginscherm en Live-activiteiten"
    ]
   ]
  ],
  "widgetsTitle": "Widgets en Apple Watch",
  "widgetsSub": "Interactieve widgets op het beginscherm en Live-activiteiten",
  "lock": "Toegangsscherm",
  "lockTitle": "Op je toegangsscherm en om je pols",
  "live": [
   "Live-activiteit",
   "Start de timer bij een gewoonte met duur en hij verschijnt op het toegangsscherm."
  ],
  "watch": [
   "Watch-app",
   "Vink de gewoonten van vandaag af vanaf je pols."
  ],
  "ring": [
   "Dagring",
   "Hoeveel van vandaag gedaan is."
  ],
  "streak": [
   "Disciplinereeks",
   "Je disciplinereeks en de gewoonten die vandaag nog openstaan."
  ],
  "privacyTitle": "Jouw gegevens zijn van jou",
  "privacyList": [
   "Geen account. Geen tracking. Wij zien je gegevens nooit.",
   "Ze blijven op je apparaat en als iCloud aan staat, worden gewoonten en check-ins gesynchroniseerd via je eigen iCloud-account.",
   "Tempo synchroniseert gewicht, maten en foto's nooit met iCloud."
  ],
  "proTitle": "TEMPO PRO",
  "pro": [
   "Onbeperkt gewoonten",
   "Automatisch afvinken vanuit Gezondheid: trainingen, slaap, stappen, water, eiwit en calorieën",
   "Apple Watch-app: de lijst van vandaag en afvinken vanaf je pols",
   "Interactieve widgets op het beginscherm en Live-activiteiten",
   "Disciplineraster, inzichten en gedetailleerde statistieken",
   "Meer dan één actief doel",
   "Lichaamsmaten en voortgangsfoto's; foto's zijn versleuteld en vergrendeld met Face ID",
   "Accentkleuren, appsymbolen en kaartthema's"
  ],
  "freeTitle": "ECHT GRATIS",
  "free": "3 actieve gewoonten, reeksen, bevriezingen, overslaan en pauzemodus, weekrapport, gewichtslogboek met trend, één actief doel, ring op het toegangsscherm, reservekopie en herstel. Geen advertenties."
 },
 "pl": {
  "label": "Polski",
  "features": "Funkcje",
  "support": "Pomoc",
  "policy": "Polityka prywatności",
  "terms": "Warunki korzystania",
  "soon": "Wkrótce w App Store",
  "download": "Pobierz z App Store",
  "featuresTitle": "Dla tych, którzy trenują",
  "name": "Tempo: Nawyki i trening",
  "subtitle": "Dziennik treningowy i serie",
  "title": "Twoja dyscyplina, dzień po dniu",
  "intro": "Tempo to tracker nawyków dla osób, które trenują. Treningi, sen, woda, białko i mobilność na jednej liście. Jedno dotknięcie i dzień zaliczony.",
  "devices": "iPhone, iPad i Apple Watch. 24 języki.",
  "medical": "Tempo nie jest wyrobem medycznym i nie udziela porad medycznych.",
  "privacy": "Prywatność",
  "widgets": "Widżety",
  "chips": [
   "Pobierz za darmo",
   "Bez konta",
   "Bez reklam"
  ],
  "featureList": [
   [
    "STWORZONY NA PRAWDZIWY TYDZIEŃ TRENINGOWY",
    [
     "Dzień odpoczynku nie przerywa serii.",
     "Dziś brak czasu? Pomiń, przenieś na inny dzień albo pozwól, by zamrożenie Cię uratowało.",
     "Kontuzja, choroba lub urlop? Tryb przerwy wstrzymuje Twoje serie, dopóki nie wrócisz."
    ]
   ],
   [
    "ZOBACZ SWOJĄ DYSCYPLINĘ",
    [
     "Seria dla każdego nawyku i jedna seria dyscypliny",
     "Siatka dla każdego nawyku, która wypełnia się dzień po dniu",
     "Wynik Tempo, odznaki i rekordy",
     "Raport tygodniowy z sugestią na kolejny tydzień"
    ]
   ],
   [
    "KALISTENIKA KROK PO KROKU",
    [
     "Sześć ścieżek: podciąganie, pompki, dipy, stanie na rękach, L-sit i pistol squat.",
     "Zapisuj serie, mierz utrzymania stoperem i przejdź do kolejnego etapu, gdy przyjdzie na to czas."
    ]
   ],
   [
    "RZUĆ ALBO OGRANICZ",
    [
     "Cukier, nocne podjadanie, kawa, media społecznościowe: rzuć całkiem albo ustaw dzienny limit.",
     "Każdy dotrzymany dzień wydłuża serię.",
     "Po potknięciu seria zaczyna się od nowa, ale historia zostaje."
    ]
   ],
   [
    "USTAW CELE",
    [
     "Dni treningowe w tym miesiącu, kilometry do przebiegnięcia, godziny ćwiczeń, Twoja waga.",
     "Zobacz, gdzie jesteś względem planu."
    ]
   ],
   [
    "Widżety i Apple Watch",
    [
     "Aplikacja na Apple Watch: dzisiejsza lista i zaznaczanie z nadgarstka",
     "Interaktywne widżety na ekranie początkowym i Aktywności na żywo"
    ]
   ]
  ],
  "widgetsTitle": "Widżety i Apple Watch",
  "widgetsSub": "Interaktywne widżety na ekranie początkowym i Aktywności na żywo",
  "lock": "Ekran blokady",
  "lockTitle": "Na ekranie blokady i na nadgarstku",
  "live": [
   "Aktywność na żywo",
   "Uruchom minutnik przy nawyku z czasem trwania, a pojawi się na ekranie blokady."
  ],
  "watch": [
   "Aplikacja na zegarek",
   "Odhaczaj dzisiejsze nawyki z nadgarstka."
  ],
  "ring": [
   "Pierścień dnia",
   "Jaka część dnia jest już zrobiona."
  ],
  "streak": [
   "Seria dyscypliny",
   "Seria dyscypliny i nawyki pozostałe na dziś."
  ],
  "privacyTitle": "Twoje dane należą do ciebie",
  "privacyList": [
   "Bez konta. Bez śledzenia. Nigdy nie widzimy Twoich danych.",
   "Zostają na Twoim urządzeniu, a jeśli iCloud jest włączony, nawyki i zaznaczenia synchronizują się przez Twoje własne konto iCloud.",
   "Tempo nigdy nie synchronizuje wagi, pomiarów ani zdjęć z iCloud."
  ],
  "proTitle": "TEMPO PRO",
  "pro": [
   "Nieograniczone nawyki",
   "Automatyczne zaznaczanie z aplikacji Zdrowie: treningi, sen, kroki, woda, białko i kalorie",
   "Aplikacja na Apple Watch: dzisiejsza lista i zaznaczanie z nadgarstka",
   "Interaktywne widżety na ekranie początkowym i Aktywności na żywo",
   "Siatka dyscypliny, spostrzeżenia i szczegółowe statystyki",
   "Więcej niż jeden aktywny cel",
   "Pomiary ciała i zdjęcia postępów; zdjęcia są szyfrowane i blokowane przez Face ID",
   "Kolory akcentu, ikony aplikacji i motywy kart"
  ],
  "freeTitle": "NAPRAWDĘ ZA DARMO",
  "free": "3 aktywne nawyki, serie, zamrożenia, pominięcia i tryb przerwy, raport tygodniowy, dziennik wagi z trendem, jeden aktywny cel, pierścień na ekranie blokady, kopia zapasowa i przywracanie. Bez reklam."
 },
 "it": {
  "label": "Italiano",
  "features": "Funzioni",
  "support": "Assistenza",
  "policy": "Informativa sulla privacy",
  "terms": "Condizioni d’uso",
  "soon": "Presto sull’App Store",
  "download": "Scarica dall’App Store",
  "featuresTitle": "Per chi si allena",
  "name": "Tempo: Abitudini e allenamento",
  "subtitle": "Serie e obiettivi per atleti",
  "title": "La tua disciplina, giorno dopo giorno",
  "intro": "Tempo è un tracker di abitudini pensato per chi si allena. Allenamenti, sonno, acqua, proteine e mobilità in un’unica lista. Un tocco e la giornata è fatta.",
  "devices": "iPhone, iPad e Apple Watch. 24 lingue.",
  "medical": "Tempo non è un dispositivo medico e non fornisce consigli medici.",
  "privacy": "Privacy",
  "widgets": "Widget",
  "chips": [
   "Download gratuito",
   "Nessun account",
   "Nessuna pubblicità"
  ],
  "featureList": [
   [
    "PENSATO PER UNA VERA SETTIMANA DI ALLENAMENTO",
    [
     "I giorni di riposo non interrompono la tua serie.",
     "Troppi impegni oggi? Salta, sposta a un altro giorno o lascia che un congelamento ti salvi.",
     "Infortunio, malattia o vacanza? La modalità pausa sospende le tue serie finché non torni."
    ]
   ],
   [
    "GUARDA LA TUA DISCIPLINA",
    [
     "Una serie per ogni abitudine e una serie di disciplina",
     "Una griglia per ogni abitudine che si riempie giorno dopo giorno",
     "Punteggio Tempo, badge e record",
     "Un report settimanale con un suggerimento per la settimana successiva"
    ]
   ],
   [
    "CALISTHENICS, PASSO DOPO PASSO",
    [
     "Sei percorsi: trazioni, piegamenti, dip, verticale, L-sit e pistol squat.",
     "Annota le serie, misura le tenute con il timer e passa al livello successivo quando te la senti."
    ]
   ],
   [
    "SMETTI O RIDUCI",
    [
     "Zucchero, spuntini notturni, caffè, social: smetti del tutto o fissa un limite al giorno.",
     "Ogni giorno rispettato allunga la tua serie.",
     "Se c’è uno sgarro, la serie riparte ma la tua cronologia resta."
    ]
   ],
   [
    "FISSA GLI OBIETTIVI",
    [
     "Giorni di allenamento questo mese, chilometri da correre, ore di pratica, il tuo peso.",
     "Guarda a che punto sei rispetto al tuo piano."
    ]
   ],
   [
    "Widget e Apple Watch",
    [
     "App per Apple Watch: la lista di oggi e le spunte dal polso",
     "Widget interattivi nella schermata Home e Attività Live"
    ]
   ]
  ],
  "widgetsTitle": "Widget e Apple Watch",
  "widgetsSub": "Widget interattivi nella schermata Home e Attività Live",
  "lock": "Schermata di blocco",
  "lockTitle": "Sulla schermata di blocco e al polso",
  "live": [
   "Attività in tempo reale",
   "Avvia il timer su un’abitudine a durata e compare nella schermata di blocco."
  ],
  "watch": [
   "App per Watch",
   "Spunta le abitudini di oggi dal polso."
  ],
  "ring": [
   "Anello del giorno",
   "Quanto della giornata è già fatto."
  ],
  "streak": [
   "Serie di disciplina",
   "La tua serie di disciplina e le abitudini rimaste oggi."
  ],
  "privacyTitle": "I tuoi dati sono tuoi",
  "privacyList": [
   "Nessun account. Nessun tracciamento. Non vediamo mai i tuoi dati.",
   "Restano sul tuo dispositivo e, se iCloud è attivo, abitudini e spunte si sincronizzano tramite il tuo account iCloud personale.",
   "Tempo non sincronizza mai peso, misure e foto con iCloud."
  ],
  "proTitle": "TEMPO PRO",
  "pro": [
   "Abitudini illimitate",
   "Spunte automatiche dall’app Salute: allenamenti, sonno, passi, acqua, proteine e calorie",
   "App per Apple Watch: la lista di oggi e le spunte dal polso",
   "Widget interattivi nella schermata Home e Attività Live",
   "Griglia della disciplina, tendenze e statistiche dettagliate",
   "Più di un obiettivo attivo",
   "Misure corporee e foto dei progressi; le foto sono crittografate e protette con Face ID",
   "Colori di accento, icone dell’app e temi delle schede"
  ],
  "freeTitle": "DAVVERO GRATIS",
  "free": "3 abitudini attive, serie, congelamenti, salti e modalità pausa, report settimanale, registro del peso con andamento, un obiettivo attivo, anello nella schermata di blocco, backup e ripristino. Nessuna pubblicità."
 },
 "ru": {
  "label": "Русский",
  "features": "Возможности",
  "support": "Поддержка",
  "policy": "Политика конфиденциальности",
  "terms": "Условия использования",
  "soon": "Скоро в App Store",
  "download": "Загрузить в App Store",
  "featuresTitle": "Для тех, кто тренируется",
  "name": "Tempo: Трекер привычек",
  "subtitle": "Дневник тренировок и серии",
  "title": "Дисциплина день за днём",
  "intro": "Tempo — трекер привычек для тех, кто тренируется. Тренировки, сон, вода, белок и мобильность в одном списке. Одно касание — и день выполнен.",
  "devices": "iPhone, iPad и Apple Watch. 24 языка.",
  "medical": "Tempo не является медицинским изделием и не даёт медицинских советов.",
  "privacy": "Конфиденциальность",
  "widgets": "Виджеты",
  "chips": [
   "Скачать бесплатно",
   "Без аккаунта",
   "Без рекламы"
  ],
  "featureList": [
   [
    "ДЛЯ НАСТОЯЩЕЙ ТРЕНИРОВОЧНОЙ НЕДЕЛИ",
    [
     "День отдыха не прерывает серию.",
     "Сегодня некогда? Пропусти, перенеси на другой день или позволь заморозке тебя выручить.",
     "Травма, болезнь или отпуск? Режим перерыва приостанавливает твои серии, пока ты не вернёшься."
    ]
   ],
   [
    "СЛЕДИ ЗА СВОЕЙ ДИСЦИПЛИНОЙ",
    [
     "Серия для каждой привычки и одна серия дисциплины",
     "Сетка для каждой привычки, которая заполняется день за днём",
     "Баллы Tempo, награды и рекорды",
     "Недельный отчёт с советом на следующую неделю"
    ]
   ],
   [
    "КАЛИСТЕНИКА ШАГ ЗА ШАГОМ",
    [
     "Шесть прогрессий: подтягивания, отжимания, отжимания на брусьях, стойка на руках, уголок и пистолетик.",
     "Записывай подходы, засекай удержания таймером и переходи к следующей ступени, когда почувствуешь, что пора."
    ]
   ],
   [
    "БРОСИТЬ ИЛИ СОКРАТИТЬ",
    [
     "Сахар, ночные перекусы, кофе, соцсети: откажись полностью или задай дневной лимит.",
     "Каждый выдержанный день продлевает серию.",
     "После срыва серия начинается заново, но история остаётся."
    ]
   ],
   [
    "СТАВЬ ЦЕЛИ",
    [
     "Тренировочные дни в этом месяце, километры для пробежки, часы тренировок, твой вес.",
     "Смотри, где ты сейчас относительно плана."
    ]
   ],
   [
    "Виджеты и Apple Watch",
    [
     "Приложение для Apple Watch: список на сегодня и отметки с запястья",
     "Интерактивные виджеты на экране «Домой» и Live-активности"
    ]
   ]
  ],
  "widgetsTitle": "Виджеты и Apple Watch",
  "widgetsSub": "Интерактивные виджеты на экране «Домой» и Live-активности",
  "lock": "Экран блокировки",
  "lockTitle": "На экране блокировки и на запястье",
  "live": [
   "Живая активность",
   "Запусти таймер у привычки с длительностью — он появится на экране блокировки."
  ],
  "watch": [
   "Приложение для часов",
   "Отмечай сегодняшние привычки с запястья."
  ],
  "ring": [
   "Кольцо дня",
   "Сколько сделано за сегодня."
  ],
  "streak": [
   "Серия дисциплины",
   "Серия дисциплины и привычки, оставшиеся на сегодня."
  ],
  "privacyTitle": "Твои данные принадлежат тебе",
  "privacyList": [
   "Без аккаунта. Без слежки. Мы никогда не видим твои данные.",
   "Они остаются на твоём устройстве, а если iCloud включён, привычки и отметки синхронизируются через твою собственную учётную запись iCloud.",
   "Вес, замеры и фото Tempo никогда не синхронизирует с iCloud."
  ],
  "proTitle": "TEMPO PRO",
  "pro": [
   "Неограниченное число привычек",
   "Автоотметки из приложения «Здоровье»: тренировки, сон, шаги, вода, белок и калории",
   "Приложение для Apple Watch: список на сегодня и отметки с запястья",
   "Интерактивные виджеты на экране «Домой» и Live-активности",
   "Сетка дисциплины, инсайты и подробная статистика",
   "Больше одной активной цели",
   "Замеры тела и фото прогресса; фото зашифрованы и защищены Face ID",
   "Цвета акцента, значки приложения и темы карточек"
  ],
  "freeTitle": "ДЕЙСТВИТЕЛЬНО БЕСПЛАТНО",
  "free": "3 активные привычки, серии, заморозки, пропуски и режим перерыва, недельный отчёт, дневник веса с трендом, одна активная цель, кольцо на экране блокировки, резервное копирование и восстановление. Без рекламы."
 },
 "sv": {
  "label": "Svenska",
  "features": "Funktioner",
  "support": "Support",
  "policy": "Integritetspolicy",
  "terms": "Användarvillkor",
  "soon": "Kommer snart till App Store",
  "download": "Hämta i App Store",
  "featuresTitle": "För dig som tränar",
  "name": "Tempo: Vanor & träningsdagbok",
  "subtitle": "Sviter och mål för idrottare",
  "title": "Din disciplin, dag för dag",
  "intro": "Tempo är en vanetracker för dig som tränar. Dina träningspass, sömn, vatten, protein och rörlighet finns i en lista. Ett tryck och dagen är klar.",
  "devices": "iPhone, iPad och Apple Watch. 24 språk.",
  "medical": "Tempo är inte en medicinteknisk produkt och ger inga medicinska råd.",
  "privacy": "Integritet",
  "widgets": "Widgetar",
  "chips": [
   "Gratis att ladda ner",
   "Inget konto",
   "Inga annonser"
  ],
  "featureList": [
   [
    "BYGGD FÖR EN RIKTIG TRÄNINGSVECKA",
    [
     "Vilodagar bryter inte din svit.",
     "För mycket idag? Hoppa över, flytta till en annan dag eller låt en frysning rädda dig.",
     "Skadad, sjuk eller på semester? Pausläge pausar dina sviter tills du är tillbaka."
    ]
   ],
   [
    "SE DIN DISCIPLIN",
    [
     "En svit för varje vana och en för din disciplin",
     "Ett rutnät för varje vana som fylls i dag för dag",
     "Tempo-poäng, märken och rekord",
     "En veckorapport med ett förslag för nästa vecka"
    ]
   ],
   [
    "CALISTHENICS, STEG FÖR STEG",
    [
     "Sex progressioner: pull-ups, armhävningar, dips, handstående, L-sit och pistol squat.",
     "Logga dina set, ta tid på statiska övningar och gå vidare till nästa steg när du är redo."
    ]
   ],
   [
    "SLUTA ELLER MINSKA",
    [
     "Socker, sena kvällssnacks, kaffe, sociala medier: sluta helt eller sätt en daglig gräns.",
     "Varje hållen dag förlänger din svit.",
     "Vid ett snedsteg börjar sviten om, men din historik finns kvar."
    ]
   ],
   [
    "SÄTT MÅL",
    [
     "Träningsdagar den här månaden, kilometer att springa, träningstimmar, din vikt.",
     "Se var du står jämfört med din plan."
    ]
   ],
   [
    "Widgetar och Apple Watch",
    [
     "Apple Watch-app: dagens lista och avbockningar från handleden",
     "Interaktiva widgetar på hemskärmen och Live-aktiviteter"
    ]
   ]
  ],
  "widgetsTitle": "Widgetar och Apple Watch",
  "widgetsSub": "Interaktiva widgetar på hemskärmen och Live-aktiviteter",
  "lock": "Låsskärm",
  "lockTitle": "På låsskärmen och på handleden",
  "live": [
   "Live-aktivitet",
   "Starta timern på en vana med tid så visas den på låsskärmen."
  ],
  "watch": [
   "Watch-app",
   "Bocka av dagens vanor från handleden."
  ],
  "ring": [
   "Dagring",
   "Hur mycket av dagen som är klart."
  ],
  "streak": [
   "Disciplinsvit",
   "Din disciplinsvit och vanorna kvar i dag."
  ],
  "privacyTitle": "Dina data är dina",
  "privacyList": [
   "Inget konto. Ingen spårning. Vi ser aldrig din data.",
   "Den stannar på din enhet och, om iCloud är på, synkas vanor och avbockningar via ditt eget iCloud-konto.",
   "Tempo synkar aldrig vikt, mått eller foton med iCloud."
  ],
  "proTitle": "TEMPO PRO",
  "pro": [
   "Obegränsat antal vanor",
   "Automatiska avbockningar från Hälsa: träningspass, sömn, steg, vatten, protein och kalorier",
   "Apple Watch-app: dagens lista och avbockningar från handleden",
   "Interaktiva widgetar på hemskärmen och Live-aktiviteter",
   "Disciplinrutnät, insikter och detaljerad statistik",
   "Mer än ett aktivt mål",
   "Kroppsmått och framstegsfoton; foton krypteras och låses med Face ID",
   "Accentfärger, appsymboler och kortteman"
  ],
  "freeTitle": "GRATIS PÅ RIKTIGT",
  "free": "3 aktiva vanor, sviter, frysningar, överhoppningar och pausläge, veckorapport, viktlogg med trend, ett aktivt mål, ring på låsskärmen, säkerhetskopiering och återställning. Inga annonser."
 },
 "da": {
  "label": "Dansk",
  "features": "Funktioner",
  "support": "Support",
  "policy": "Privatlivspolitik",
  "terms": "Vilkår for brug",
  "soon": "Kommer snart i App Store",
  "download": "Hent i App Store",
  "featuresTitle": "Til dig, der træner",
  "name": "Tempo: Vaner & træningsdagbog",
  "subtitle": "Stimer og mål for atleter",
  "title": "Din disciplin, dag for dag",
  "intro": "Tempo er en vanetracker til dem, der træner. Dine træninger, søvn, vand, protein og mobilitet samlet på én liste. Ét tryk, og dagen er klaret.",
  "devices": "iPhone, iPad og Apple Watch. 24 sprog.",
  "medical": "Tempo er ikke medicinsk udstyr og giver ikke medicinsk rådgivning.",
  "privacy": "Privatliv",
  "widgets": "Widgets",
  "chips": [
   "Gratis at hente",
   "Ingen konto",
   "Ingen reklamer"
  ],
  "featureList": [
   [
    "BYGGET TIL EN RIGTIG TRÆNINGSUGE",
    [
     "Hviledage bryder ikke din stime.",
     "Travlt i dag? Spring over, flyt den til en anden dag, eller lad en frysning redde dig.",
     "Skadet, syg eller på ferie? Pausetilstand sætter dine stimer på pause, til du er tilbage."
    ]
   ],
   [
    "SE DIN DISCIPLIN",
    [
     "En stime for hver vane og én for din disciplin",
     "Et gitter for hver vane, der fyldes ud dag for dag",
     "Tempo-score, badges og rekorder",
     "En ugerapport med et forslag til næste uge"
    ]
   ],
   [
    "CALISTHENICS, TRIN FOR TRIN",
    [
     "Seks progressioner: pull-ups, armbøjninger, dips, håndstand, L-sit og pistol squat.",
     "Notér dine sæt, tag tid på statiske øvelser, og gå til næste trin, når du er klar."
    ]
   ],
   [
    "DROP DET, ELLER SKÆR NED",
    [
     "Sukker, sene snacks, kaffe, sociale medier: stop helt, eller sæt en daglig grænse.",
     "Hver holdt dag forlænger din stime.",
     "Ved et fejltrin starter stimen forfra, men din historik bliver."
    ]
   ],
   [
    "SÆT MÅL",
    [
     "Træningsdage i denne måned, kilometer, du vil løbe, træningstimer, din vægt.",
     "Se, hvor du står i forhold til din plan."
    ]
   ],
   [
    "Widgets og Apple Watch",
    [
     "Apple Watch-app: dagens liste og registreringer på dit håndled",
     "Interaktive widgets til hjemmeskærmen og Live-aktiviteter"
    ]
   ]
  ],
  "widgetsTitle": "Widgets og Apple Watch",
  "widgetsSub": "Interaktive widgets til hjemmeskærmen og Live-aktiviteter",
  "lock": "Låseskærm",
  "lockTitle": "På låseskærmen og på håndleddet",
  "live": [
   "Live-aktivitet",
   "Start timeren på en vane med varighed, så vises den på låseskærmen."
  ],
  "watch": [
   "Watch-app",
   "Afkryds dagens vaner fra håndleddet."
  ],
  "ring": [
   "Dagsring",
   "Hvor meget af dagen der er udført."
  ],
  "streak": [
   "Disciplinstime",
   "Din disciplinstime og dagens resterende vaner."
  ],
  "privacyTitle": "Dine data er dine",
  "privacyList": [
   "Ingen konto. Ingen sporing. Vi ser aldrig dine data.",
   "De bliver på din enhed, og hvis iCloud er slået til, synkroniseres vaner og registreringer via din egen iCloud-konto.",
   "Tempo synkroniserer aldrig vægt, kropsmål og fotos med iCloud."
  ],
  "proTitle": "TEMPO PRO",
  "pro": [
   "Ubegrænsede vaner",
   "Automatiske registreringer fra Sundhed: træninger, søvn, skridt, vand, protein og kalorier",
   "Apple Watch-app: dagens liste og registreringer på dit håndled",
   "Interaktive widgets til hjemmeskærmen og Live-aktiviteter",
   "Disciplingitter, indsigter og detaljeret statistik",
   "Mere end ét aktivt mål",
   "Kropsmål og fremskridtsfotos; fotos er krypterede og låst med Face ID",
   "Accentfarver, appikoner og korttemaer"
  ],
  "freeTitle": "GRATIS, HELT ÆRLIGT",
  "free": "3 aktive vaner, stimer, frysninger, overspringninger og pausetilstand, ugerapport, vægtlog med udvikling, ét aktivt mål, ring på låseskærmen, sikkerhedskopiering og gendannelse. Ingen reklamer."
 },
 "nb": {
  "label": "Norsk bokmål",
  "features": "Funksjoner",
  "support": "Støtte",
  "policy": "Personvern",
  "terms": "Bruksvilkår",
  "soon": "Kommer snart til App Store",
  "download": "Last ned fra App Store",
  "featuresTitle": "For deg som trener",
  "name": "Tempo: Vaner & treningsdagbok",
  "subtitle": "Rekker og mål for utøvere",
  "title": "Disiplinen din, dag for dag",
  "intro": "Tempo er en vanetracker for deg som trener. Treningsøkter, søvn, vann, protein og mobilitet samlet i én liste. Ett trykk, og dagen er i boks.",
  "devices": "iPhone, iPad og Apple Watch. 24 språk.",
  "medical": "Tempo er ikke medisinsk utstyr og gir ikke medisinske råd.",
  "privacy": "Personvern",
  "widgets": "Widgeter",
  "chips": [
   "Gratis å laste ned",
   "Ingen konto",
   "Ingen reklame"
  ],
  "featureList": [
   [
    "LAGET FOR EN EKTE TRENINGSUKE",
    [
     "Hviledager bryter ikke rekken din.",
     "Travelt i dag? Hopp over, flytt den til en annen dag, eller la et frys redde deg.",
     "Skadet, syk eller på ferie? Pausemodus setter rekkene dine på pause til du er tilbake."
    ]
   ],
   [
    "SE DISIPLINEN DIN",
    [
     "En rekke for hver vane, og én for disiplinen din",
     "Et rutenett for hver vane som fylles ut dag for dag",
     "Tempo-score, merker og rekorder",
     "En ukesrapport med et forslag til neste uke"
    ]
   ],
   [
    "CALISTHENICS, STEG FOR STEG",
    [
     "Seks progresjoner: pull-ups, armhevinger, dips, håndstående, L-sit og pistol squat.",
     "Logg settene dine, ta tiden på statiske øvelser og gå til neste trinn når du er klar."
    ]
   ],
   [
    "SLUTT ELLER TRAPP NED",
    [
     "Sukker, sen kveldssnacks, kaffe, sosiale medier: slutt helt eller sett en daglig grense.",
     "Hver holdte dag forlenger rekken din.",
     "Ved et feilsteg starter rekken på nytt, men historikken din blir."
    ]
   ],
   [
    "SETT MÅL",
    [
     "Treningsdager denne måneden, kilometer du skal løpe, treningstimer, vekten din.",
     "Se hvor du står i forhold til planen."
    ]
   ],
   [
    "Widgeter og Apple Watch",
    [
     "Apple Watch-app: dagens liste og avkrysninger på håndleddet",
     "Interaktive widgeter på Hjem-skjermen og Direkteaktiviteter"
    ]
   ]
  ],
  "widgetsTitle": "Widgeter og Apple Watch",
  "widgetsSub": "Interaktive widgeter på Hjem-skjermen og Direkteaktiviteter",
  "lock": "Låseskjerm",
  "lockTitle": "På låseskjermen og på håndleddet",
  "live": [
   "Live-aktivitet",
   "Start tidtakeren på en vane med varighet, så vises den på låseskjermen."
  ],
  "watch": [
   "Watch-app",
   "Kryss av dagens vaner fra håndleddet."
  ],
  "ring": [
   "Dagsring",
   "Hvor mye av dagen som er gjort."
  ],
  "streak": [
   "Disiplinrekke",
   "Disiplinrekken din og vaner som gjenstår i dag."
  ],
  "privacyTitle": "Dataene dine er dine",
  "privacyList": [
   "Ingen konto. Ingen sporing. Vi ser aldri dataene dine.",
   "De blir på enheten din, og hvis iCloud er på, synkroniseres vaner og avkrysninger via din egen iCloud-konto.",
   "Tempo synkroniserer aldri vekt, kroppsmål og bilder med iCloud."
  ],
  "proTitle": "TEMPO PRO",
  "pro": [
   "Ubegrenset med vaner",
   "Automatiske avkrysninger fra Helse: treningsøkter, søvn, skritt, vann, protein og kalorier",
   "Apple Watch-app: dagens liste og avkrysninger på håndleddet",
   "Interaktive widgeter på Hjem-skjermen og Direkteaktiviteter",
   "Disiplinrutenett, innsikt og detaljert statistikk",
   "Mer enn ett aktivt mål",
   "Kroppsmål og fremgangsbilder; bildene er kryptert og låst med Face ID",
   "Uthevingsfarger, appsymboler og karttemaer"
  ],
  "freeTitle": "GRATIS, PÅ ORDENTLIG",
  "free": "3 aktive vaner, rekker, frys, overhoppede dager og pausemodus, ukesrapport, vektlogg med trend, ett aktivt mål, ring på låseskjermen, sikkerhetskopi og gjenoppretting. Ingen reklame."
 },
 "fi": {
  "label": "Suomi",
  "features": "Ominaisuudet",
  "support": "Tuki",
  "policy": "Tietosuojakäytäntö",
  "terms": "Käyttöehdot",
  "soon": "Tulossa pian App Storeen",
  "download": "Lataa App Storesta",
  "featuresTitle": "Treenaaville",
  "name": "Tempo: Tapaseuranta ja treeni",
  "subtitle": "Treenipäiväkirja ja putket",
  "title": "Kurinalaisuutesi, päivä kerrallaan",
  "intro": "Tempo on tapaseuranta treenaaville. Treenit, uni, vesi, proteiini ja liikkuvuus samassa listassa. Yksi napautus, ja päivä on valmis.",
  "devices": "iPhone, iPad ja Apple Watch. 24 kieltä.",
  "medical": "Tempo ei ole lääkinnällinen laite eikä anna lääketieteellisiä neuvoja.",
  "privacy": "Tietosuoja",
  "widgets": "Widgetit",
  "chips": [
   "Ilmainen ladata",
   "Ei tiliä",
   "Ei mainoksia"
  ],
  "featureList": [
   [
    "TEHTY OIKEAA TREENIVIIKKOA VARTEN",
    [
     "Lepopäivät eivät katkaise putkeasi.",
     "Kiireinen päivä? Ohita se, siirrä se toiselle päivälle tai anna jäädytyksen pelastaa sinut.",
     "Loukkaantunut, sairas tai lomalla? Taukotila keskeyttää putkesi, kunnes palaat."
    ]
   ],
   [
    "NÄE KURINALAISUUTESI",
    [
     "Putki jokaiselle tavalle ja yksi kuriputki",
     "Jokaiselle tavalle ruudukko, joka täyttyy päivä päivältä",
     "Tempo-pisteet, merkit ja ennätykset",
     "Viikkoraportti ja ehdotus ensi viikolle"
    ]
   ],
   [
    "KEHONPAINOTREENI ASKEL ASKELEELTA",
    [
     "Kuusi taitopolkua: leuanveto, punnerrus, dippi, käsilläseisonta, L-istunta ja pistoolikyykky.",
     "Kirjaa sarjasi, mittaa pidot ajastimella ja siirry seuraavaan vaiheeseen, kun olet valmis."
    ]
   ],
   [
    "LOPETA TAI VÄHENNÄ",
    [
     "Sokeri, myöhäisillan napostelu, kahvi, some: lopeta kokonaan tai aseta päiväraja.",
     "Jokainen pidetty päivä pidentää putkeasi.",
     "Lipsahduksen jälkeen putki alkaa alusta, mutta historiasi säilyy."
    ]
   ],
   [
    "ASETA TAVOITTEITA",
    [
     "Treenipäivät tässä kuussa, juostavat kilometrit, harjoitustunnit, painosi.",
     "Näe, missä olet suunnitelmaasi nähden."
    ]
   ],
   [
    "Widgetit ja Apple Watch",
    [
     "Apple Watch -sovellus: päivän lista ja merkinnät ranteestasi",
     "Interaktiiviset widgetit Koti-valikkoon ja Live-toiminnot"
    ]
   ]
  ],
  "widgetsTitle": "Widgetit ja Apple Watch",
  "widgetsSub": "Interaktiiviset widgetit Koti-valikkoon ja Live-toiminnot",
  "lock": "Lukitusnäyttö",
  "lockTitle": "Lukitusnäytöllä ja ranteessasi",
  "live": [
   "Live-toiminto",
   "Käynnistä ajastin kestoon perustuvassa tavassa, niin se näkyy lukitulla näytöllä."
  ],
  "watch": [
   "Watch-appi",
   "Merkitse päivän tavat ranteesta."
  ],
  "ring": [
   "Päivän rengas",
   "Kuinka paljon tästä päivästä on tehty."
  ],
  "streak": [
   "Kuriputki",
   "Kuriputkesi ja tämän päivän jäljellä olevat tavat."
  ],
  "privacyTitle": "Tietosi ovat sinun",
  "privacyList": [
   "Ei tiliä. Ei seurantaa. Emme koskaan näe tietojasi.",
   "Ne pysyvät laitteellasi, ja jos iCloud on päällä, tavat ja merkinnät synkronoidaan oman iCloud-tilisi kautta.",
   "Tempo ei koskaan synkronoi painoa, mittoja tai kuvia iCloudiin."
  ],
  "proTitle": "TEMPO PRO",
  "pro": [
   "Rajattomasti tapoja",
   "Automaattiset merkinnät Terveydestä: treenit, uni, askeleet, vesi, proteiini ja kalorit",
   "Apple Watch -sovellus: päivän lista ja merkinnät ranteestasi",
   "Interaktiiviset widgetit Koti-valikkoon ja Live-toiminnot",
   "Kuriruudukko, havainnot ja tarkat tilastot",
   "Useampi kuin yksi aktiivinen tavoite",
   "Kehon mitat ja edistymiskuvat; kuvat on salattu ja lukittu Face ID:llä",
   "Korostusvärit, sovelluksen kuvakkeet ja korttiteemat"
  ],
  "freeTitle": "ILMAINEN, OIKEASTI",
  "free": "3 aktiivista tapaa, putket, jäädytykset, ohitukset ja taukotila, viikkoraportti, painoloki ja painon kehitys, yksi aktiivinen tavoite, lukitusnäytön rengas, varmuuskopiointi ja palautus. Ei mainoksia."
 },
 "uk": {
  "label": "Українська",
  "features": "Можливості",
  "support": "Підтримка",
  "policy": "Політика конфіденційності",
  "terms": "Умови використання",
  "soon": "Незабаром в App Store",
  "download": "Завантажити в App Store",
  "featuresTitle": "Для тих, хто тренується",
  "name": "Tempo: Трекер звичок",
  "subtitle": "Щоденник тренувань і серії",
  "title": "Твоя дисципліна день за днем",
  "intro": "Tempo — трекер звичок для тих, хто тренується. Тренування, сон, вода, білок і мобільність в одному списку. Один дотик — і день виконано.",
  "devices": "iPhone, iPad і Apple Watch. 24 мови.",
  "medical": "Tempo не є медичним виробом і не надає медичних порад.",
  "privacy": "Конфіденційність",
  "widgets": "Віджети",
  "chips": [
   "Завантажити безкоштовно",
   "Без акаунта",
   "Без реклами"
  ],
  "featureList": [
   [
    "ДЛЯ СПРАВЖНЬОГО ТРЕНУВАЛЬНОГО ТИЖНЯ",
    [
     "День відпочинку не перериває серію.",
     "Сьогодні ніколи? Пропусти, перенеси на інший день або дозволь заморожуванню тебе врятувати.",
     "Травма, хвороба чи відпустка? Режим перерви призупиняє твої серії, доки ти не повернешся."
    ]
   ],
   [
    "СТЕЖ ЗА СВОЄЮ ДИСЦИПЛІНОЮ",
    [
     "Серія для кожної звички й одна серія дисципліни",
     "Сітка для кожної звички, що заповнюється день за днем",
     "Оцінка Tempo, бейджі й рекорди",
     "Тижневий звіт із порадою на наступний тиждень"
    ]
   ],
   [
    "КАЛІСТЕНІКА КРОК ЗА КРОКОМ",
    [
     "Шість прогресій: підтягування, віджимання, віджимання на брусах, стійка на руках, L-sit і пістолетик.",
     "Записуй підходи, засікай утримання таймером і переходь на наступний ступінь, коли відчуєш, що час."
    ]
   ],
   [
    "КИНУТИ АБО СКОРОТИТИ",
    [
     "Цукор, нічні перекуси, кава, соцмережі: відмовся повністю або задай денний ліміт.",
     "Кожен витриманий день продовжує серію.",
     "Після зриву серія починається знову, але історія залишається."
    ]
   ],
   [
    "СТАВ ЦІЛІ",
    [
     "Тренувальні дні цього місяця, кілометри для пробіжки, години тренувань, твоя вага.",
     "Дивись, де ти зараз відносно плану."
    ]
   ],
   [
    "Віджети й Apple Watch",
    [
     "Програма для Apple Watch: список на сьогодні й відмітки із запʼястка",
     "Інтерактивні віджети на Початковому екрані та Активності наживо"
    ]
   ]
  ],
  "widgetsTitle": "Віджети й Apple Watch",
  "widgetsSub": "Інтерактивні віджети на Початковому екрані та Активності наживо",
  "lock": "Замкнений екран",
  "lockTitle": "На замкненому екрані та на зап’ясті",
  "live": [
   "Жива активність",
   "Запусти таймер у звички з тривалістю — він з’явиться на екрані блокування."
  ],
  "watch": [
   "Застосунок для годинника",
   "Відмічай сьогоднішні звички із зап’ястка."
  ],
  "ring": [
   "Кільце дня",
   "Скільки з сьогоднішнього виконано."
  ],
  "streak": [
   "Серія дисципліни",
   "Серія дисципліни й звички, що лишилися на сьогодні."
  ],
  "privacyTitle": "Твої дані належать тобі",
  "privacyList": [
   "Без акаунта. Без стеження. Ми ніколи не бачимо твоїх даних.",
   "Вони залишаються на твоєму пристрої, а якщо iCloud увімкнено, звички й відмітки синхронізуються через твій власний обліковий запис iCloud.",
   "Tempo ніколи не синхронізує вагу, заміри й фото з iCloud."
  ],
  "proTitle": "TEMPO PRO",
  "pro": [
   "Необмежені звички",
   "Автовідмітки з програми «Здоровʼя»: тренування, сон, кроки, вода, білок і калорії",
   "Програма для Apple Watch: список на сьогодні й відмітки із запʼястка",
   "Інтерактивні віджети на Початковому екрані та Активності наживо",
   "Сітка дисципліни, інсайти й детальна статистика",
   "Більше ніж одна активна ціль",
   "Заміри тіла й фото прогресу; фото зашифровані й захищені Face ID",
   "Кольори акценту, іконки програми й теми карток"
  ],
  "freeTitle": "СПРАВДІ БЕЗПЛАТНО",
  "free": "3 активні звички, серії, заморожування, пропуски й режим перерви, тижневий звіт, журнал ваги з трендом, одна активна ціль, кільце на замкненому екрані, резервне копіювання й відновлення. Без реклами."
 },
 "cs": {
  "label": "Čeština",
  "features": "Funkce",
  "support": "Podpora",
  "policy": "Zásady ochrany soukromí",
  "terms": "Podmínky použití",
  "soon": "Brzy v App Storu",
  "download": "Stáhnout v App Storu",
  "featuresTitle": "Pro ty, kdo trénují",
  "name": "Tempo: Návyky a trénink",
  "subtitle": "Tréninkový deník, série, cíle",
  "title": "Tvoje disciplína, den po dni",
  "intro": "Tempo je tracker návyků pro ty, kdo trénují. Tréninky, spánek, voda, bílkoviny a mobilita v jednom seznamu. Jedno klepnutí a den je hotový.",
  "devices": "iPhone, iPad a Apple Watch. 24 jazyků.",
  "medical": "Tempo není zdravotnický prostředek a neposkytuje lékařské rady.",
  "privacy": "Soukromí",
  "widgets": "Widgety",
  "chips": [
   "Zdarma ke stažení",
   "Žádný účet",
   "Bez reklam"
  ],
  "featureList": [
   [
    "PRO SKUTEČNÝ TRÉNINKOVÝ TÝDEN",
    [
     "Den odpočinku tvou sérii nepřeruší.",
     "Dnes nestíháš? Přeskoč, přesuň na jiný den nebo nech zmrazení, ať tě zachrání.",
     "Zranění, nemoc nebo dovolená? Režim pauzy pozastaví tvoje série, dokud se nevrátíš."
    ]
   ],
   [
    "SLEDUJ SVOU DISCIPLÍNU",
    [
     "Série pro každý návyk a jedna série disciplíny",
     "Mřížka pro každý návyk, která se plní den po dni",
     "Skóre Tempo, odznaky a rekordy",
     "Týdenní přehled s doporučením na příští týden"
    ]
   ],
   [
    "KALISTENIKA KROK ZA KROKEM",
    [
     "Šest progresí: shyby, kliky, kliky na bradlech, stojka, L-sit a pistol squat.",
     "Zapisuj si série, měř výdrže časovačem a přejdi na další stupeň, až budeš chtít."
    ]
   ],
   [
    "PŘESTAŇ, NEBO OMEZ",
    [
     "Cukr, pozdní mlsání, káva, sociální sítě: přestaň úplně, nebo si nastav denní limit.",
     "Každý dodržený den prodlouží tvou sérii.",
     "Po zaváhání začne série znovu, ale historie zůstane."
    ]
   ],
   [
    "STANOV SI CÍLE",
    [
     "Tréninkové dny tento měsíc, kilometry k uběhnutí, hodiny tréninku, tvoje váha.",
     "Podívej se, kde jsi oproti plánu."
    ]
   ],
   [
    "Widgety a Apple Watch",
    [
     "Aplikace pro Apple Watch: dnešní seznam a odškrtávání ze zápěstí",
     "Interaktivní widgety na ploše a Živé aktivity"
    ]
   ]
  ],
  "widgetsTitle": "Widgety a Apple Watch",
  "widgetsSub": "Interaktivní widgety na ploše a Živé aktivity",
  "lock": "Zamčená obrazovka",
  "lockTitle": "Na zamčené obrazovce i na zápěstí",
  "live": [
   "Živá aktivita",
   "Když spustíš časovač u návyku s délkou, objeví se na zamčené obrazovce."
  ],
  "watch": [
   "Aplikace pro hodinky",
   "Odškrtávej dnešní návyky ze zápěstí."
  ],
  "ring": [
   "Denní kruh",
   "Kolik z dneška je hotovo."
  ],
  "streak": [
   "Série disciplíny",
   "Série disciplíny a návyky, které dnes zbývají."
  ],
  "privacyTitle": "Tvoje data patří tobě",
  "privacyList": [
   "Žádný účet. Žádné sledování. Tvoje data nikdy nevidíme.",
   "Zůstávají v tvém zařízení, a pokud máš zapnutý iCloud, návyky a splnění se synchronizují přes tvůj vlastní účet iCloud.",
   "Váhu, míry a fotky Tempo s iCloudem nikdy nesynchronizuje."
  ],
  "proTitle": "TEMPO PRO",
  "pro": [
   "Neomezeně návyků",
   "Automatické splnění z aplikace Zdraví: tréninky, spánek, kroky, voda, bílkoviny a kalorie",
   "Aplikace pro Apple Watch: dnešní seznam a odškrtávání ze zápěstí",
   "Interaktivní widgety na ploše a Živé aktivity",
   "Mřížka disciplíny, postřehy a podrobné statistiky",
   "Více než jeden aktivní cíl",
   "Tělesné míry a fotky pokroku; fotky jsou šifrované a zamčené pomocí Face ID",
   "Barvy zvýraznění, ikony aplikace a motivy karet"
  ],
  "freeTitle": "OPRAVDU ZDARMA",
  "free": "3 aktivní návyky, série, zmrazení, přeskočení a režim pauzy, týdenní přehled, záznam váhy s vývojem, jeden aktivní cíl, kroužek na zamčené obrazovce, zálohování a obnovení. Bez reklam."
 },
 "id": {
  "label": "Bahasa Indonesia",
  "features": "Fitur",
  "support": "Dukungan",
  "policy": "Kebijakan Privasi",
  "terms": "Ketentuan Penggunaan",
  "soon": "Segera hadir di App Store",
  "download": "Unduh di App Store",
  "featuresTitle": "Untuk kamu yang berlatih",
  "name": "Tempo: Kebiasaan & Latihan",
  "subtitle": "Habit tracker untuk atlet",
  "title": "Disiplinmu, hari demi hari",
  "intro": "Tempo adalah pelacak kebiasaan untuk orang yang berlatih. Latihan, tidur, air, protein, dan mobilitasmu ada dalam satu daftar. Sekali ketuk, hari pun selesai.",
  "devices": "iPhone, iPad, dan Apple Watch. 24 bahasa.",
  "medical": "Tempo bukan perangkat medis dan tidak memberikan saran medis.",
  "privacy": "Privasi",
  "widgets": "Widget",
  "chips": [
   "Gratis diunduh",
   "Tanpa akun",
   "Tanpa iklan"
  ],
  "featureList": [
   [
    "DIBUAT UNTUK MINGGU LATIHAN YANG NYATA",
    [
     "Hari istirahat tidak memutus runtunanmu.",
     "Terlalu sibuk hari ini? Lewati, pindahkan ke hari lain, atau biarkan pembeku menyelamatkanmu.",
     "Cedera, sakit, atau liburan? Mode jeda menjeda runtunanmu sampai kamu kembali."
    ]
   ],
   [
    "LIHAT DISIPLINMU",
    [
     "Runtunan untuk setiap kebiasaan, dan satu untuk disiplinmu",
     "Grid untuk setiap kebiasaan yang terisi hari demi hari",
     "Skor Tempo, lencana, dan rekor",
     "Laporan mingguan dengan saran untuk minggu depan"
    ]
   ],
   [
    "KALISTENIK, LANGKAH DEMI LANGKAH",
    [
     "Enam jalur: pull-up, push-up, dip, handstand, L-sit, dan pistol squat.",
     "Catat setmu, ukur tahanan statis dengan timer, dan lanjut ke tahap berikutnya saat kamu siap."
    ]
   ],
   [
    "BERHENTI ATAU KURANGI",
    [
     "Gula, camilan larut malam, kopi, media sosial: berhenti sepenuhnya atau tetapkan batas harian.",
     "Setiap hari yang terjaga menambah runtunanmu.",
     "Jika tergelincir, runtunan mulai lagi, tetapi riwayatmu tetap ada."
    ]
   ],
   [
    "TETAPKAN SASARAN",
    [
     "Hari latihan bulan ini, kilometer yang ingin ditempuh, jam latihan, berat badanmu.",
     "Lihat posisimu dibandingkan rencanamu."
    ]
   ],
   [
    "Widget dan Apple Watch",
    [
     "App Apple Watch: daftar hari ini dan check-in dari pergelangan tanganmu",
     "Widget interaktif di Layar Utama dan Aktivitas Langsung"
    ]
   ]
  ],
  "widgetsTitle": "Widget dan Apple Watch",
  "widgetsSub": "Widget interaktif di Layar Utama dan Aktivitas Langsung",
  "lock": "Layar Terkunci",
  "lockTitle": "Di Layar Terkunci dan pergelangan tanganmu",
  "live": [
   "Aktivitas Langsung",
   "Mulai pengatur waktu pada kebiasaan berdurasi, lalu tampil di layar kunci."
  ],
  "watch": [
   "Aplikasi Apple Watch",
   "Centang kebiasaan hari ini dari pergelangan tangan."
  ],
  "ring": [
   "Cincin Hari",
   "Seberapa banyak hari ini yang sudah selesai."
  ],
  "streak": [
   "Runtunan disiplin",
   "Runtunan disiplinmu dan sisa kebiasaan hari ini."
  ],
  "privacyTitle": "Datamu milikmu",
  "privacyList": [
   "Tanpa akun. Tanpa pelacakan. Kami tidak pernah melihat datamu.",
   "Data tetap di perangkatmu dan, jika iCloud aktif, kebiasaan dan check-in disinkronkan melalui akun iCloud milikmu sendiri.",
   "Tempo tidak pernah menyinkronkan berat badan, ukuran tubuh, dan foto dengan iCloud."
  ],
  "proTitle": "TEMPO PRO",
  "pro": [
   "Kebiasaan tanpa batas",
   "Check-in otomatis dari Kesehatan: latihan, tidur, langkah, air, protein, dan kalori",
   "App Apple Watch: daftar hari ini dan check-in dari pergelangan tanganmu",
   "Widget interaktif di Layar Utama dan Aktivitas Langsung",
   "Grid disiplin, wawasan, dan statistik detail",
   "Lebih dari satu sasaran aktif",
   "Ukuran tubuh dan foto progres; foto dienkripsi dan dikunci dengan Face ID",
   "Warna aksen, ikon app, dan tema kartu"
  ],
  "freeTitle": "BENAR-BENAR GRATIS",
  "free": "3 kebiasaan aktif, runtunan, pembeku, jatah lewati, dan mode jeda, laporan mingguan, catatan berat badan dengan tren, satu sasaran aktif, cincin di Layar Terkunci, pencadangan dan pemulihan. Tanpa iklan."
 },
 "th": {
  "label": "ไทย",
  "features": "คุณสมบัติ",
  "support": "ช่วยเหลือ",
  "policy": "นโยบายความเป็นส่วนตัว",
  "terms": "ข้อกำหนดการใช้งาน",
  "soon": "เร็วๆ นี้บน App Store",
  "download": "ดาวน์โหลดบน App Store",
  "featuresTitle": "สำหรับคนที่ฝึกซ้อม",
  "name": "Tempo: ติดตามนิสัย ออกกำลังกาย",
  "subtitle": "กิจวัตรและสตรีคสำหรับนักกีฬา",
  "title": "วินัยของคุณ ทีละวัน",
  "intro": "Tempo คือแอปติดตามนิสัยสำหรับคนที่ฝึกซ้อม การออกกำลังกาย การนอน น้ำ โปรตีน และโมบิลิตี้อยู่ในรายการเดียว แตะครั้งเดียว วันนี้ก็เสร็จ",
  "devices": "iPhone, iPad และ Apple Watch รองรับ 24 ภาษา",
  "medical": "Tempo ไม่ใช่อุปกรณ์ทางการแพทย์และไม่ได้ให้คำแนะนำทางการแพทย์",
  "privacy": "ความเป็นส่วนตัว",
  "widgets": "วิดเจ็ต",
  "chips": [
   "ดาวน์โหลดฟรี",
   "ไม่ต้องมีบัญชี",
   "ไม่มีโฆษณา"
  ],
  "featureList": [
   [
    "ออกแบบมาเพื่อสัปดาห์ฝึกซ้อมจริง",
    [
     "วันพักไม่ทำให้สตรีคขาด",
     "วันนี้ยุ่งเกินไปไหม ข้ามไป ย้ายไปวันอื่น หรือให้การแช่แข็งช่วยรักษาสตรีคไว้",
     "บาดเจ็บ ป่วย หรือไปเที่ยวพักผ่อนใช่ไหม โหมดหยุดชั่วคราวจะพักสตรีคของคุณไว้จนกว่าคุณจะกลับมา"
    ]
   ],
   [
    "เห็นวินัยของคุณ",
    [
     "สตรีคของแต่ละนิสัย และสตรีควินัยอีกหนึ่งสตรีค",
     "ตารางของแต่ละนิสัยที่เติมเต็มทีละวัน",
     "คะแนน Tempo เหรียญ และสถิติส่วนตัว",
     "รายงานประจำสัปดาห์พร้อมคำแนะนำสำหรับสัปดาห์หน้า"
    ]
   ],
   [
    "คาลิสเทนิกส์ทีละขั้น",
    [
     "หกเส้นทาง: ดึงข้อ, วิดพื้น, Dip, Handstand, L-sit และ Pistol squat",
     "บันทึกเซ็ต จับเวลาท่าค้างด้วยตัวจับเวลา แล้วไปขั้นถัดไปเมื่อคุณพร้อม"
    ]
   ],
   [
    "เลิกหรือลด",
    [
     "น้ำตาล ของว่างยามดึก กาแฟ โซเชียลมีเดีย: เลิกไปเลยหรือตั้งขีดจำกัดต่อวัน",
     "ทุกวันที่ทำได้จะต่อสตรีคของคุณ",
     "ถ้าเผลอ สตรีคจะเริ่มใหม่ แต่ประวัติของคุณยังอยู่"
    ]
   ],
   [
    "ตั้งเป้าหมาย",
    [
     "จำนวนวันฝึกซ้อมในเดือนนี้ ระยะทางที่จะวิ่ง (กิโลเมตร) ชั่วโมงฝึกซ้อม น้ำหนักของคุณ",
     "ดูว่าคุณอยู่ตรงไหนเมื่อเทียบกับแผน"
    ]
   ],
   [
    "วิดเจ็ตและ Apple Watch",
    [
     "แอป Apple Watch: รายการของวันนี้และเช็คอินจากข้อมือ",
     "วิดเจ็ตหน้าจอโฮมแบบโต้ตอบได้และกิจกรรมสด"
    ]
   ]
  ],
  "widgetsTitle": "วิดเจ็ตและ Apple Watch",
  "widgetsSub": "วิดเจ็ตหน้าจอโฮมแบบโต้ตอบได้และกิจกรรมสด",
  "lock": "หน้าจอล็อค",
  "lockTitle": "บนหน้าจอล็อคและบนข้อมือของคุณ",
  "live": [
   "กิจกรรมสด",
   "เริ่มตัวจับเวลาในนิสัยแบบระยะเวลา แล้วจะแสดงบนหน้าจอล็อก"
  ],
  "watch": [
   "แอป Apple Watch",
   "เช็กนิสัยของวันนี้จากข้อมือ"
  ],
  "ring": [
   "วงแหวนวัน",
   "วันนี้ทำไปแล้วเท่าไร"
  ],
  "streak": [
   "สตรีควินัย",
   "สตรีควินัยและนิสัยที่เหลือของวันนี้"
  ],
  "privacyTitle": "ข้อมูลของคุณเป็นของคุณ",
  "privacyList": [
   "ไม่ต้องมีบัญชี ไม่มีการติดตาม เราไม่เคยเห็นข้อมูลของคุณ",
   "ข้อมูลจะอยู่บนอุปกรณ์ของคุณ และหากเปิด iCloud ไว้ นิสัยและการเช็คอินจะซิงค์ผ่านบัญชี iCloud ของคุณเอง",
   "Tempo ไม่ซิงค์น้ำหนัก สัดส่วนร่างกาย และรูปภาพกับ iCloud"
  ],
  "proTitle": "Tempo Pro",
  "pro": [
   "นิสัยไม่จำกัด",
   "เช็คอินอัตโนมัติจากแอปสุขภาพ: การออกกำลังกาย การนอน ก้าว น้ำ โปรตีน และแคลอรี่",
   "แอป Apple Watch: รายการของวันนี้และเช็คอินจากข้อมือ",
   "วิดเจ็ตหน้าจอโฮมแบบโต้ตอบได้และกิจกรรมสด",
   "ตารางวินัย ข้อมูลเชิงลึก และสถิติละเอียด",
   "มีเป้าหมายที่ใช้งานอยู่ได้มากกว่าหนึ่งเป้าหมาย",
   "สัดส่วนร่างกายและรูปภาพความคืบหน้า รูปภาพถูกเข้ารหัสและล็อคด้วย Face ID",
   "สีเน้น ไอคอนแอป และธีมการ์ด"
  ],
  "freeTitle": "ใช้ฟรีได้จริง",
  "free": "นิสัยที่ใช้งานอยู่ 3 อย่าง สตรีค การแช่แข็ง การข้าม และโหมดหยุดชั่วคราว รายงานประจำสัปดาห์ บันทึกน้ำหนักพร้อมแนวโน้ม เป้าหมายที่ใช้งานอยู่ 1 เป้าหมาย วงแหวนบนหน้าจอล็อค การสำรองและกู้คืนข้อมูล ไม่มีโฆษณา"
 },
 "vi": {
  "label": "Tiếng Việt",
  "features": "Tính năng",
  "support": "Hỗ trợ",
  "policy": "Chính sách quyền riêng tư",
  "terms": "Điều khoản sử dụng",
  "soon": "Sắp có trên App Store",
  "download": "Tải về từ App Store",
  "featuresTitle": "Dành cho người tập luyện",
  "name": "Tempo: Theo dõi thói quen",
  "subtitle": "Nhật ký tập luyện, chuỗi ngày",
  "title": "Kỷ luật của bạn, từng ngày",
  "intro": "Tempo là ứng dụng theo dõi thói quen dành cho người tập luyện. Bài tập, giấc ngủ, nước, protein và độ linh hoạt của bạn nằm trong một danh sách. Một chạm là xong ngày.",
  "devices": "iPhone, iPad và Apple Watch. 24 ngôn ngữ.",
  "medical": "Tempo không phải thiết bị y tế và không đưa ra lời khuyên y tế.",
  "privacy": "Quyền riêng tư",
  "widgets": "Tiện ích",
  "chips": [
   "Tải miễn phí",
   "Không tài khoản",
   "Không quảng cáo"
  ],
  "featureList": [
   [
    "THIẾT KẾ CHO MỘT TUẦN TẬP THỰC SỰ",
    [
     "Ngày nghỉ không làm đứt chuỗi của bạn.",
     "Hôm nay quá bận? Bỏ qua, dời sang ngày khác hoặc để một lần đóng băng cứu bạn.",
     "Chấn thương, ốm hay đi nghỉ? Chế độ tạm nghỉ sẽ tạm dừng chuỗi của bạn cho đến khi bạn quay lại."
    ]
   ],
   [
    "XEM KỶ LUẬT CỦA BẠN",
    [
     "Một chuỗi cho mỗi thói quen, và một chuỗi kỷ luật",
     "Một lưới cho mỗi thói quen, được lấp đầy từng ngày",
     "Điểm Tempo, huy hiệu và kỷ lục",
     "Báo cáo tuần kèm gợi ý cho tuần tới"
    ]
   ],
   [
    "CALISTHENICS TỪNG BƯỚC MỘT",
    [
     "Sáu lộ trình: hít xà, chống đẩy, chống xà kép, trồng chuối, L-sit và pistol squat.",
     "Ghi lại các hiệp, đo thời gian giữ bằng đồng hồ và chuyển sang bước tiếp theo khi bạn sẵn sàng."
    ]
   ],
   [
    "BỎ HẲN HOẶC GIẢM BỚT",
    [
     "Đường, ăn vặt khuya, cà phê, mạng xã hội: bỏ hẳn hoặc đặt giới hạn mỗi ngày.",
     "Mỗi ngày giữ được sẽ nối dài chuỗi của bạn.",
     "Nếu sa ngã, chuỗi bắt đầu lại nhưng lịch sử của bạn vẫn còn."
    ]
   ],
   [
    "ĐẶT MỤC TIÊU",
    [
     "Số ngày tập trong tháng này, số km cần chạy, số giờ luyện tập, cân nặng của bạn.",
     "Xem bạn đang ở đâu so với kế hoạch."
    ]
   ],
   [
    "Tiện ích và Apple Watch",
    [
     "Ứng dụng Apple Watch: danh sách hôm nay và đánh dấu ngay trên cổ tay",
     "Tiện ích tương tác trên Màn hình chính và Hoạt động trực tiếp"
    ]
   ]
  ],
  "widgetsTitle": "Tiện ích và Apple Watch",
  "widgetsSub": "Tiện ích tương tác trên Màn hình chính và Hoạt động trực tiếp",
  "lock": "Màn hình khóa",
  "lockTitle": "Trên Màn hình khóa và cổ tay bạn",
  "live": [
   "Hoạt động trực tiếp",
   "Bắt đầu hẹn giờ ở thói quen theo thời lượng, nó sẽ hiện trên màn hình khóa."
  ],
  "watch": [
   "Ứng dụng Apple Watch",
   "Đánh dấu thói quen hôm nay ngay trên cổ tay."
  ],
  "ring": [
   "Vòng ngày",
   "Bạn đã làm được bao nhiêu trong hôm nay."
  ],
  "streak": [
   "Chuỗi kỷ luật",
   "Chuỗi kỷ luật và số thói quen còn lại hôm nay."
  ],
  "privacyTitle": "Dữ liệu của bạn là của bạn",
  "privacyList": [
   "Không tài khoản. Không theo dõi. Chúng tôi không bao giờ thấy dữ liệu của bạn.",
   "Dữ liệu nằm trên thiết bị của bạn và, nếu iCloud được bật, thói quen và lượt đánh dấu được đồng bộ qua tài khoản iCloud của chính bạn.",
   "Tempo không bao giờ đồng bộ cân nặng, số đo và ảnh với iCloud."
  ],
  "proTitle": "TEMPO PRO",
  "pro": [
   "Thói quen không giới hạn",
   "Tự động đánh dấu từ Sức khỏe: bài tập, giấc ngủ, số bước, nước, protein và calo",
   "Ứng dụng Apple Watch: danh sách hôm nay và đánh dấu ngay trên cổ tay",
   "Tiện ích tương tác trên Màn hình chính và Hoạt động trực tiếp",
   "Lưới kỷ luật, thông tin chi tiết và thống kê chi tiết",
   "Nhiều hơn một mục tiêu đang hoạt động",
   "Số đo cơ thể và ảnh tiến độ; ảnh được mã hóa và khóa bằng Face ID",
   "Màu nhấn, biểu tượng ứng dụng và chủ đề thẻ"
  ],
  "freeTitle": "MIỄN PHÍ THẬT SỰ",
  "free": "3 thói quen đang hoạt động, chuỗi, đóng băng, bỏ qua và chế độ tạm nghỉ, báo cáo tuần, nhật ký cân nặng kèm xu hướng, một mục tiêu đang hoạt động, vòng tròn trên Màn hình khóa, sao lưu và khôi phục. Không quảng cáo."
 },
 "hi": {
  "label": "हिन्दी",
  "features": "सुविधाएँ",
  "support": "सहायता",
  "policy": "गोपनीयता नीति",
  "terms": "उपयोग की शर्तें",
  "soon": "जल्द ही App Store पर",
  "download": "App Store से डाउनलोड करें",
  "featuresTitle": "ट्रेनिंग करने वालों के लिए",
  "name": "Tempo: हैबिट ट्रैकर, वर्कआउट",
  "subtitle": "एथलीट की स्ट्रीक और लक्ष्य",
  "title": "आपका अनुशासन, दिन-⁠ब-⁠दिन",
  "intro": "Tempo ट्रेनिंग करने वालों के लिए बना हैबिट ट्रैकर है। आपके वर्कआउट, नींद, पानी, प्रोटीन और मोबिलिटी एक ही सूची में। एक टैप और दिन पूरा।",
  "devices": "iPhone, iPad और Apple Watch। 24 भाषाएँ।",
  "medical": "Tempo कोई चिकित्सा उपकरण नहीं है और चिकित्सा सलाह नहीं देता।",
  "privacy": "गोपनीयता",
  "widgets": "विजेट",
  "chips": [
   "मुफ़्त डाउनलोड",
   "कोई खाता नहीं",
   "कोई विज्ञापन नहीं"
  ],
  "featureList": [
   [
    "असली ट्रेनिंग हफ़्ते के लिए बना",
    [
     "आराम का दिन आपकी स्ट्रीक नहीं तोड़ता।",
     "आज बहुत व्यस्त हैं? स्किप करें, किसी और दिन पर ले जाएँ, या फ़्रीज़ से अपनी स्ट्रीक बचाएँ।",
     "चोट लगी है, बीमार हैं या छुट्टी पर हैं? ब्रेक मोड आपके लौटने तक आपकी स्ट्रीक रोक देता है।"
    ]
   ],
   [
    "अपना अनुशासन देखें",
    [
     "हर आदत की अपनी स्ट्रीक, और एक अनुशासन स्ट्रीक",
     "हर आदत के लिए एक ग्रिड जो दिन-ब-दिन भरता है",
     "Tempo स्कोर, बैज और रिकॉर्ड",
     "अगले हफ़्ते के सुझाव के साथ साप्ताहिक रिपोर्ट"
    ]
   ],
   [
    "कैलिस्थेनिक्स, स्टेप बाय स्टेप",
    [
     "छह पाथ: पुल-अप, पुश-अप, डिप्स, हैंडस्टैंड, एल-सिट और पिस्टल स्क्वाट।",
     "अपने सेट लिखें, होल्ड को टाइमर से नापें और तैयार होने पर अगले चरण पर जाएँ।"
    ]
   ],
   [
    "छोड़ें या कम करें",
    [
     "चीनी, देर रात का नाश्ता, कॉफ़ी, सोशल मीडिया: पूरी तरह छोड़ें या रोज़ की सीमा तय करें।",
     "हर निभाया दिन आपकी स्ट्रीक बढ़ाता है।",
     "चूक होने पर स्ट्रीक फिर से शुरू होती है, लेकिन आपका इतिहास बना रहता है।"
    ]
   ],
   [
    "लक्ष्य तय करें",
    [
     "इस महीने ट्रेनिंग के दिन, दौड़ने के किलोमीटर, अभ्यास के घंटे, आपका वज़न।",
     "देखें कि आप अपने प्लान के मुकाबले कहाँ हैं।"
    ]
   ],
   [
    "विजेट और Apple Watch",
    [
     "Apple Watch ऐप: आज की सूची और कलाई से चेक-इन",
     "होम स्क्रीन पर इंटरैक्टिव विजेट और लाइव गतिविधियाँ"
    ]
   ]
  ],
  "widgetsTitle": "विजेट और Apple Watch",
  "widgetsSub": "होम स्क्रीन पर इंटरैक्टिव विजेट और लाइव गतिविधियाँ",
  "lock": "लॉक स्क्रीन",
  "lockTitle": "आपकी लॉक स्क्रीन और कलाई पर",
  "live": [
   "लाइव ऐक्टिविटी",
   "अवधि वाली आदत में टाइमर शुरू करें, यह लॉक स्क्रीन पर दिखेगा।"
  ],
  "watch": [
   "Apple Watch ऐप",
   "आज की आदतें कलाई से टिक करें।"
  ],
  "ring": [
   "दिन रिंग",
   "आज का कितना हिस्सा पूरा हुआ।"
  ],
  "streak": [
   "अनुशासन स्ट्रीक",
   "आपकी अनुशासन स्ट्रीक और आज बाकी आदतें।"
  ],
  "privacyTitle": "आपका डेटा आपका है",
  "privacyList": [
   "कोई खाता नहीं। कोई ट्रैकिंग नहीं। हम आपका डेटा कभी नहीं देखते।",
   "यह आपके डिवाइस पर रहता है और, अगर iCloud चालू है, तो आदतें और चेक-इन आपके अपने iCloud खाते से सिंक होते हैं।",
   "Tempo वज़न, माप और फ़ोटो को कभी iCloud से सिंक नहीं करता।"
  ],
  "proTitle": "TEMPO PRO",
  "pro": [
   "असीमित आदतें",
   "स्वास्थ्य से अपने आप चेक-इन: वर्कआउट, नींद, कदम, पानी, प्रोटीन और कैलोरी",
   "Apple Watch ऐप: आज की सूची और कलाई से चेक-इन",
   "होम स्क्रीन पर इंटरैक्टिव विजेट और लाइव गतिविधियाँ",
   "अनुशासन ग्रिड, इनसाइट और विस्तृत आँकड़े",
   "एक से ज़्यादा सक्रिय लक्ष्य",
   "शरीर के माप और प्रगति की फ़ोटो; फ़ोटो एन्क्रिप्ट की जाती हैं और Face ID से लॉक रहती हैं",
   "एक्सेंट रंग, ऐप आइकन और कार्ड थीम"
  ],
  "freeTitle": "सचमुच मुफ़्त",
  "free": "3 सक्रिय आदतें, स्ट्रीक, फ़्रीज़, स्किप और ब्रेक मोड, साप्ताहिक रिपोर्ट, ट्रेंड के साथ वज़न लॉग, एक सक्रिय लक्ष्य, लॉक स्क्रीन रिंग, बैकअप और रीस्टोर। कोई विज्ञापन नहीं।"
 }
};
