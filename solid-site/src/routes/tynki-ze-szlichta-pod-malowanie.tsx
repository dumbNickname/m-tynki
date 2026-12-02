import { For } from "solid-js";
import { keepCodes } from "~/utils/nowrap";
import Layout from "~/components/Layout";
import SeoHead from "~/components/SeoHead";
import PageHeader from "~/components/PageHeader";
import PostCard from "~/components/PostCard";
import NavLink from "~/components/NavLink";
import VideoClip from "~/components/VideoClip";
import WallSection from "~/components/WallSection";
import videos from "~/data/videos.json";
import site from "~/data/site.json";
import { opinieLabel } from "~/utils/plural";
import { galleryAlts, toMedium, toThumb } from "~/utils/images";
import posts from "~/data/posts.json";
import navigation from "~/data/navigation.json";
import styles from "./tynki-ze-szlichta-pod-malowanie.module.css";
import realizacjeStyles from "./realizacje/index.module.css";

const video = videos.tynkiGipsowe;

const featuredSlugs = ["tynkowanie-maszynowe-krok-po-kroku", "tynki-ze-szlichta-pod-malowanie-wroclaw", "tynkowanie-w-domu-jednorodzinnym"];
const featuredPosts = posts.filter((p) => featuredSlugs.includes(p.slug));
const categoryLabels: Record<string, string> = {};
navigation.categories.forEach((c) => { categoryLabels[c.slug] = c.label; });

// Site photo beside the long text blocks: a fixed crop so it never outgrows the text.
function Photo(props: { src: string; caption: string; width: number; height: number; wide?: boolean; position?: string }) {
  return (
    <figure class={`${styles.photo} ${props.wide ? styles.photoWide : ""}`}>
      <div class={`${styles.photoFrame} reveal-wipe`}>
        <img
          src={props.src}
          srcset={`${toThumb(props.src)} 400w, ${toMedium(props.src)} 800w, ${props.src} ${props.width}w`}
          sizes="(max-width: 768px) 46vw, 380px"
          alt={galleryAlts[props.src] ?? props.caption}
          width={props.width}
          height={props.height}
          loading="lazy"
          decoding="async"
          style={props.position ? { "object-position": props.position } : undefined}
        />
      </div>
      <figcaption>{props.caption}</figcaption>
    </figure>
  );
}

const benefits = [
  { icon: "M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16z M12 9v4l2.5 2 M9.5 2h5", title: "Oszczędność czasu", description: "Tam, gdzie gładź nie jest potrzebna, odpada cały etap jej nakładania, schnięcia i szlifowania — to nawet kilka dni mniej." },
  { icon: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z", title: "Gładka powierzchnia tynku", description: "Szlichta z gładziolitem wygładza tynk na etapie tynkowania — ściana jest wyraźnie gładsza niż po zwykłym zatarciu. Płaskość odbieramy według normy dla tynków gipsowych (PN-B-10110)." },
  { icon: "M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16z M14.5 9.5c-.5-.9-1.4-1.3-2.5-1.3-1.5 0-2.5.8-2.5 1.9 0 2.6 5 1.4 5 4 0 1.1-1 1.9-2.5 1.9-1.1 0-2.1-.5-2.6-1.4 M12 6.8v1.4 M12 15.8v1.4", title: "Oszczędność kosztów", description: "W typowych pomieszczeniach malowanych jasną, matową farbą zwykle nie trzeba płacić za osobną gładź — mniej materiału i robocizny." },
  { icon: "M4 4h13v5H4z M17 6.5h3v5.5h-8v3 M10.5 15h3v6h-3z", title: "Pod malowanie", description: "Po wyschnięciu ścianę gruntuje się i maluje. Przy oświetleniu wzdłuż ścian, farbach z połyskiem lub ciemnych kolorach doradzamy gładź — robimy ją przy malowaniu." },
  { icon: "M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z M8.5 12l2.5 2.5 4.5-5", title: "Trwałość", description: "Tynk ze szlichtą tworzy jednolitą, mocną warstwę, odporną na pęknięcia i uszkodzenia mechaniczne." },
  { icon: "M4 4h7v7H4z M13 4h7v7h-7z M4 13h7v7H4z M13 13h7v7h-7z", title: "Uniwersalność", description: "Nadaje się do zastosowania na ścianach i sufitach, w budynkach mieszkalnych oraz użytkowych." },
];

const faqs = [
  {
    question: "Ile kosztuje tynk ze szlichtą wygładzającą?",
    answer: "Koszt tynku ze szlichtą wygładzającą zależy od wielkości powierzchni, stanu podłoża oraz lokalizacji inwestycji. Zapraszamy do kontaktu telefonicznego w celu uzyskania bezpłatnej wyceny — każde zlecenie wyceniamy indywidualnie.",
  },
  {
    question: "Ile kosztuje tynkowanie maszynowe we Wrocławiu?",
    answer: "Cena tynków maszynowych zależy od wielu czynników: powierzchni do otynkowania, stanu ścian, rodzaju materiału oraz zakresu prac wykończeniowych. Ceny rynkowe zmieniają się dynamicznie, dlatego każde zlecenie wyceniamy indywidualnie. Zadzwoń po bezpłatną wycenę — podamy aktualną cenę dopasowaną do Twojej inwestycji.",
  },
  {
    question: "Jak długo schnie tynk ze szlichtą?",
    answer: "Czas schnięcia zależy od grubości warstwy, temperatury i wilgotności w pomieszczeniu. Orientacyjnie przyjmuje się około jednego dnia na każdy milimetr grubości tynku. Zazwyczaj tynk ze szlichtą jest gotowy do malowania po ok. 2–4 tygodniach.",
  },
  {
    question: "Czy tynk ze szlichtą nadaje się od razu pod malowanie?",
    answer: "W typowych pomieszczeniach — tak, i to główna zaleta naszej metody. Po wyschnięciu i zagruntowaniu ścianę maluje się jasną, matową farbą bez osobnej gładzi. To jednak nadal tynk, a nie gładź: odbiera się go według normy dla tynków gipsowych (PN-B-10110), a nie według wymagań stawianych gładzi. Jeśli planujesz oświetlenie padające wzdłuż ścian (listwy LED, kinkiety, oprawy liniowe przy suficie), farbę z połyskiem albo ciemne kolory, doradzimy gładź — wykonujemy ją jako osobny etap, przy malowaniu.",
  },
  {
    question: "Czy po tynku gipsowym trzeba robić gładź?",
    answer: "Po standardowym tynku gipsowym zwykle tak — przed malowaniem nakłada się jeszcze warstwę gładzi. W naszej metodzie tynk wykańczamy szlichtą z gładziolitem, dzięki czemu w typowych pomieszczeniach osobna gładź zwykle nie jest potrzebna i po wyschnięciu ścianę można gruntować i malować. Wyjątkiem są ściany oświetlane światłem bocznym, farby z połyskiem i ciemne kolory — tam doradzamy gładź.",
  },
  {
    question: "Czy szlichta to to samo co wylewka?",
    answer: "Nie w naszym przypadku. Słowem „szlichta” często nazywa się wylewkę podłogową (jastrych), ale my wykonujemy szlichtę ścienną — ostatnią, cienką warstwę wygładzającą tynk gipsowy na ścianach i sufitach.",
  },
  {
    question: "Co oznacza tynk „na gładko” albo „na gotowo”?",
    answer: "Tak potocznie nazywa się tynk wykończony na tyle gładko, że w typowych pomieszczeniach można go malować bez dodatkowej warstwy gładzi. U nas to tynk gipsowy nakładany maszynowo i wykańczany szlichtą z gładziolitem. Nie jest to jednak gładź — tam, gdzie potrzebna jest najwyższa gładkość (np. pod światło boczne), dokładamy gładź przy malowaniu.",
  },
  {
    question: "Na jakich powierzchniach można stosować tynk ze szlichtą?",
    answer: "Tynk ze szlichtą wygładzającą można stosować na ścianach i sufitach z cegły, betonu, pustaków oraz bloków silikatowych. Sprawdza się zarówno w domach jednorodzinnych, mieszkaniach, jak i obiektach użytkowych.",
  },
  {
    question: "Czym różni się tynk gipsowy od gładzi gipsowej?",
    answer: "Tynk gipsowy to warstwa wyrównująca nakładana na surową ścianę, a gładź to cienka warstwa wykończeniowa. Dzięki wykończeniu szlichtą wygładzającą nasz tynk gipsowy w typowych pomieszczeniach często wystarcza pod malowanie bez osobnej gładzi. Gładź daje jednak wyższą klasę gładkości — doradzamy ją pod oświetlenie wzdłuż ścian, farby z połyskiem i ciemne kolory.",
  },
  {
    question: "Czy tynk gipsowy nadaje się do łazienki i kuchni?",
    answer: "W pomieszczeniach okresowo wilgotnych tynk gipsowy bywa stosowany, ale w strefach narażonych na bezpośredni kontakt z wodą lepiej sprawdzają się tynki bardziej odporne na wilgoć. Dobór rozwiązania ustalamy dla konkretnego wnętrza.",
  },
  {
    question: "Czym różni się tynkowanie ze szlichtą od zwykłego tynkowania?",
    answer: "Po zwykłym tynkowaniu zwykle trzeba nałożyć osobną warstwę gładzi przed malowaniem. W naszej metodzie tynk wykańczamy szlichtą wygładzającą, dzięki czemu ściana jest gładka i w typowych pomieszczeniach zwykle można ją malować bez dodatkowej gładzi.",
  },
  {
    question: "Jaki jest czas realizacji tynkowania?",
    answer: "Czas realizacji zależy od powierzchni do otynkowania. Dla domu jednorodzinnego o powierzchni ok. 500–800 m² prace trwają zazwyczaj od 7 do 25 dni roboczych. Dokładny termin ustalamy indywidualnie po zapoznaniu się z zakresem prac.",
  },
  {
    question: "Czy wycena tynków jest bezpłatna?",
    answer: "Tak — wycena jest zawsze bezpłatna i niezobowiązująca. Po kontakcie telefonicznym ustalamy szczegóły inwestycji i przedstawiamy indywidualną ofertę. Obsługujemy Wrocław i okolice.",
  },
  {
    question: "Czy trzeba gruntować ściany przed tynkiem maszynowym?",
    answer: "Przygotowanie podłoża dobieramy do rodzaju ściany — chłonne i nierównomiernie nasiąkliwe podłoża zwykle wymagają zagruntowania, aby tynk dobrze się związał i równo wysychał.",
  },
  {
    question: "Czym jest gładź natryskowa i kiedy jest potrzebna?",
    answer: "Gładź natryskowa to metoda wygładzania ścian agregatem — stosowana gdy podłoże wymaga dodatkowej warstwy wyrównującej. Nasze tynki gipsowe ze szlichtą wygładzającą w typowych pomieszczeniach często eliminują potrzebę osobnej gładzi, ale przy oświetleniu wzdłuż ścian, farbach z połyskiem, ciemnych kolorach lub gdy zależy Ci na najwyższej gładkości doradzamy gładź jako osobny etap, wykonywany przy malowaniu.",
  },
];

export default function TynkiService() {
  return (
    <Layout>
      <SeoHead
        title="Tynki maszynowe gipsowe Wrocław — ze szlichtą, pod malowanie"
        rawTitle
        canonical="/tynki-ze-szlichta-pod-malowanie"
        description={`Tynki maszynowe gipsowe we Wrocławiu, wykańczane szlichtą: w typowych pomieszczeniach malujesz bez gładzi. Zobacz film z budowy. Wycena: ${site.phone.replace(/^\+48\s*/, "")}.`}
        ogImage="images/uploads/2023/08/tynki-ze-szlichta-pod-malowanie.jpg"
        dateModified="2026-11-06T08:00:00+00:00"
        breadcrumbs={[
          { name: "Strona Główna", href: "/" },
          { name: "Tynki ze szlichtą pod malowanie" },
        ]}
        faq={faqs}
        service={{ name: "Tynki maszynowe gipsowe ze szlichtą wygładzającą pod malowanie" }}
        video={{
          name: video.name,
          description: video.description,
          thumbnailUrl: video.poster,
          contentUrl: video.src,
          uploadDate: video.uploadDate,
          duration: video.duration,
        }}
      />

      <PageHeader
        title="Tynki maszynowe ze szlichtą pod malowanie — Wrocław"
        breadcrumbs={[{ label: "Strona Główna", href: "/" }, { label: "Tynki ze szlichtą pod malowanie" }]}
      />

      <section class="section" id="szlichta">
        <div class={`container ${styles.grid}`}>
          <div class={styles.text1}>
            <h2 class={styles.sectionTitle}>Tynk gipsowy pod malowanie — zwykle bez osobnej gładzi</h2>
            <div class={styles.divider} />
            <p>
              Nasza firma posiada w swojej ofercie coś, co wyróżnia ją na tle innych firm zajmujących się tynkowaniem. Oferowane przez nas tynki gipsowe są wykańczane szlichtą z Gładziolitem wygładzającym, która nadaje gładkość tynkowanej ścianie. Dzięki Gładziolitowi ściany i sufity są gładkie już po tynkowaniu, a po wyschnięciu i zagruntowaniu w typowych pomieszczeniach można przejść do malowania.
            </p>
            <p>
              Dlatego nasz tynk nazywa się często tynkiem „na gładko” lub „na gotowo”: w typowych pomieszczeniach po wyschnięciu zwykle nie trzeba już robić gładzi na tynku gipsowym. Odpada cały etap prac, co oznacza oszczędność czasu i pieniędzy. Gdzie gładź jednak warto zrobić — piszemy <a href="#gladz-natryskowa">niżej</a>.
            </p>
            <p>
              Na terenie Wrocławia, gdzie znajduje się siedziba naszej firmy, a także w okolicach, wykonujemy tynki maszynowe gipsowe z Gładziolitem wygładzającym. Na naszym profilu w Google mamy <a href={site.googleReviewsListUrl} target="_blank" rel="noopener noreferrer">{site.googleReviewCount} {opinieLabel(site.googleReviewCount)} ze średnią {site.googleRating}/5</a> — klienci najczęściej chwalą równe, gładkie ściany gotowe pod malowanie, dotrzymane terminy i porządek po zakończeniu prac.
            </p>
          </div>

          <div class={`${styles.imageWrap} ${styles.img1} reveal-wipe`}>
            <img
              src="images/uploads/2023/08/tynki-ze-szlichta-pod-malowanie.jpg"
              srcset="images/thumbs/uploads/2023/08/tynki-ze-szlichta-pod-malowanie.jpg 400w, images/medium/uploads/2023/08/tynki-ze-szlichta-pod-malowanie.jpg 800w, images/uploads/2023/08/tynki-ze-szlichta-pod-malowanie.jpg 1125w"
              sizes="(max-width: 768px) 92vw, 440px"
              alt="Tynki ze szlichtą pod malowanie Wrocław"
              width="1125"
              height="2000"
            />
          </div>

          <div class={styles.szlichta}>
            <h2 class={styles.sectionTitle}>Czym jest szlichta ścienna z gładziolitem?</h2>
            <div class={styles.divider} />
            <p>
              Szlichta z Gładziolitem wygładzającym jest niczym innym jak ostatnią warstwą nakładanego tynku. Można powiedzieć, że jest to warstwa dodatkowa, która nadaje gładkości ścianie, dzięki czemu w typowych pomieszczeniach po wyschnięciu można przejść do gruntowania i malowania. Wymaga to dodatkowej pracy, ale efekt widać gołym okiem — najlepiej porównać go na żywo na naszej budowie.
            </p>
            <p>
              Uwaga na nazewnictwo: słowem „szlichta” często określa się też wylewkę podłogową (jastrych). U nas chodzi wyłącznie o szlichtę ścienną, czyli cienką warstwę wygładzającą tynk na ścianach i sufitach.
            </p>
          </div>

          <div class={styles.img2}>
            <VideoClip
              src={video.src}
              poster={video.poster}
              width={video.width}
              height={video.height}
              title={video.name}
              lazy
              caption="Film z budowy: tynk gipsowy ze szlichtą po wyschnięciu, przed malowaniem."
            />
          </div>

          <div class={styles.gdzie}>
            <h2 class={styles.sectionTitle}>Gdzie mogę zobaczyć tynk ze szlichtą gładziolitu?</h2>
            <div class={styles.divider} />
            <p>
              Jeśli chcą Państwo zapoznać się z tym jak wygląda Tynk ze Szlichtą Gładziolitu – zapraszamy na naszą aktualną budowę. Zawsze zapraszamy inwestorów, aby zapoznali się z jakością wykonywanych przez nas tynków. Dlatego też, w każdej sytuacji, prosimy o kontakt telefoniczny w celu umówienia się na wizytę. Na takiej wizycie opowiemy też więcej o wykonywanych Tynkach Gipsowych ze Szlichtą Gładziolitu, a także pokażemy, jak wygląda tynk bez szlichty gładziolitu oraz ze szlichtą gładziolitem.
            </p>
            <div>
              <a class="btn btn-primary" href={`tel:${site.phoneRaw}`}>
                Umów się na wizytę!
              </a>
            </div>
          </div>
        </div>
      </section>

      <section class={`section ${styles.wallSection}`} id="przekroj-sciany">
        <div class="container">
          <div class={styles.wallIntro}>
            <h2 class={styles.sectionTitle}>Z czego składa się ściana gotowa pod malowanie?</h2>
            <div class={styles.divider} />
            <p>
              Od muru do farby — pięć warstw, z których każda ma swoje zadanie. My odpowiadamy za warstwy od gruntu do szlichty, a jeśli chcesz, także za malowanie.
            </p>
          </div>
          <WallSection />
        </div>
      </section>

      <section class={`section ${styles.contentSection}`} id="tynki-maszynowe">
        <div class={`container ${styles.split}`}>
          <div class={styles.prose}>
            <h2>Na czym polega tynkowanie maszynowe?</h2>
            <p>Tynk maszynowy nakładany jest na ścianę agregatem tynkarskim, który w sposób ciągły miesza suchą zaprawę z wodą i podaje gotową masę pod ciśnieniem prosto na powierzchnię. Dzięki temu zaprawa ma zawsze tę samą, powtarzalną konsystencję, a tynk dokładnie wypełnia podłoże i mocno się z nim wiąże. Maszyna zastępuje najbardziej pracochłonny etap ręcznego narzucania zaprawy, więc duże powierzchnie da się otynkować w znacznie krótszym czasie.</p>
            <p>Po nałożeniu warstwy właściwej ściągamy tynk łatą do równego, a następnie wygładzamy go ręcznie — u nas dodatkowo szlichtą gładziolitu. To połączenie wydajności maszyny z ręcznym, dokładnym wykończeniem daje równą, gładką ścianę przygotowaną pod malowanie.</p>

            <h2>Tynk maszynowy a tynk ręczny — co wybrać?</h2>
            <p>Przy większych metrażach tynk maszynowy jest zwykle szybszy i bardziej jednolity niż tynk kładziony wyłącznie ręcznie, bo cała ściana powstaje z tej samej, równo wymieszanej zaprawy. Maszynowe podawanie ogranicza też różnice wynikające ze zmęczenia czy tempa pracy. Tynk ręczny pozostaje rozsądnym rozwiązaniem przy małych powierzchniach, trudno dostępnych miejscach i drobnych poprawkach.</p>
            <p>W praktyce na jednej budowie często łączymy obie metody: większość ścian i sufitów wykonujemy maszynowo, a detale, naroża i miejsca przy instalacjach dopracowujemy ręcznie. O doborze technologii decydujemy po obejrzeniu zakresu prac i stanu podłoża.</p>

            <h2>Jak przebiega tynkowanie maszynowe krok po kroku?</h2>
            <p>Realizację zaczynamy od oceny podłoża i zabezpieczenia budowy: okleiamy okna i drzwi, osłaniamy posadzki oraz instalacje. Następnie ustawiamy narożniki i listwy, przygotowujemy agregat i dobieramy konsystencję zaprawy do konkretnego pomieszczenia. Warstwę właściwą nakładamy maszynowo, ściągamy ją łatą do równego, a po wstępnym związaniu przystępujemy do wygładzania.</p>
            <p>Kluczowy dla efektu końcowego jest etap wygładzania. Każdy narzut przecieramy trzema rodzajami łat gładzących, uzupełniamy drobne ubytki, a na końcu nakładamy szlichtę gładziolitu. Dzięki temu ściana po wyschnięciu jest gładka i równa, a w typowych pomieszczeniach można ją malować bez osobnej warstwy gładzi. Płaskość i pion sprawdzamy łatą 2 m i poziomicą, według normy <span class="nowrap">PN-B-10110</span> dla tynków gipsowych maszynowych.</p>
            <p>Cały proces prowadzimy tak, aby ograniczyć liczbę poprawek po naszym wyjściu z budowy. Zwracamy uwagę na naroża, ościeża okien i miejsca przy instalacjach, bo to tam najczęściej widać różnicę między tynkiem wykonanym pospiesznie a dopracowanym ręcznie.</p>
          </div>
          <div class={styles.aside}>
            <Photo src="images/uploads/2025/07/zabezpieczenie-instalacji-przed-tynkowaniem.jpg" caption="Przed tynkowaniem: instalacje zabezpieczone folią." width={1200} height={1600} />
            <Photo src="images/uploads/2025/07/tynkowanie-maszynowe-agregatem-narzut.jpg" caption="Narzut tynku gipsowego agregatem." width={1200} height={1600} />
          </div>
        </div>
      </section>

      <section class={`section ${styles.contentSection}`} id="tynki-gipsowe">
        <div class={`container ${styles.split} ${styles.splitFlip}`}>
          <div class={styles.prose}>
            <h2>Dlaczego tynki gipsowe?</h2>
            <p>Tynk gipsowy daje gładką i równą powierzchnię ścian oraz sufitów, dobrze sprawdzającą się we wnętrzach mieszkalnych. Gips jest materiałem paroprzepuszczalnym, który pomaga regulować wilgotność powietrza w pomieszczeniach, a jednocześnie pozwala uzyskać estetyczne wykończenie bez grubych warstw dodatkowych mas.</p>
            <p>W naszym wykonaniu tynk gipsowy nakładamy maszynowo, a potem wygładzamy szlichtą gładziolitu. Taka ściana po wyschnięciu jest przygotowana pod malowanie, więc w typowych pomieszczeniach zwykle nie trzeba nakładać osobnej, kosztownej warstwy gładzi.</p>

            <h2>Tynk gipsowy a tynk cementowo-wapienny</h2>
            <p>Tynk gipsowy najlepiej sprawdza się w suchych pomieszczeniach mieszkalnych — pokojach, sypialniach, korytarzach — gdzie zależy nam na gładkiej powierzchni i komforcie wykończenia. Tynk cementowo-wapienny jest bardziej odporny na wilgoć i mechaniczne uszkodzenia, dlatego częściej stosuje się go w pomieszczeniach narażonych na zawilgocenie oraz na niektórych powierzchniach technicznych.</p>
            <p>Wybór technologii zależy od przeznaczenia pomieszczenia, oczekiwanego efektu i budżetu. Podczas wyceny doradzamy, które rozwiązanie będzie lepsze dla konkretnego wnętrza, i wskazujemy, gdzie tynk gipsowy ze szlichtą da najlepszy stosunek jakości do ceny.</p>
          </div>
          <div class={styles.aside}>
            <Photo position="center top" src="images/uploads/2026/04/swiezy-tynk-gipsowy-schniecie-scian.jpg" caption="Świeży tynk gipsowy w trakcie schnięcia." width={1200} height={1600} />
          </div>
        </div>
      </section>

      <section class={`section ${styles.contentSection}`} id="gladz-natryskowa">
        <div class={`container ${styles.split}`}>
          <div class={styles.prose}>
            <h2>Gładź — kiedy jest potrzebna?</h2>
            <p>Tynk ze szlichtą to nadal tynk gipsowy. Odbiera się go według normy <strong><span class="nowrap">PN-B-10110</span> „Tynki gipsowe wykonywane mechanicznie”</strong> (lub warunków zapisanych w umowie): płaskość łatą 2 m, pion poziomicą, a wygląd z odległości ok. 2 m w rozproszonym świetle dziennym. Gładź to osobna, cienka warstwa wykończeniowa, która daje wyższą klasę gładkości.</p>
            <p>Gładź doradzamy, gdy na ścianę będzie padać <strong>światło wzdłuż jej powierzchni</strong> — listwy LED, kinkiety, oprawy liniowe przy suficie, podświetlane wnęki — a także pod farby z połyskiem, ciemne kolory albo gdy zależy Ci na najwyższym standardzie. Takie światło wydobywa drobne ślady narzędzi na każdym tynku. Gładź wykonujemy jako osobny etap, przy malowaniu — można ją zrobić tylko w wybranych pomieszczeniach lub na pojedynczych ścianach. <strong>Powiedz nam o planowanym oświetleniu przed wyceną.</strong> Więcej o odbiorze tynku: <NavLink href="/malowanie-tynku-gipsowego#odbior">odbiór tynku przed malowaniem</NavLink>.</p>
            <h3>Gładź natryskowa</h3>
            <p>Gładź natryskowa to metoda wykończenia ścian, w której gotową masę nakłada się na powierzchnię za pomocą agregatu, a następnie rozprowadza i wygładza ręcznie. Natrysk pozwala równomiernie pokryć duże powierzchnie w krótkim czasie, a ręczne wygładzenie nadaje im ostateczną gładkość.</p>
            <p>W naszej metodzie tynkowania ze szlichtą wygładzającą wiele ścian w typowych pomieszczeniach można malować bez osobnej warstwy gładzi. Podczas wyceny doradzamy, które rozwiązanie będzie korzystniejsze — czy wystarczy tynk ze szlichtą, czy w danym pomieszczeniu warto dodać gładź.</p>

            <h2>Malowanie natryskowe — wykończenie w jednej ekipie</h2>
            <p>Oprócz tynkowania wykonujemy również natryskowe malowanie ścian i sufitów na biało oraz w kolorze. Dzięki temu inwestor nie musi koordynować kilku ekip — tę samą powierzchnię, którą otynkowaliśmy i wygładziliśmy, możemy również pomalować. Malujemy farbami akrylowymi, lateksowymi, winylowymi i ceramicznymi, dobierając rodzaj farby do pomieszczenia.</p>
            <p>Malujesz sam albo z własnym malarzem? Zobacz nasz poradnik: <NavLink href="/malowanie-tynku-gipsowego">malowanie tynku gipsowego — kiedy, jaki grunt i jaka farba</NavLink>.</p>
          </div>
          <div class={styles.aside}>
            <Photo src="images/uploads/2026/04/salon-po-tynkowaniu-i-malowaniu-sufit-gk.jpg" caption="Salon po tynkowaniu i malowaniu na biało." width={1600} height={1200} wide />
            <Photo src="images/uploads/2025/07/sciany-po-tynkowaniu-maszynowym.jpg" caption="Ściany po tynkowaniu, przed gruntowaniem." width={1200} height={1600} />
          </div>
        </div>
      </section>

      <section class={`section ${styles.localSection}`} id="firma">
        <div class="container">
          <div class={styles.localCard}>
            <div class={`${styles.localPhoto} reveal-wipe`}>
              <img
                src="images/uploads/2026/04/tynk-gipsowy-klatka-schodowa-antresola.jpg"
                srcset="images/thumbs/uploads/2026/04/tynk-gipsowy-klatka-schodowa-antresola.jpg 400w, images/medium/uploads/2026/04/tynk-gipsowy-klatka-schodowa-antresola.jpg 800w, images/uploads/2026/04/tynk-gipsowy-klatka-schodowa-antresola.jpg 1200w"
                sizes="(max-width: 768px) 92vw, 360px"
                alt={galleryAlts["images/uploads/2026/04/tynk-gipsowy-klatka-schodowa-antresola.jpg"]}
                width="1200"
                height="1600"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div>
              <h2>Kto wykonuje te prace</h2>
              <p>M-TYNK to firma tynkarska z Wrocławia z doświadczeniem w tynkowaniu od 1999 roku. Przez ten czas wykonaliśmy tynki w wielu domach jednorodzinnych, mieszkaniach i lokalach usługowych. Naszą specjalnością są tynki gipsowe ze szlichtą wygładzającą pod malowanie.</p>
              <p>Firmę prowadzi {site.owner.name}, tynkarz od 1999 roku. Metodę tynkowania ze szlichtą poznał w Niemczech i od tego czasu stosuje ją na co dzień. <NavLink href="/o-nas">Więcej o naszej historii</NavLink>.</p>
              <p>Wykonujemy tynki maszynowe, tynki gipsowe ze szlichtą, gładź natryskową, zabudowy z płyt karton-gipsowych oraz natryskowe malowanie ścian.</p>
              <p><strong>Adres:</strong> {site.address}</p>
              <p><strong>Telefon:</strong> <a href={`tel:${site.phoneRaw}`}>{site.phone}</a> · <strong>E-mail:</strong> <a href={`mailto:${site.email}`}>{site.email}</a></p>
              <p><strong>Obsługiwane lokalizacje:</strong> Wrocław, powiat wrocławski, Trzebnica, Oława, Sobótka, Długołęka, Miękinia, Domasław, Dobrzykowice, Lutynia.</p>
            </div>
          </div>
        </div>
      </section>

      <section class={`section ${styles.benefitsSection}`} id="zalety">
        <div class="container">
          <div class="text-center">
            <h2>Zalety tynku ze szlichtą wygładzającą</h2>
          </div>
          <div class={styles.benefitsGrid}>
            <For each={benefits}>
              {(b) => (
                <div class={`${styles.benefitCard} reveal`}>
                  <svg class={styles.benefitIcon} viewBox="0 0 24 24" aria-hidden="true">
                    <path d={b.icon} />
                  </svg>
                  <h3>{b.title}</h3>
                  <p>{keepCodes(b.description)}</p>
                </div>
              )}
            </For>
          </div>
        </div>
      </section>

      <section class="section" id="faq">
        <div class="container">
          <div class={styles.faqLayout}>
            <div class={styles.faqIntro}>
              <h2>Najczęściej zadawane pytania</h2>
              <p>Krótko o cenach, schnięciu, gładzi i przygotowaniu budowy. Nie ma tu Twojego pytania? Zadzwoń — chętnie odpowiemy.</p>
              <a class="btn btn-primary" href={`tel:${site.phoneRaw}`}>{site.phone}</a>
            </div>
            <div class={styles.faqList}>
              <For each={faqs}>
                {(faq) => (
                  <details class={styles.faqItem}>
                    <summary class={styles.faqQuestion}>{faq.question}</summary>
                    <p class={styles.faqAnswer}>{faq.answer}</p>
                  </details>
                )}
              </For>
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="text-center">
            <h2>Zobacz nasze realizacje tynków ze szlichtą</h2>
          </div>
          <div class={realizacjeStyles.postsGrid}>
            <For each={featuredPosts}>
              {(post) => <PostCard post={post} categoryLabels={categoryLabels} />}
            </For>
          </div>
          <div class="text-center" style={{ "margin-top": "2rem" }}>
            <NavLink class="btn btn-outline" href="/realizacje">Wszystkie realizacje</NavLink>
          </div>
        </div>
      </section>

      <section class={`section ${styles.ctaSection}`}>
        <div class="container text-center">
          <h2>Zainteresowany? Skontaktuj się z nami!</h2>
          <p>Zadzwoń i umów się na bezpłatną wycenę lub wizytę na aktualnej budowie.</p>
          <a class="btn btn-primary btn-lg" href={`tel:${site.phoneRaw}`}>
            {site.phone}
          </a>
        </div>
      </section>
    </Layout>
  );
}
