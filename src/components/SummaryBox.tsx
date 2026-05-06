const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="mb-5 last:mb-0">
    <h3 className="text-primary font-black uppercase tracking-wider text-sm md:text-base mb-2">
      {title}
    </h3>
    <div className="text-sm md:text-base text-foreground/90 space-y-1.5 leading-relaxed">
      {children}
    </div>
  </div>
);

const Row = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <p>
    <span className="font-bold text-neon-gold">{label}:</span>{" "}
    <span className="text-muted-foreground">{children}</span>
  </p>
);

const SummaryBox = () => {
  return (
    <section className="px-4 pb-8 md:pb-12">
      <div className="max-w-3xl mx-auto">
        <div className="relative rounded-2xl border-2 border-primary/60 bg-card/80 backdrop-blur p-6 md:p-8 shadow-[0_0_40px_-10px_hsl(var(--primary)/0.4)]">
          <div className="absolute -top-3 left-6 px-3 py-1 bg-background border-2 border-primary/60 rounded-full">
            <span className="text-xs font-mono uppercase tracking-widest text-primary font-bold">
              📌 Zbiorcze podsumowanie
            </span>
          </div>

          <p className="text-foreground/90 text-sm md:text-base mb-6 mt-2 leading-relaxed">
            Dobry, podsyłam zbiorcze podsumowanie, żebyście się niczym nie martwili oraz wiedzieli
            o najważniejszych kwestiach i mikrozmianach :D
          </p>

          <div className="mb-6 p-3 rounded-lg bg-neon-pink/10 border border-neon-pink/40">
            <p className="text-sm md:text-base">
              <span className="font-black text-neon-pink uppercase tracking-wider">📍 Adres bazy:</span>{" "}
              <span className="text-foreground font-semibold">
                Dworek Brodowo, ul. Poznańska 14, 63-000 Brodowo
              </span>
            </p>
          </div>

          <Section title="1. Piątek: Porwanie i logistyka">
            <Row label="Ekipa Porywaczy">Ja, Kabza, Banan, Wojtek i Porc.</Row>
            <Row label="Bus">Zgarniamy Kamila spod Netto (Jan Sander) – ma przygotowaną grę na trasę.</Row>
            <Row label="Macierz">Ty też jedziesz busem, widzimy się pod Escape Forest najpóźniej o 17:30.</Row>
            <Row label="Tomasz">Miał jechać busem, ale dotrze indywidualnie, bo jedzie z Wawy.</Row>
          </Section>

          <Section title="2. Przyjazd do bazy (20:00 – 21:00) – możliwy chaos :P">
            <Row label="Ja">Załatwiam papierologię, rozliczenia, odbiór salki, instrukcje i inne głupoty.</Row>
            <p className="font-bold text-neon-gold">Reszta:</p>
            <ul className="list-none space-y-1 pl-4 text-muted-foreground">
              <li className="flex gap-2"><span className="text-primary">▸</span> Zabieracie Ostrego gdzieś (do pokoju?), żeby nic nie widział.</li>
              <li className="flex gap-2"><span className="text-primary">▸</span> Rozładowujecie jedzenie i napoje z busa.</li>
              <li className="flex gap-2"><span className="text-primary">▸</span> Ogar na Las Vegas Night (w tym też oczywiście Ostry XD).</li>
              <li className="flex gap-2"><span className="text-primary">▸</span> Możliwa pomoc krupierowi w rozstawieniu sprzętu (~30 min). Ostry wchodzi do sali o 21:00, jak wszystko będzie gotowe.</li>
            </ul>
          </Section>

          <Section title="3. Budżet i prezent">
            <ul className="list-none space-y-1 text-muted-foreground">
              <li className="flex gap-2"><span className="text-primary">▸</span> Jedziemy w 12 osób. Ze wspólnej puli kupiłem jednak tylko szlafrok (rajd odpuszczony – wysoki koszt).</li>
              <li className="flex gap-2"><span className="text-primary">▸</span> Nieobecni dają prezenty indywidualnie (Adi i Kitvon).</li>
              <li className="flex gap-2"><span className="text-primary">▸</span> Z powodu mniejszej liczby osób i pewnych zależności trochę przekroczymy budżet 1k :( – po wszystkim dam znać.</li>
            </ul>
          </Section>

          <Section title="4. Jedzenie i alkohol">
            <Row label="Jedzenie">Zabezpieczone (Kuchnia Wikinga + Grill + Inne). Wystarczy na cały wyjazd, nic nie dokupujcie.</Row>
            <Row label="Napoje">Woda, cola, sprite (też Zero), piwo zwykłe, piwo 0% i cytrynówka.</Row>
            <Row label="Mocny alkohol (BYOB)">Każdy bierze to, co sam pije.</Row>
            <div className="mt-2 p-3 rounded-lg bg-neon-gold/10 border border-neon-gold/40">
              <p className="text-sm">
                <span className="font-black text-neon-gold uppercase">⚠️ Ważne:</span>{" "}
                <span className="text-foreground">
                  Na miejscu jest bardzo mała lodówka. Kto ma lodówkę turystyczną podłączaną do prądu?
                  Jeśli ktoś ma — prośba o info na priv!
                </span>
              </p>
            </div>
          </Section>

          <Section title="5. Plan na weekend">
            <Row label="Sobota">13:00 Paintball, 20:00 Grill + Prezent. Reszta dnia to spontan.</Row>
            <Row label="Niedziela">
              Plan A to skok spadochronowy Ostrego (pogoda na razie zapowiada się git).
              Plan B, przypominam, to powrót do Łodzi na after i grilla u Ostrego.
            </Row>
            <Row label="Powroty">Kto jak wraca od Ostrego do siebie to się ogarnie po powrocie :)</Row>
          </Section>

          <p className="text-sm md:text-base text-foreground/90 mt-6 pt-4 border-t border-border">
            Dajcie znać, jeśli są pytania! :) <span className="text-neon-pink font-bold">Pozdro!!! :D</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default SummaryBox;
