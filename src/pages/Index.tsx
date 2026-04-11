import HeroSection from "@/components/HeroSection";
import DaySection from "@/components/DaySection";
import TimelineEvent from "@/components/TimelineEvent";
import InfoCard from "@/components/InfoCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
            time="Do ustalenia"
            title="Tajna zbiórka i porwanie Ostrego"
            description="Zbieramy się cicho pod chatą Ostrego. Potrzebnych min. 1, max 3 wspólników, którzy urwą się wcześniej z roboty — bo od razu jedziemy na Escape Forest. Porywamy Ostrego i ładujemy do busa z zawiązanymi oczami."
            emoji="🥷"
            color="pink"
            funFact="Ostry pewnie będzie myślał, że idzie wyrzucić śmieci. Nie idzie."
          />

          <TimelineEvent
            time="~15:30"
            title="Escape Forest — Pabianice"
            description="Scenariusz: POSTAPO. Ostry ląduje w lesie z zawiązanymi oczami, zdejmujemy opaskę i… ma 2 godziny, żeby uciec. Zagadki w lesie, bo Ostry kocha łamigłówki. Idealny prolog — od razu z grubej rury. Reszta ekipy dołącza pod koniec (~17:30)."
            emoji="🌲"
            color="green"
            funFact="📍 ul. Stara 666, Pabianice. Limit 5 osób — kto pierwszy, ten lepszy."
          />

          <TimelineEvent
            time="~17:30"
            title="Załadunek i jazda do Poznania"
            description="Pakujemy się do aut i ruszamy. Ok. 2,5h drogi. Po drodze browary, muzyka i jakieś zadanie/zagadka dla Ostrego — żeby się nie nabzdryngolił za szybko (jest na diecie przed ślubem, mało pije, jak 13 ziomków powie 'da ze mną się nie napijesz' to leży przed Poznaniem)."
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
            className="pl-8 md:pl-12 pb-12"
          >
            <Tabs defaultValue="planA" className="w-full">
              <TabsList className="w-full mb-6">
                <TabsTrigger value="planA" className="flex-1 text-base font-bold">
                  ☀️ Plan A — Skok
                </TabsTrigger>
                <TabsTrigger value="planB" className="flex-1 text-base font-bold">
                  🌧️ Plan B — Grill u Ostrego
                </TabsTrigger>
              </TabsList>

              <TabsContent value="planA">
                <div className="rounded-xl border border-neon-gold/30 bg-neon-gold/5 p-5 md:p-6 space-y-4">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">✈️</span>
                    <span className="font-mono text-sm text-neon-gold opacity-70">Dobra pogoda + trzeźwość</span>
                  </div>
                  <h3 className="text-xl font-bold text-foreground">Tajny zjazd na lotnisko Bednary</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Zamiast jechać do Łodzi, skręcamy na lotnisko pod Poznaniem (~1h jazdy). Ostry orientuje się dopiero jak widzi spadochrony. <span className="text-primary font-bold">SKOK ZE SPADOCHRONEM</span> — to jest mój prezent dla Ostrego jako świadka! 🎁
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Czas jazdy z lotniska do Łodzi jest taki sam jak z Camp Formoza (~2,5h), więc Ostry się nie kapnie, że jedziemy w złą stronę.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Ja też skaczę, bo jak już tam być to czemu nie. <span className="text-primary font-bold">Kto jeszcze chce skoczyć — musi dać znać wcześniej</span> + zaliczka 400 zł (uwaga: może przepaść jeśli pogoda/warunki nie pozwolą!).
                  </p>
                  <p className="text-sm italic text-muted-foreground/60">
                    💡 Po skoku wracamy do Łodzi (~2,5h), wbijamy do Ostrego na ostatniego browarka i pogadanki. Potem się rozchodzimy.
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="planB">
                <div className="rounded-xl border border-neon-blue/30 bg-neon-blue/5 p-5 md:p-6 space-y-4">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">🏠</span>
                    <span className="font-mono text-sm text-neon-blue opacity-70">Zła pogoda / za mocny kac / skoki odwołane</span>
                  </div>
                  <h3 className="text-xl font-bold text-foreground">Grill u Ostrego</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Jeśli pogoda do dupy, jesteśmy za bardzo najebani albo skoki odwołane — jedziemy prosto do Ostrego. Martyna przygotuje karkówkę i zaopatrzenie. Wjeżdżamy na chatę, otwieramy bramę, wchodzimy, siadamy i mamy wyjebane. Klasyk.
                  </p>
                  <p className="text-sm italic text-muted-foreground/60">
                    💡 Na moim kawalerskim dokładnie tak wyglądał finał i to był najlepszy moment. Niby że już go zostawiamy, a po prostu wchodzimy i rozbieramy się i siadamy.
                  </p>
                </div>
              </TabsContent>
            </Tabs>
          </motion.div>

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
