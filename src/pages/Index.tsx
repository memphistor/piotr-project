import HeroSection from "@/components/HeroSection";
import DaySection from "@/components/DaySection";
import TimelineEvent from "@/components/TimelineEvent";
import InfoCard from "@/components/InfoCard";
import { motion } from "framer-motion";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <HeroSection />

      <main id="plan" className="max-w-3xl mx-auto px-4 py-16 md:py-24">
        {/* PIĄTEK */}
        <DaySection
          day="PIĄTEK — PORWANIE"
          date="8 maja 2026"
          subtitle="Ostry nie wie, co go czeka. My wiemy. I to jest piękne."
          emoji="🎭"
        >
          <TimelineEvent
            time="14:45"
            title="Tajna zbiórka pod chatą Ostrego"
            description="Zbieramy się cicho jak ninja. Kto może wcześniej skończyć robotę — niech kończy. Kominiarki mile widziane, zabawkowe karabiny obowiązkowe. Porywamy Piotra i ładujemy do busa — najlepiej z zawiązanymi oczami."
            emoji="🥷"
            color="pink"
            funFact="Ostry pewnie będzie myślał, że idzie wyrzucić śmieci. Nie idzie."
          />

          <TimelineEvent
            time="15:30"
            title="Escape Forest — Pabianice"
            description="Piotr ląduje w lesie z zawiązanymi oczami, zdejmujemy opaskę i… ma 2 godziny, żeby uciec. Zagadki w lesie, bo Ostry kocha łamigłówki. Idealny prolog do kawalerskiego — od razu z grubej rury."
            emoji="🌲"
            color="green"
            funFact="Limit 5 osób — kto pierwszy, ten lepszy. Reszta ekipy przyjeżdża pod koniec."
          />

          <TimelineEvent
            time="~17:30"
            title="Załadunek i jazda do Poznania"
            description="Pakujemy się do aut i ruszamy. ~2-2.5h drogi. Po drodze browary, muzyka, i jakieś zadanie/zagadka dla Ostrego, żeby nie chlał za szybko — bo jak 13 ziomków powie 'da ze mną się nie napijesz', to leży przed Poznaniem."
            emoji="🚐"
            color="blue"
            funFact="Z Pabianic do Poznania jest szybciej niż z centrum Łodzi. Kto by pomyślał."
          />

          <TimelineEvent
            time="20:00 – 21:00"
            title="Przyjazd do Kamp Formoza"
            description="Rozładunek, zakwaterowanie, ogarnięcie się. Piwko na przywitanie, schowanie żarcia do lodówki, podłączenie głośnika. Kto chce — prysznic. Kto nie chce — i tak prysznic. Koszula mile widziana, bo Ostry lubi się elegancko ubrać."
            emoji="🏕️"
            color="gold"
          />

          <TimelineEvent
            time="21:00"
            title="🎰 LAS VEGAS BABY! — Blackjack z krupierem"
            description="Świecący napis Las Vegas, profesjonalny krupier, żetony, stół do blackjacka — odpalamy łychę, wódeczkę, cytrynóweczkę i jazda! Krupier jest z nami 3 godziny. Do tego piłkarzyki, dart, bilard. Kto nie gra w karty — gra w coś innego. Kto nie gra w nic — pije."
            emoji="🃏"
            color="gold"
            funFact="Opcjonalnie: turniej z drabinką — losowe pary, losowa gra (dart/piłkarzyki/bilard). Kto wygra, ten jest królem wieczoru."
          />

          <TimelineEvent
            time="00:00 → ..."
            title="Krupier się zmywa, impreza zostaje"
            description="Od północy to już freestyle. Muzyka głośniej, wódka częściej. Salkę mamy na dwa dni, więc nawet jak skończymy o 6:00 — idziemy spać na spokojnie. Nikt nas nie goni."
            emoji="🌙"
            color="pink"
            funFact="Na kawalerskim Filipa siedzieli z Ostrym do białego rana i klepali wódkę z gwinta. Historia lubi się powtarzać."
          />
        </DaySection>

        {/* SOBOTA */}
        <DaySection
          day="SOBOTA — WALKA"
          date="9 maja 2026"
          subtitle="Kac + paintball = niezapomniane wspomnienia (i siniaki)"
          emoji="💥"
        >
          <TimelineEvent
            time="~11:00"
            title="Pobudka i śniadanie"
            description="Wstajemy kiedy wstajemy, ale najlepiej do 11:00. Śniadanie z pudełek cateringowych (typ Kuchnia Wikinga) — każdy bierze co chce, zjada, pudełko wyrzuca. Zero zmywania, zero gotowania. Maksymalny chill."
            emoji="🍳"
            color="blue"
          />

          <TimelineEvent
            time="12:00 – 12:30"
            title="Zbieramy się na paintball"
            description="Paintball jest ~1.2 km od bazy, więc idziemy pieszo. Buty do zniszczenia obowiązkowe. Ubrania, których nie żal. Taktycznie nie musi być, ale trzeźwo powinno być (mniej więcej)."
            emoji="🥾"
            color="green"
          />

          <TimelineEvent
            time="13:00 – ~16:00"
            title="PAINTBALL! 🎯"
            description="500 kulek na osobę w cenie. Dodatkowe kulki 50 zł / 500 szt. 2.5-3 godziny strzelania, taktyki i wrzasków. Jak będziemy grzeczni — dłużej. Jak nie — krócej. Ostry dostanie prawdopodobnie najwięcej kulek. Bo tak trzeba."
            emoji="🔫"
            color="pink"
            funFact="Taktycznie pijany być nie można. Ale to jest kawalerski, więc… granice są płynne."
          />

          <TimelineEvent
            time="16:00 – 20:00"
            title="Chill & wolne pole do popisu"
            description="Wracamy na bazę, odpoczywamy. Kto chce — spacer wokół jeziorka. Kto chce — drzemka. A kto chce się wykazać — może przygotować zadanie/zagadkę dla Ostrego! Bushcraft, quiz, wyzwanie — droga wolna. Fajnie jakby ktoś zaszczył nas niespodzianką."
            emoji="🎣"
            color="blue"
          />

          <TimelineEvent
            time="20:00"
            title="GRILL 🥩"
            description="Grill z obsługą (wymóg Kamp Formoza — nie można samemu odpalać). Podstawowy pakiet + nasze własne mięsiwa: karkówka, kiełbaski, kotlety mielone od żony Filipa (legenda). Potem dokładamy swój węgiel i ciągniemy dalej."
            emoji="🔥"
            color="gold"
          />

          <TimelineEvent
            time="Po grillu"
            title="Wieczór niespodzianka"
            description="Pomysły na stole: testowanie śmiesznych piwek w ciemno (z opisami od ChatGPT), roast Ostrego (każdy po 3 min żartów), albo coś co ktoś z Was wymyśli. Jak pogoda dobra — ognisko. Jak zła — salka. Mamy oba warianty zabezpieczone."
            emoji="🍺"
            color="pink"
            funFact="Test piwa w ciemno: kupujemy 10 dziwnych piw, próbujemy, oceniamy, śmiejemy się."
          />

          <TimelineEvent
            time="Kiedy padniemy"
            title="Sen (lub brak snu)"
            description="Drugi wieczór raczej wcześniej zalegniemy. Raczej. Prawdopodobnie. Może."
            emoji="😴"
            color="blue"
          />
        </DaySection>

        {/* NIEDZIELA */}
        <DaySection
          day="NIEDZIELA — FINAŁ"
          date="10 maja 2026"
          subtitle="Myślisz, że to koniec? Haha. Nie."
          emoji="🪂"
        >
          <TimelineEvent
            time="~11:00"
            title="Wymeldowanie z Kamp Formoza"
            description="Zbieramy manatki, ładujemy auta. Ostry myśli, że wracamy do Łodzi. Ostry się myli."
            emoji="📦"
            color="green"
          />

          <TimelineEvent
            time="PLAN A ☀️"
            title="Tajny zjazd na lotnisko Bieglar"
            description="Zamiast jechać do Łodzi, skręcamy na lotnisko pod Poznaniem. Ostry orientuje się dopiero jak widzi spadochrony. SKOK ZE SPADOCHRONEM — prezent od Filipa jako świadka! 🎁 Czas jazdy taki sam (~2h do Łodzi), więc Ostry się nie kapnie."
            emoji="✈️"
            color="gold"
            funFact="Filip też skacze. Bo jak już tam być, to czemu nie. Kto jeszcze chce — ~1000 zł / skok."
          />

          <TimelineEvent
            time="PLAN B 🌧️"
            title="Grill u Ostrego"
            description="Jeśli pogoda do dupy / jesteśmy za bardzo najebani / skoki odwołane — jedziemy prosto do Ostrego. Narzeczona przygotuje karkówkę, colę, wjeżdżamy na chatę, otwieramy bramę, wchodzimy, siadamy i mamy wyjebane. Klasyk."
            emoji="🏠"
            color="blue"
            funFact="Na kawalerskim Filipa dokładnie tak wyglądał finał i to był najlepszy moment."
          />

          <TimelineEvent
            time="~13:00 – 15:00"
            title="Pogadanki i pożegnanie"
            description="Ostatni browarek, podsumowanie emocji, wymiana najlepszych momentów. Powolutku się rozchodzimy. A Ostry zostaje z uśmiechem i siniakami."
            emoji="🍻"
            color="green"
          />
        </DaySection>

        {/* SEKCJE INFO */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl font-black text-foreground mb-8 flex items-center gap-3">
            📋 Co trzeba wiedzieć
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            <InfoCard
              title="Kasa"
              emoji="💰"
              items={[
                "Zaliczka: 500 zł na osobę (na Kamp Formoza)",
                "Reszta — rozliczymy po fakcie",
                "Każdy bierze 1 butelkę alkoholu ze sobą",
                "Paliwo dzielimy po jeździe",
                "Skok ze spadochronem: ~1000 zł (opcja)",
              ]}
            />
            <InfoCard
              title="Co zabrać"
              emoji="🎒"
              items={[
                "Ubrania na ciepło I na zimno (maj bywa zdradliwy)",
                "Buty do zniszczenia na paintball",
                "Koszula na piątkowy wieczór (Vegas vibes)",
                "1 butelka ulubionego alkoholu",
                "Dobry humor i gotowość na niespodzianki",
              ]}
            />
            <InfoCard
              title="Transport"
              emoji="🚐"
              items={[
                "Bus 9-osobowy (imprezowy wóz)",
                "Dodatkowe auto/auta do ustalenia",
                "Potrzebny kierowca na powrót (trzeźwy rano!)",
                "Kto chce wrócić osobno — dać znać wcześniej",
              ]}
            />
            <InfoCard
              title="Zadania do podziału"
              emoji="🎯"
              items={[
                "🎵 DJ — playlista na cały wyjazd",
                "🧊 Lodówkowy — ogarnianie żarcia i zimnych piwek",
                "🔫 Bronimistrz — zabawkowe karabiny na porwanie",
                "🔥 Grill master — nadzorowanie grilla w sobotę",
                "🎁 Prezent wspólny — głosujcie co kupić!",
                "🍋 Cytrynówka — Tomcio, doładuj zapasy!",
                "🧩 Zadanie niespodzianka — kto chce wymyślić coś dla Ostrego",
              ]}
            />
          </div>
        </motion.div>

        {/* PREZENT */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-card border border-border rounded-xl p-6 md:p-8 mb-16 text-center"
        >
          <span className="text-4xl mb-4 block">🎁</span>
          <h3 className="text-xl font-bold text-foreground mb-2">Prezent wspólny</h3>
          <p className="text-muted-foreground leading-relaxed max-w-lg mx-auto">
            Filip daje swój prezent osobno (skok ze spadochronem). Ale potrzebujemy <span className="text-primary font-bold">wspólny prezent od ekipy</span>! 
            Spinki? Łycha whisky? Coś do offroadu? Gadżet z kutasem? Głosujcie i dajcie znać na grupie.
            Wręczenie: sobota po północy, w odświętnym klimacie (czyt. najebani).
          </p>
        </motion.div>

        {/* FOOTER */}
        <div className="text-center py-12 border-t border-border">
          <p className="text-muted-foreground text-sm">
            Organizator: <span className="text-primary font-bold">Filip</span> (świadek) · Pytania na grupę
          </p>
          <p className="text-muted-foreground/50 text-xs mt-2">
            Ostry, jeśli to czytasz — zamknij to natychmiast. Nie psuj sobie zabawy. 🙈
          </p>
        </div>
      </main>
    </div>
  );
};

export default Index;
