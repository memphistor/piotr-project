import { lazy, Suspense, useState } from "react";
import HeroSection from "@/components/HeroSection";
import SummaryBox from "@/components/SummaryBox";

const DaySection = lazy(() => import("@/components/DaySection"));
const TimelineEvent = lazy(() => import("@/components/TimelineEvent"));
const InfoCard = lazy(() => import("@/components/InfoCard"));

const Index = () => {
  const [sundayPlan, setSundayPlan] = useState<"A" | "B">("A");

  return (
    <div className="min-h-screen bg-background text-foreground">
      <HeroSection />
      <SummaryBox />

      <Suspense fallback={<div className="max-w-3xl mx-auto px-4 py-8 text-center text-muted-foreground">Ładowanie...</div>}>
        <main id="plan" className="max-w-3xl mx-auto px-4 py-8 md:py-12">
          {/* PIĄTEK */}
          <DaySection
            day="PIĄTEK — PORWANIE"
            date="8 maja 2026"
            subtitle="Ostry nie wie, co go czeka. My wiemy. I to jest piękne."
            emoji="🎭"
          >
            <TimelineEvent
              time="Godzina do ustalenia"
              title="Tajna zbiórka i porwanie Ostrego"
              description="Zbieramy się cicho pod chatą Ostrego. Potrzebuję minimum 1 osobę, max 3 wspólników, którzy urwą się wcześniej z roboty. Ten skład jedzie razem ze mną i Ostrym na Escape Forest (max 5 osób na grupę). Jeśli chętnych będzie więcej — coś wymyślę. Porywamy Ostrego i ładujemy do busa z zawiązanymi oczami."
              emoji="🥷"
              color="pink"
              funFact="Tajnie wbijamy na chatę i go porywamy. Zero ostrzeżeń, zero szans na ucieczkę."
            />

            <TimelineEvent
              time="~15:30"
              title="Escape Forest — Pabianice"
              description="Scenariusz: POSTAPO. Ostry ląduje w lesie z zawiązanymi oczami, zdejmujemy opaskę i… mamy razem 2 godziny na ucieczkę! Zagadki w lesie, bo Ostry kocha łamigłówki. Idealny prolog — od razu z grubej rury."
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
              funFact="Musimy ruszyć dość punktualnie, żeby na 20:00 być na miejscu. Zero spóźnień!"
            />

            <TimelineEvent
              time="20:00 – 21:00"
              title="Przyjazd do Camp Formoza"
              description="Rozładunek, zakwaterowanie, ogarnięcie się. Piwko na przywitanie, schowanie żarcia do lodówki, podłączenie głośnika. Sugerowany ubiór na wieczór: luźna koszula."
              emoji="🏕️"
              color="gold"
            />

            <TimelineEvent
              time="21:00 – 00:00"
              title="🎰 LAS VEGAS BABY! — Blackjack z krupierem"
              description="Świecący napis Las Vegas, profesjonalny krupier, żetony, stół do blackjacka — odpalamy łychę, wódeczkę, cytrynóweczkę i jazda! Krupier jest z nami 3 godziny. Do tego piłkarzyki, dart, bilard. Kto nie gra w karty — gra w coś innego. Kto nie gra w nic — pije."
              emoji="🃏"
              color="gold"
              funFact="Można zorganizować jakiś turniej — losowe pary, losowa gra. Kto ma pomysł, niech daje znać."
            />

            <TimelineEvent
              time="00:00 → ..."
              title="Krupier się zmywa, impreza zostaje"
              description="Od północy to już freestyle. Muzyka głośniej, wódka częściej. Salkę mamy na dwa dni, więc nawet jak skończymy o 6:00 — idziemy spać na spokojnie. Nikt nas nie goni."
              emoji="🌙"
              color="pink"
              funFact="Co się wydarzy w Las Vegas, zostaje w Las Vegas. 🤫"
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
              description="Paintball jest ~1.2 km od bazy, więc idziemy pieszo. Buty do zniszczenia obowiązkowe. Ubrania, których nie żal. Na paintball trzeba być trzeźwym (tak mówi regulamin)."
              emoji="🥾"
              color="green"
            />

            <TimelineEvent
              time="13:00 – ~16:00"
              title="PAINTBALL! 🎯"
              description="500 kulek na osobę w cenie. Dodatkowe kulki można dokupić na miejscu (50 zł / 500 szt). 2.5-3 godziny strzelania, taktyki i wrzasków. Jak będziemy grzeczni — dłużej. Jak nie — krócej. Ostry dostanie prawdopodobnie najwięcej kulek. Bo tak trzeba."
              emoji="🔫"
              color="pink"
            />

            <TimelineEvent
              time="~16:00 – 20:00"
              title="Odpoczynek i czas wolny"
              description="Wracamy na bazę, odpoczywamy. Rób co chcesz — spacer nad stawy z piwkiem, drzemka, bajlandy. Dobry moment na przygotowanie jakichś flanek albo atrakcji dla Ostrego. Kto chce się wykazać — droga wolna, niespodzianka mile widziana."
              emoji="🎣"
              color="blue"
            />

            <TimelineEvent
              time="20:00 – do oporu"
              title="Grill, prezent i wieczór #2"
              description="Zaczynamy od oficjalnego wręczenia wspólnego prezentu dla Ostrego — to jest otwarcie drugiego wieczoru. Potem grill — dostajemy od Camp Formoza grill i węgiel + nasze mięsiwa. Jak pogoda dobra — ognisko na zewnątrz. Jak zła — impreza w salce. Mamy oba warianty. Kto chce przygotować jakąś atrakcję na wieczór — proszę bardzo!"
              emoji="🔥"
              color="gold"
              funFact="Pogoda nas nie zatrzyma — salka jest nasza na oba wieczory, a na zewnątrz mamy ognisko i grill."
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

            <div className="pl-8 md:pl-12 pb-8">
              <div className="mb-4">
                <p className="text-muted-foreground text-sm mb-3">Decydujemy rano w niedzielę. Jeśli jesteśmy w stanie jechać na lotnisko i pogoda dopisze — Plan A. Jeśli zdecydujemy, że wracamy do Łodzi (np. ciężki stan) — Plan B:</p>
                <div className="flex gap-2">
                  <button
                    onClick={() => setSundayPlan("A")}
                    className={`flex-1 py-3 px-4 rounded-lg text-base font-bold transition-all ${
                      sundayPlan === "A"
                        ? "bg-primary text-primary-foreground shadow-lg"
                        : "bg-muted text-muted-foreground hover:bg-muted/80"
                    }`}
                  >
                    ☀️ Plan A — Skok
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
                <div className="rounded-xl border border-neon-gold/30 bg-neon-gold/5 p-5 md:p-6 space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">✈️</span>
                    <span className="font-mono text-sm text-neon-gold opacity-70">Jedziemy na lotnisko zamiast do Łodzi</span>
                  </div>
                  <h3 className="text-xl font-bold text-foreground">Tajny zjazd na lotnisko Bednary</h3>
                  <div className="space-y-3 text-muted-foreground leading-relaxed">
                    <p>
                      <span className="text-primary font-bold">11:00</span> — Wsiadamy do aut. Ostry myśli, że jedziemy do Łodzi. Zamiast tego skręcamy na lotnisko <span className="font-bold text-foreground">Bednary</span> pod Poznaniem (~1h jazdy).
                    </p>
                    <p>
                      <span className="text-primary font-bold">~12:00</span> — Ostry orientuje się, że to lotnisko, nie Łódź. Widzi spadochrony. <span className="text-primary font-bold">SKOK ZE SPADOCHRONEM W TANDEMIE</span> — to jest mój prezent dla Ostrego od świadka! 🎁
                    </p>
                    <p>
                      <span className="text-primary font-bold">~13:00–15:00</span> — Skoki (mogą być opóźnienia). Ja też skaczę. <span className="text-foreground font-bold">Kto jeszcze chce skoczyć — musi dać znać wcześniej + zaliczka 400 zł.</span> Uwaga: ta kasa może przepaść jeśli zdecydujemy że jednak wracamy do Łodzi!
                    </p>
                    <p>
                      <span className="text-primary font-bold">~15:00–15:30</span> — Wsiadamy w auta i jedziemy do Łodzi (~2,5h). Wbijamy do Ostrego na ostatniego browarka i pogadanki. Potem się rozchodzimy.
                    </p>
                  </div>
                </div>
              )}

              {sundayPlan === "B" && (
                <div className="rounded-xl border border-neon-blue/30 bg-neon-blue/5 p-5 md:p-6 space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">🏠</span>
                    <span className="font-mono text-sm text-neon-blue opacity-70">Jedziemy prosto do Łodzi</span>
                  </div>
                  <h3 className="text-xl font-bold text-foreground">Grill u Ostrego w Łodzi</h3>
                  <div className="space-y-3 text-muted-foreground leading-relaxed">
                    <p>
                      <span className="text-primary font-bold">11:00</span> — Zbieramy się i jedziemy prosto do Łodzi (~2,5h). Ostry myśli, że to koniec i rozejdziemy się pod jego domem. Haha. Nie.
                    </p>
                    <p>
                      <span className="text-primary font-bold">~13:30</span> — Docieramy pod chatę Ostrego. Otwieramy bramę, wchodzimy, siadamy i mamy wyjebane. <span className="text-foreground font-bold">Martyna</span> przygotuje karkówkę i zaopatrzenie.
                    </p>
                    <p>
                      <span className="text-primary font-bold">~14:00–17:00</span> — Grillujesz, pijesz browara, opowiadasz historyjki z kawalerskiego. Taki bonus chillout. Potem powolutku się rozchodzimy.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </DaySection>

          {/* CAMP FORMOZA W PIGUŁCE */}
          <div className="mb-16">
            <h2 className="text-3xl font-black text-foreground mb-8 flex items-center gap-3">
              🏕️ Camp Formoza — w pigułce
            </h2>
            <div className="rounded-xl border border-border bg-card p-6 md:p-8 space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <h4 className="text-primary font-bold mb-2 flex items-center gap-2">📍 Lokalizacja</h4>
                  <ul className="space-y-1 text-muted-foreground text-sm">
                    <li>▸ Camp Formoza, Brodowo (okolice Poznania)</li>
                    <li>▸ Pokoje 2-osobowe, 120 zł / osoba / noc</li>
                    <li>▸ 2 noce: piątek → niedziela, wymeldowanie ~11:00</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-primary font-bold mb-2 flex items-center gap-2">🎯 Co jest na miejscu</h4>
                  <ul className="space-y-1 text-muted-foreground text-sm">
                    <li>▸ Salka imprezowa na 2 dni (piłkarzyki, dart, bilard)</li>
                    <li>▸ Paintball — 500 kulek/os w cenie, dokup 50 zł/500 szt</li>
                    <li>▸ Grill + węgiel (bez obsługi — sami grillujemy)</li>
                    <li>▸ Stawy na spacerki z piwkiem, ewentualnie kajaki</li>
                  </ul>
                </div>
              </div>
              <div className="border-t border-border pt-4">
                <h4 className="text-primary font-bold mb-2 flex items-center gap-2">⚠️ Zasady</h4>
                <ul className="space-y-1 text-muted-foreground text-sm">
                  <li>▸ Na paintball trzeba być trzeźwym (tak mówi regulamin)</li>
                  <li>▸ Podział pokojów ustalcie sobie sami między sobą</li>
                  <li>▸ Salka do dyspozycji na oba wieczory</li>
                </ul>
              </div>
            </div>
          </div>

          {/* SEKCJE INFO */}
          <div className="mb-16">
            <h2 className="text-3xl font-black text-foreground mb-8 flex items-center gap-3">
              📋 Co trzeba wiedzieć
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              <InfoCard
                title="Kasa"
                emoji="💰"
                items={[
                  "Zaliczka: 500 zł Blikiem → 505 205 155 (Filip)",
                  "Skok ze spadochronem: zaliczka 400 zł (opcja, może przepaść jeśli zdecydujemy że wracamy do Łodzi!)",
                  "Reszta kosztów — rozliczymy po powrocie",
                  "Paliwo dzielimy po jeździe",
                  "Każdy bierze ze sobą taki mocny alkohol jaki lubi",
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
                ]}
              />
              <InfoCard
                title="Transport & deklaracje"
                emoji="🚐"
                items={[
                  "Bus 7-9 osobowy (imprezowy wóz) — kto jedzie busem?",
                  "Kto jedzie własnym autem?",
                  <span className="line-through opacity-60">Kto prowadzi busa w piątek?</span>,
                  "Kto nie zdąży do Pabianic na 17:30? (dołącza pod Poznaniem)",
                  <span className="line-through opacity-60">Niedzielni Szoferzy — kto jest trzeźwy rano na powrót?</span>,
                ]}
              />
              <InfoCard
                title="Role do obsadzenia"
                emoji="🎯"
                items={[
                  <span className="line-through opacity-60">🥷 Wspólnicy Porwania — min 1, max 3 (urwać się z roboty + Escape Forest)</span>,
                  <span className="line-through opacity-60">🧩 Reżyser Rozrywki w Trasie — zadanie/zagadka dla Ostrego na 2,5h drogi</span>,
                  "🎪 Kierownik Zamieszania — gra/zabawa na sobotni wieczór",
                  <span className="line-through opacity-60">🎵 DJ Wyjazdu — playlista na cały wyjazd</span>,
                  "🧊 Kwatermistrz — lodówka, napoje, logistyka żarcia",
                  "🔥 Szef Rusztu — sobotni grill",
                  <span className="line-through opacity-60">🍋 Cytrynówka — zapas na wyjazd</span>,
                ]}
              />
            </div>
          </div>

          {/* PREZENT */}
          <div className="bg-card border border-border rounded-xl p-6 md:p-8 mb-16 text-center">
            <span className="text-4xl mb-4 block">🎁</span>
            <h3 className="text-xl font-bold text-foreground mb-2">Prezent wspólny — ustalony! ✅</h3>
            <p className="text-muted-foreground leading-relaxed max-w-lg mx-auto">
              Mój prezent dla Ostrego od świadka daję osobno (skok ze spadochronem). <span className="text-primary font-bold">Wspólny prezent od ekipy</span> jest już ustalony:
              {" "}<span className="text-foreground font-bold">rajd off-road</span> + <span className="text-foreground font-bold">szlafrok z haftem „Pan Świnia”</span>. 🐷🚙
              {" "}Wręczamy uroczyście w sobotę o 20:00.
            </p>
          </div>

          {/* OBSADZONE ROLE */}
          <div className="mb-16">
            <h2 className="text-3xl font-black text-foreground mb-8 flex items-center gap-3">
              ✅ Obsadzone role i zadania
            </h2>
            <div className="rounded-xl border border-neon-green/30 bg-neon-green/5 p-6 md:p-8">
              <ul className="space-y-3">
                {[
                  { role: "🍋 Cytrynówka", person: "Kabza" },
                  { role: "🥷 Porwanie Ostrego", person: "Filip, Kabza, Wojtek, Banan" },
                  { role: "🚗 Przejazd własnym autem", person: "Adam (zabiera: Pietruch)" },
                  { role: "🚐 Kierowca busa (tam i z powrotem)", person: "Wojtek / Banan" },
                  { role: "🌲 Escape Forest", person: "Kabza, Wojtek, Banan, Filip" },
                  { role: "🎵 DJ Wyjazdu", person: "Macierz" },
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-foreground">
                    <span className="text-sm font-bold min-w-[200px] md:min-w-[260px]">{item.role}</span>
                    <span className="text-neon-green font-bold">→</span>
                    <span className="text-muted-foreground">{item.person}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* CO JESZCZE DO USTALENIA */}
          <div className="mb-16">
            <h2 className="text-3xl font-black text-foreground mb-8 flex items-center gap-3">
              ❓ Co jeszcze musimy ustalić
            </h2>
            <div className="rounded-xl border border-neon-gold/30 bg-neon-gold/5 p-6 md:p-8 space-y-4">
              {[
                { emoji: "💰", title: "Zaliczka 500 zł", desc: "Część osób jeszcze nie wpłaciła — szczegóły w sekcji 'Podsumowanie wpłat' niżej. Blik → 505 205 155 (Filip)" },
                { emoji: "🪂", title: "Skok ze spadochronem", desc: "Kto chce skoczyć? Daj znać + zaliczka 400 zł (może przepaść!)" },
                { emoji: "🎪", title: "Kierownik Zamieszania", desc: "Kto ogarnie jakąś grę/zabawę na sobotni wieczór?" },
                
                { emoji: "🧊", title: "Kwatermistrz", desc: "Kto pilnuje lodówki, napojów i logistyki żarcia?" },
                { emoji: "🔥", title: "Szef Rusztu", desc: "Kto ogarnia sobotni grill (mięso, obsługa)?" },
                
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="text-xl mt-0.5">{item.emoji}</span>
                  <div>
                    <h4 className="text-foreground font-bold text-sm">{item.title}</h4>
                    <p className="text-muted-foreground text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* PODSUMOWANIE WPŁAT */}
          <div className="mb-16">
            <h2 className="text-3xl font-black text-foreground mb-8 flex items-center gap-3">
              💰 Podsumowanie wpłat (zaliczka 500 zł)
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="rounded-xl border border-neon-green/30 bg-neon-green/5 p-6">
                <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                  ✅ Wpłacili
                </h3>
                <ul className="space-y-2">
                  {["Filip", "Rusek", "Kabza", "Wojtek", "Macierz", "Pietruch", "Adaś", "Porcu", "Banan", "Tomasz", "Kamil"].map((name) => (
                    <li key={name} className="flex items-center gap-2 text-foreground">
                      <span className="text-neon-green">▸</span>
                      <span className="font-bold">{name}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-6">
                <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                  ⏳ Brakuje wpłaty
                </h3>
                <ul className="space-y-2">
                  {["Artur"].map((name) => (
                    <li key={name} className="flex items-center gap-2 text-foreground">
                      <span className="text-destructive">▸</span>
                      <span className="font-bold">{name}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-muted-foreground text-sm mt-4">
                  Blik → <span className="text-primary font-bold">505 205 155</span> (Filip)
                </p>
              </div>
            </div>
          </div>

        </main>
      </Suspense>
    </div>
  );
};

export default Index;
