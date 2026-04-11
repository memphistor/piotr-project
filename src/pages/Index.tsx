import HeroSection from "@/components/HeroSection";
import DaySection from "@/components/DaySection";
import TimelineEvent from "@/components/TimelineEvent";
import InfoCard from "@/components/InfoCard";
import { motion } from "framer-motion";
import { useState } from "react";

const Index = () => {
  const [sundayPlan, setSundayPlan] = useState<"A" | "B">("A");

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
            time="Do ustalenia"
            title="Tajna zbiórka i porwanie Ostrego"
            description="Zbieramy się cicho pod chatą Ostrego. Potrzebuję minimum 1 osobę, max 3 wspólników, którzy urwą się wcześniej z roboty. Ten skład jedzie razem ze mną i Ostrym na Escape Forest (max 5 osób na grupę). Jeśli chętnych będzie więcej — coś wymyślę. Porywamy Ostrego i ładujemy do busa z zawiązanymi oczami."
            emoji="🥷"
            color="pink"
            funFact="Ostry pewnie będzie myślał, że idzie wyrzucić śmieci. Nie idzie."
          />

          <TimelineEvent
            time="~15:30"
            title="Escape Forest — Pabianice"
            description="Scenariusz: POSTAPO. Ostry ląduje w lesie z zawiązanymi oczami, zdejmujemy opaskę i… ma 2 godziny, żeby uciec. Zagadki w lesie, bo Ostry kocha łamigłówki. Idealny prolog — od razu z grubej rury."
            emoji="🌲"
            color="green"
            funFact="📍 ul. Stara 666, Pabianice. Max 5 osób na grupę."
          />

          <TimelineEvent
            time="~17:30"
            title="Zbiórka reszty ekipy i jazda do Poznania"
            description="Reszta ekipy, która nie była na Escape Forest, podjeżdża na 17:30 pod adres: ul. Stara 666, Pabianice. Pakujemy się do aut i ruszamy. Ok. 2,5h drogi. Po drodze browary, muzyka i jakieś zadanie/zagadka dla Ostrego — żeby się nie nabzdryngolił za szybko (jest na diecie przed ślubem, mało pije, a jak 13 ziomków powie 'da ze mną się nie napijesz' to leży przed Poznaniem)."
            emoji="🚐"
            color="blue"
            funFact="Z Pabianic do Poznania jest szybciej niż z centrum Łodzi. Kto by pomyślał."
          />

          <TimelineEvent
            time="20:00 – 21:00"
            title="Przyjazd do Camp Formoza"
            description="Rozładunek, zakwaterowanie, ogarnięcie się. Piwko na przywitanie, schowanie żarcia do lodówki, podłączenie głośnika. Sugerowany ubiór: luźna koszula — bo Ostry lubi się elegancko ubrać, a my gramy w Las Vegas."
            emoji="🏕️"
            color="gold"
          />

          <TimelineEvent
            time="21:00 – 00:00"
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
            funFact="Na moim kawalerskim siedzieliśmy z Ostrym do białego rana i klepaliśmy wódkę z gwinta. Historia lubi się powtarzać."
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
            description="Wstajemy kiedy wstajemy, ale najlepiej do 11:00. Śniadanie z pudełek cateringowych (typ Kuchnia Wikinga) — każdy bierze co chce, zjada, pudełko wyrzuca. Zero zmywania, zero gotowania. Chillujemy."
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
            description="500 kulek na osobę w cenie. Dodatkowe kulki można dokupić na miejscu (50 zł / 500 szt). 2.5-3 godziny strzelania, taktyki i wrzasków. Jak będziemy grzeczni — dłużej. Jak nie — krócej. Ostry dostanie prawdopodobnie najwięcej kulek. Bo tak trzeba."
            emoji="🔫"
            color="pink"
            funFact="Taktycznie pijany być nie można. Ale to jest kawalerski, więc… granice są płynne."
          />

          <TimelineEvent
            time="~16:00 – 20:00"
            title="Odpoczynek i wolne pole do popisu"
            description="Wracamy na bazę, odpoczywamy. Czas wolny — rób co chcesz. A kto chce się wykazać — może przygotować zadanie lub atrakcję dla Ostrego. Droga wolna, niespodzianka mile widziana."
            emoji="🎣"
            color="blue"
          />

          <TimelineEvent
            time="20:00 – do oporu"
            title="Grill, prezent i wieczór #2"
            description="Zaczynamy od oficjalnego wręczenia wspólnego prezentu dla Ostrego — to jest otwarcie drugiego wieczoru. Potem grill z obsługą (wymóg Camp Formoza) + nasze mięsiwa: karkówka, kiełbaski, kotlety mielone od żony Filipa. Jak pogoda dobra — ognisko na zewnątrz. Jak zła — impreza w salce. Mamy oba warianty. Kto chce przygotować jakąś atrakcję na wieczór — proszę bardzo!"
            emoji="🔥"
            color="gold"
            funFact="Salkę mamy zarezerwowaną na drugą noc, więc niezależnie od pogody jesteśmy zabezpieczeni."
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
            title="Wymeldowanie z Camp Formoza"
            description="Zbieramy manatki, ładujemy auta. Ostry myśli, że wracamy do Łodzi. Ostry się myli."
            emoji="📦"
            color="green"
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="pl-8 md:pl-12 pb-8"
          >
            <div className="mb-4">
              <p className="text-muted-foreground text-sm mb-3">Decydujemy rano w niedzielę — w zależności od pogody, stanu fizycznego i warunków na lotnisku:</p>
              <div className="flex gap-2">
                <button
                  onClick={() => setSundayPlan("A")}
                  className={`flex-1 py-3 px-4 rounded-lg text-base font-bold transition-all ${
                    sundayPlan === "A"
                      ? "bg-primary text-primary-foreground shadow-lg"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  ☀️ Plan A — Skok ze spadochronem
                </button>
                <button
                  onClick={() => setSundayPlan("B")}
                  className={`flex-1 py-3 px-4 rounded-lg text-base font-bold transition-all ${
                    sundayPlan === "B"
                      ? "bg-primary text-primary-foreground shadow-lg"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  🌧️ Plan B — Grill u Ostrego
                </button>
              </div>
            </div>

            {sundayPlan === "A" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-xl border border-neon-gold/30 bg-neon-gold/5 p-5 md:p-6 space-y-4"
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">✈️</span>
                  <span className="font-mono text-sm text-neon-gold opacity-70">Kiedy: dobra pogoda + jesteśmy trzeźwi rano + lotnisko operuje</span>
                </div>
                <h3 className="text-xl font-bold text-foreground">Tajny zjazd na lotnisko Bednary</h3>
                <div className="space-y-3 text-muted-foreground leading-relaxed">
                  <p>
                    <span className="text-primary font-bold">11:00</span> — Wsiadamy do aut. Ostry myśli, że jedziemy do Łodzi. Zamiast tego skręcamy na lotnisko <span className="font-bold text-foreground">Bednary</span> pod Poznaniem (~1h jazdy). Po drodze pijemy browary jak gdyby nigdy nic.
                  </p>
                  <p>
                    <span className="text-primary font-bold">~12:00</span> — Ostry orientuje się, że to lotnisko, nie Łódź. Widzi spadochrony. <span className="text-primary font-bold">SKOK ZE SPADOCHRONEM W TANDEMIE</span> — to jest mój prezent dla Ostrego jako świadka! 🎁
                  </p>
                  <p>
                    <span className="text-primary font-bold">~13:00–15:00</span> — Skoki (mogą być opóźnienia). Ja też skaczę. <span className="text-foreground font-bold">Kto jeszcze chce skoczyć — musi dać znać wcześniej + zaliczka 400 zł.</span> Uwaga: ta kasa może przepaść, jeśli pogoda/warunki nie pozwolą!
                  </p>
                  <p>
                    <span className="text-primary font-bold">~15:00–15:30</span> — Wsiadamy w auta i jedziemy do Łodzi (~2,5h). Wbijamy do Ostrego na ostatniego browarka i pogadanki. Potem się rozchodzimy.
                  </p>
                </div>
              </motion.div>
            )}

            {sundayPlan === "B" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-xl border border-neon-blue/30 bg-neon-blue/5 p-5 md:p-6 space-y-4"
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">🏠</span>
                  <span className="font-mono text-sm text-neon-blue opacity-70">Kiedy: zła pogoda / za mocny kac / skoki odwołane</span>
                </div>
                <h3 className="text-xl font-bold text-foreground">Grill u Ostrego w Łodzi</h3>
                <div className="space-y-3 text-muted-foreground leading-relaxed">
                  <p>
                    <span className="text-primary font-bold">11:00</span> — Zbieramy się i jedziemy prosto do Łodzi (~2,5h). Ostry myśli, że to koniec i rozejdziemy się pod jego domem. Haha. Nie.
                  </p>
                  <p>
                    <span className="text-primary font-bold">~13:30</span> — Docieramy pod chatę Ostrego. Otwieramy bramę, wchodzimy, rozbieramy się, siadamy i mamy wyjebane. <span className="text-foreground font-bold">Martyna</span> przygotuje karkówkę i zaopatrzenie.
                  </p>
                  <p>
                    <span className="text-primary font-bold">~14:00–17:00</span> — Grillujesz, pijesz browara, opowiadasz historyjki z kawalerskiego. Taki bonus chillout. Potem powolutku się rozchodzimy.
                  </p>
                </div>
                <p className="text-sm italic text-muted-foreground/60">
                  💡 Na moim kawalerskim dokładnie tak wyglądał finał i to był najlepszy moment. Niby że już go zostawiamy, a po prostu wchodzimy i siadamy.
                </p>
              </motion.div>
            )}
          </motion.div>
        </DaySection>

        {/* CAMP FORMOZA W PIGUŁCE */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl font-black text-foreground mb-8 flex items-center gap-3">
            🏕️ Camp Formoza — w pigułce
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            <InfoCard
              title="Miejsce"
              emoji="📍"
              items={[
                "Camp Formoza, okolice Poznania",
                "Miejscowość: Brodowo",
                "Pokoje 2-osobowe, 120 zł / osoba / noc",
                "Salka imprezowa na 2 dni (piątek + sobota)",
              ]}
            />
            <InfoCard
              title="Co jest na miejscu"
              emoji="🎯"
              items={[
                "Salka z piłkarzykami, dartem, bilardem",
                "Paintball — 500 kulek / osobę w cenie, dokupienie 50 zł / 500 szt",
                "Stawy i tereny do spacerów z piwkiem",
                "Ewentualnie kajaki (do sprawdzenia na miejscu)",
                "Grill z obsługą (wymóg Camp Formoza)",
              ]}
            />
            <InfoCard
              title="Noclegi"
              emoji="🛏️"
              items={[
                "Pokoje 2-osobowe — podział ustalamy bliżej",
                "2 noce: piątek → sobota, sobota → niedziela",
                "Wymeldowanie niedziela do ~11:00",
              ]}
            />
            <InfoCard
              title="Zasady"
              emoji="⚠️"
              items={[
                "Grill nie odpalamy sami — obsługa Camp Formoza",
                "Swoje mięso i węgiel możemy dorzucić",
                "Salka do dyspozycji na oba wieczory",
                "Na paintball trzeba być mniej-więcej trzeźwym",
              ]}
            />
          </div>
        </motion.div>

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
                "Zaliczka: 500 zł Blikiem → 505 205 155 (Filip)",
                "Skok ze spadochronem: zaliczka 400 zł (opcja, może przepaść!)",
                "Reszta kosztów — rozliczymy po powrocie",
                "Paliwo dzielimy po jeździe",
                "Każdy bierze 1 butelkę mocnego alkoholu jaki lubi",
              ]}
            />
            <InfoCard
              title="Co zabrać"
              emoji="🎒"
              items={[
                "Kurtka zimowa (maj = może być pizgawica)",
                "Buty i ciuchy do zniszczenia na paintball",
                "Koszula na piątkowy wieczór (Casino Night vibes)",
                "Czołówka i powerbank",
                "1 butelka ulubionego alkoholu",
                "Dobry humor i gotowość na niespodzianki",
              ]}
            />
            <InfoCard
              title="Transport & deklaracje"
              emoji="🚐"
              items={[
                "Bus 9-osobowy (imprezowy wóz) — kto jedzie busem?",
                "Kto jedzie własnym autem?",
                "Kto prowadzi busa w piątek?",
                "Kto nie zdąży do Pabianic na 17:30? (dołącza w Poznaniu)",
                "Niedzielni Szoferzy — kto jest trzeźwy rano na powrót?",
              ]}
            />
            <InfoCard
              title="Role do obsadzenia"
              emoji="🎯"
              items={[
                "🥷 Wspólnicy Porwania — min 1, max 3 (urwać się z roboty + Escape Forest)",
                "🧩 Reżyser Rozrywki w Trasie — zadanie/zagadka dla Ostrego na 2,5h drogi",
                "🎪 Kierownik Zamieszania — gra/zabawa na sobotni wieczór",
                "🎵 DJ Wyjazdu — playlista na cały wyjazd",
                "🧊 Kwatermistrz — lodówka, napoje, logistyka żarcia",
                "🔥 Szef Rusztu — sobotni grill",
                "🍋 Cytrynówka — Tomcio, doładuj zapasy!",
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
            Mój prezent dla Ostrego daję osobno (skok ze spadochronem). Ale potrzebujemy <span className="text-primary font-bold">wspólny prezent od ekipy</span>! 
            Dajcie znać na grupie czy macie pomysł — spinki, łycha whisky, coś do offroadu? Głosujcie.
            Wręczenie: sobota o 20:00, oficjalne otwarcie drugiego wieczoru.
          </p>
        </motion.div>

        {/* FOOTER */}
        <div className="text-center py-12 border-t border-border">
          <p className="text-muted-foreground text-sm">
            Organizator: <span className="text-primary font-bold">Filip</span> (świadek) · Pytania na grupę · Kryptonim: <span className="text-primary font-bold">KNUR</span>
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