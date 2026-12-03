import { experience } from '../data/experience';
import { KORPASSET_PRICE_SWITCH_AT, products } from '../data/products';
import { site } from '../data/site';
import type { Copy } from '../i18n';

const homeSummary: Record<string, string> = {
  'Avanza|Engineering Manager':
    'Två utvecklingsteam i en Java-gruppering, på systemet som andra team bygger vidare på.',
  'Getinge|Product and project manager':
    'Service och support, från patientnära utrustning till hårdvara och mjukvara.',
  'Northfork|CTO': 'Förberedde IT-avdelningen för att kunna skala. Även Scrum Master och Product Owner.',
  'Eniro Group|Interim Group CTO':
    'Befintliga system, vad som skulle komma sedan, och formen på IT-organisationen över länder.',
  'Trustly|Head of Platform': 'Infrastruktur- och automationsteamen som andra team bygger och driver på.',
  'Unilabs|IT Director, North': 'Regional riktning, en IT-organisation och regionens IT-budget.',
  'MedHelp|CIO':
    'IT-strategi, den huvudsakliga produktplattformen, och hur verksamhet och IT arbetade ihop.',
  'Klarna|Manager, Cloud and Middleware':
    'Cloud, databaser, Windows och middleware, så att utvecklingsteam hade en plattform att bygga på.',
  'Klarna|Head of Infrastructure': 'Cloud, databaser, servrar och tillhörande drift.',
};

const experienceSummary: Record<string, string> = {
  'Avanza|Engineering Manager':
    'Engineering Manager för två utvecklingsteam, dec 2025 – dec 2026. Klassiska EM-uppgifter. Java-gruppering; systemet som låg till grund för andra teams system.',
  'Euroclear|Program Manager':
    'Programledare för utvärdering, förstudier och planering inför byte av teknisk motor bakom värdepappershanteringen; plan, budget och roadmaps för ett 7–10-årigt program, flera länder.',
  'Getinge|Product and project manager':
    'Produkt- och projektledare för service och support inom Integrated Therapy Solutions, med ett globalt uppdrag. Anpassade tjänsterna när organisationen gick från patientnära utrustning till hårdvara och mjukvara: förstudier, nya processer, ett organisationsförslag, utbildning och verktyg. Getinge arbetar enligt SAFe.',
  'Northfork|CTO':
    'CTO. Förberedde IT-avdelningen för att kunna skala, införde grundläggande processer tillsammans med verksamheten och utvecklarna, och var med tills produkten var i produktion. Utvecklarna fanns i Kina, Sri Lanka, Ukraina och Sverige. Även Scrum Master och Product Owner.',
  'Eniro Group|Interim Group CTO':
    'Interim Group CTO för Eniro Group, ett noterat bolag, med verksamhet i Sverige, Finland, Danmark och Norge, för både B2B och B2C. Medlem i ledningsgruppen. Ansvar för befintliga system och vad som skulle komma sedan, inklusive strategi som presenterades för styrelsen, och en ny IT-organisation över länder med anställda, externa medarbetare och outsourcingpartners.',
  'Trustly|Head of Platform':
    'Head of Platform för teamen Infrastructure och Automation. De bygger infrastruktur on-prem och i molnet, och de verktyg och den automatisering som resten av organisationen använder. Rollen omfattade den dagliga driften, rekrytering och nya arbetssätt.',
  'Unilabs|IT Director, North':
    'IT Director för Region North (Sverige, Norge, Danmark, Finland och Storbritannien), i ett europeiskt bolag med omkring 12 000 anställda i tre regioner, under en bredare rörelse mot digitalisering. Tog tillsammans med teamet fram roadmap och strategi, samlade regionen i en IT-organisation och ansvarade för regionens IT-budget. Coachade chefer och projektledare och var produktägare för gemensamma IT-system.',
  'MedHelp|CIO':
    'CIO, rapporterade till vd och tog del i ledningsgruppens strategiska beslut. Avdelningen var spridd över Norden. Ägde IT-strategin, införde agila metoder för verksamhet och IT, och ledde en ny plattform och användarupplevelse för huvudprodukten, med finansiering från vd och ägare.',
  'Klarna|Manager, Cloud and Middleware':
    'Linjechef för fyra team: cloud (internt moln och AWS), databasingenjörer, Windows och middleware, så att utvecklingsteam hade en plattform att bygga och släppa på.',
  'Klarna|Head of Infrastructure':
    'Head of Infrastructure. Området omfattade cloud, databaser, servrar och tillhörande drift.',
  'Unibet|Project manager':
    'Projektledning i spelbranschen, inklusive IT-projekt som kundsupportsystem.',
  'Unibet|Line manager': 'Linjechef i spelbranschen, inklusive internationella team.',
};

const swedishProducts = products.map((product) => {
  if (product.name === 'My Star Day') {
    return {
      ...product,
      line: 'En dag ett barn kan följa utan att bli påmint om varje steg.',
      summary:
        'Familjerutiner, ett steg i taget. Föräldrarna sätter dagen. Barnet ser vad, var, vem och vad som händer sedan.',
      problem:
        'Vardagen i många familjer hänger på att en vuxen upprepar samma steg. Barn som behöver en tydligare bild av nu, sedan och klart — inklusive familjer där neurodivergens är en del av vardagen — fastnar mellan påminnelser.',
      idea: 'Ett visuellt schema barnet kan följa, med en utveckling som syns. Föräldrarna bygger rutinen. Barnet ser ett steg i taget och samlar stjärnor mot belöningar familjen väljer. Missade steg behandlas inte som misslyckande.',
      audience:
        'Familjer som vill ha lugnare rutiner och mer självständighet i vardagen, inklusive familjer som använder visuellt stöd. Den svenska tjänsten är Min Stjärndag. En engelsk version är publicerad för andra marknader.',
      status:
        'En produkt i drift: webb, iPhone och Android, i App Store och Google Play, med onboarding och prenumerationer i butikerna. Den är i aktiv utveckling.',
      practice:
        'Att få ut den har inneburit det vanliga arbetet med en släppt produkt: gränssnittet, bygget, analys, appbutikerna, betalningar, onboarding och både en svensk och en engelsk version.',
      figure: product.figure
        ? {
            ...product.figure,
            alt: 'Aktivitetsvy i My Star Day som visar var uppgiften sker, vem som gör den, hur lång tid den tar och vad som händer sedan.',
            caption: 'Var, vem, hur länge och vad som händer sedan. Från appen i drift.',
          }
        : undefined,
    };
  }

  return {
    ...product,
    line: 'En gemensam logg för privat övningskörning.',
    summary:
      'För den som övningskör och handledaren som sitter bredvid. Vad som tränades, vad som var svårt, och vad nästa pass ska fokusera på.',
    specimenNote: 'Raden på korpasset.se',
    problem:
      'Privat övningskörning pågår ofta länge, med mer än en handledare. Det är lätt att tappa vad som har tränats, vad som fortfarande är svårt, och vad nästa pass ska fokusera på.',
    idea: 'Eleven och handledaren planerar passet, loggar hur det gick och behåller en gemensam bild av vägen mot körkortet. Flera handledare kan följa samma historik.',
    audience:
      'De som övningskör och de godkända handledare som övar med dem i Sverige — föräldrar, partner eller andra — vare sig de precis har börjat eller har kört i flera månader.',
    status:
      'En produkt i drift på webben, i App Store för iPhone och på Google Play för Android. Prova Körpasset gratis i 3 dagar. Köp om du vill fortsätta. Kampanjpris 249 kr inklusive moms till och med 31 december 2026, därefter 399 kr. Ett köp ger 24 månaders tillgång. Ingen automatisk förnyelse. Gratisperioden kan för närvarande inte startas i iPhone-appen. Presentkort finns på korpasset.se/presentkort. Varje körpass följer fyra steg: Förbered, Öva, Utvärdera, Följ upp.',
    priceSwitch: {
      at: KORPASSET_PRICE_SWITCH_AT,
      before:
        'Kampanjpris 249 kr inklusive moms till och med 31 december 2026, därefter 399 kr. Ett köp ger 24 månaders tillgång. Ingen automatisk förnyelse.',
      after: '399 kr inklusive moms för 24 månaders tillgång. Ingen automatisk förnyelse.',
    },
    practice:
      'Bygget omfattar eleven och handledaren, släppet och analys. Det omfattar också gränsen: Körpasset stödjer övning. Det betygsätter inte ett prov, och det ersätter inte en trafikskola eller Transportstyrelsen.',
  };
});

export const sv: Copy = {
  htmlLang: 'sv',
  ogLocale: 'sv_SE',
  skip: 'Hoppa till innehållet',
  menu: 'Meny',
  close: 'Stäng',
  navLabel: 'Huvudmeny',
  footerNavLabel: 'Sidfot',
  breadcrumbLabel: 'Länkstig',
  newTab: 'öppnas i en ny flik',
  orgLabel: 'Org.nr',
  location: 'Stockholm, Sverige',
  privacyLabel: 'Integritet',
  homeName: 'Start',
  collaborate: 'Intresserad av att arbeta med Papa Bravo?',
  ctaLabel: 'Prata med Pontus',
  cvLabel: 'Ladda ner CV (engelska)',
  nav: [
    { path: '/consulting', label: 'Uppdrag' },
    { path: '/products', label: 'Produkter' },
    { path: '/about', label: 'Om' },
    { path: '/contact', label: 'Kontakt' },
  ],
  home: {
    title: 'Interim programledare och teknisk ledare | Papa Bravo AB',
    description:
      'Pontus Burman är teknisk ledare och interim programledare i Stockholm. IT-konsult inom ledarskap, och han stannar kvar genom leveransen med Papa Bravo.',
    eyebrow: 'Teknisk ledare · Stockholm',
    h1: 'Interim programledare och teknisk ledare.',
    lede: 'Pontus Burman, grundare av Papa Bravo, tar uppdrag inom teknikledning och program och stannar kvar genom leveransen.',
    meta: 'Baserad i Stockholm. Uppdrag i Sverige och internationellt.',
    explore: 'Se uppdragen',
    railLabel: 'Typiska uppdrag',
    rail: [
      'Interim programledare',
      'Tekniktransformation',
      'Produkt- och teknikledning',
      'Senior teknikrådgivning',
    ],
    situationsEyebrow: 'Situationer',
    situationsTitle: 'Anledningar att höra av sig',
    situationsIntro: 'Uppdraget är sällan en titel.',
    situationsLink: 'Se hur ett uppdrag går till',
    experienceEyebrow: 'Bakgrund',
    experienceTitle: 'Ett urval av erfarenheten',
    experienceIntro: 'Organisationer, och rollen då. Sammanhanget finns på om-sidan.',
    experienceLink: 'Läs om Pontus',
    buildingTitle: 'Bygger fortfarande',
    buildingIntro: 'My Star Day och Körpasset är i produktion. De är inte kundcase.',
    buildingLink: 'Se produkterna',
    personal:
      'Jag är Pontus Burman. Papa Bravo är bolaget. Jag tar interim- och rådgivningsuppdrag inom teknik, produkt och transformation, och jag bygger och driver fortfarande My Star Day och Körpasset.',
    aboutLink: 'Om Pontus',
    ctaTitle: 'Om det här stämmer, hör av dig.',
    ctaText: 'Några rader om läget och tidplanen räcker.',
  },
  consulting: {
    title: 'Teknisk ledare som IT-konsult i Stockholm | Papa Bravo AB',
    description:
      'Interim CTO, interim CIO, teknikchef som konsult och IT-transformation. Interim programledare och IT-konsult med Pontus Burman i Stockholm, Papa Bravo.',
    eyebrow: 'Uppdrag',
    h1: 'IT-konsult inom ledarskap, baserad i Stockholm.',
    lede: 'Papa Bravo är bolaget. Personen du arbetar med är Pontus, teknisk ledare och programledare. Formen är interim, en del av veckan, eller ett avgränsat rådgivningsuppdrag — det som passar problemet.',
    body: 'Baserad i Stockholm. Arbetet sker med team i Sverige och internationellt, på plats eller på distans. Det finns inget fast paket. Formen beror på problemet.',
    rolesEyebrow: 'Roller',
    rolesTitle: 'Typiska uppdrag',
    situationsEyebrow: 'Situationer',
    situationsTitle: 'Där en person utifrån är till nytta',
    situationsIntro:
      'Ofta har organisationen redan skickliga människor. Det som saknas är någon som kan sitta i både verksamhetssamtalet och leveranssamtalet, och säga vad som inte fungerar.',
    approachEyebrow: 'Arbetssätt',
    approachTitle: 'Så arbetar jag',
    ctaTitle: 'Beskriv läget',
    ctaText:
      'Vad som pågår, när det behöver röra sig, och vilken sorts ledning du söker. En kort notis räcker för att se om det passar.',
  },
  productsPage: {
    title: 'Produkter jag bygger | My Star Day och Körpasset | Papa Bravo',
    description:
      'My Star Day och Körpasset är produkter i drift, byggda och drivna av Papa Bravo. De är skälet till att uppdragen stannar nära leveransen.',
    eyebrow: 'Produkter',
    h1: 'Två produkter, båda i produktion.',
    lede: 'My Star Day och Körpasset är inte koncept, och de är inte kundarbete. Pontus ritar dem, släpper dem och håller dem igång.',
    body: 'Det är också därför ett uppdrag kan gå förbi en rekommendation. Samma person hanterar onboarding, appbutiker, betalningar och analys.',
    ctaTitle: 'De här produkterna tillhör Papa Bravo.',
    ctaText:
      'Konsultuppdragen är något annat. De är för din organisation. Om det är det du behöver, hör av dig till Pontus.',
  },
  about: {
    title: 'Pontus Burman, teknisk ledare i Stockholm | Papa Bravo AB',
    description:
      'Pontus Burman, teknisk ledare och grundare av Papa Bravo i Stockholm. Engineering Manager Avanza dec 2025 – dec 2026; programledare Euroclear; bank och IT.',
    eyebrow: 'Teknisk ledare',
    h1: 'Pontus Burman',
    lede: 'Teknisk ledare och grundare av Papa Bravo. Jag tar interim- och rådgivningsuppdrag inom teknik, produkt och program, och jag bygger fortfarande produkterna bolaget driver.',
    intro:
      'Baserad i Stockholm. Mer än tjugo år av det här, i noterade koncerner och i snabbare produktbolag.',
    experienceEyebrow: 'Erfarenhet',
    experienceTitle: 'Vad karriären har täckt',
    experienceParagraphs: [
      'Jag är Engineering Manager på Avanza för två utvecklingsteam, dec 2025 – dec 2026. Dessförinnan: programledare på Euroclear Sweden, aug 2024 – dec 2025. produkt- och projektledning på Getinge, CTO på Northfork, interim Group CTO på Eniro Group, Head of Platform på Trustly, IT Director för Region North på Unilabs, CIO på MedHelp och infrastrukturledning på Klarna. Tidigare uppdrag omfattar projekt- och linjeledning på Unibet.',
      'Före ledarrollerna var grunden teknisk: system, infrastruktur och konsultarbete från slutet av 1990-talet, sedan projekt- och personalledning. En ettårig utbildning i systemteknik ligger i början av det. Senare utbildning omfattar SAFe Product Owner / Product Manager, klar 2024.',
      'Titlarna ändras. Arbetet är att hålla teknikagendan tillsammans med verksamheten, och att stanna nära leveransen. På Eniro ingick ledningsgruppen, och en strategi som presenterades för styrelsen. På Unilabs ingick regionens IT-budget. På MedHelp ingick rapportering till vd.',
    ],
    closeTitle: 'Fortfarande nära arbetet',
    closeParagraphs: [
      'Råd som aldrig möter en backlog, en incident eller en användare stannar abstrakta. Jag bygger och driver fortfarande My Star Day och Körpasset, vid sidan av uppdragen. En rekommendation måste hålla mot arkitekturen, teamet, släppet och den kommersiella sidan av en produkt.',
      'Därför är uppdragen vidare än en tom CTO- eller CIO-stol. Transformation, produktriktning, hur en organisation levererar, och en AI-ambition som måste bli något någon kan driva.',
    ],
    careerEyebrow: 'Karriär',
    careerTitle: 'Utvald erfarenhet',
    careerNote:
      'Roller och år är hämtade från den tidigare publika Papa Bravo-sajten. Tidigare system- och konsultarbete, före Unibet, listas inte organisation för organisation.',
    companyTitle: 'Papa Bravo',
    companyParagraphs: [
      'Papa Bravo AB är bolaget. Arbetet är konsult- och rådgivningsuppdrag, och produkterna bolaget bygger och driver — My Star Day och Körpasset.',
      'Kunder arbetar med Pontus direkt.',
    ],
    linkedIn: 'Pontus Burman på LinkedIn',
    collabEyebrow: 'Samarbeten',
    collabTitle: 'Intresserad av att arbeta med Papa Bravo?',
    collabParagraphs: [
      'Papa Bravo har ingen rekrytering igång, och det finns ingen tjänst att söka. Det finns ett stående intresse av att träffa starka personer inom teknik, produkt och design — för en framtida roll, ett konsultsamarbete, eller för att bygga produkter tillsammans.',
    ],
    collabSubject: 'Arbeta med Papa Bravo',
  },
  contact: {
    title: 'Anlita en interim programledare, Stockholm | Papa Bravo',
    description:
      'Hör av dig till Pontus Burman om en interim programledare, en IT-konsult inom ledarskap eller annan teknisk ledning. Papa Bravo, Stockholm. En kort notis räcker.',
    eyebrow: 'Kontakt',
    h1: 'Prata med en teknisk ledare',
    lede: 'En kort notis räcker. En interim programledare, en IT-konsult inom ledarskap, eller annan teknisk ledning, och när det behöver röra sig.',
    email: 'E-post',
    phone: 'Telefon',
    where: 'Var',
    messageEyebrow: 'Meddelande',
    messageTitle: 'Skicka ett meddelande',
  },
  privacy: {
    title: 'Integritet | Papa Bravo',
    description: `Hur Papa Bravo AB hanterar personuppgifter på ${site.url.replace('https://', '')}. Inga cookies för reklam eller analys används.`,
    eyebrow: 'Integritet',
    h1: 'Integritet',
    lede: `${site.legalName} ansvarar för den här webbplatsen. Sajten använder inga cookies för reklam.`,
    notHeading: 'Vad sajten inte gör',
    notBody:
      'Det finns ingen reklam. Meta Pixel, Google Analytics, Google Tag Manager och liknande verktyg laddas inte. Besök räknas med Cloudflare Web Analytics, som inte sätter en cookie, så sajten ber dig inte att godkänna en.',
    contactHeading: 'Om du hör av dig',
    contactBody: `E-post, telefon och LinkedIn är vanliga kontaktvägar. Formuläret på kontaktsidan skickar ditt meddelande till en liten tjänst på samma värd som webbplatsen, som mejlar Papa Bravo (till ${site.email}) med din adress som reply-to. Meddelandet sparas inte som en databaspost på sajten; det hanteras som vanlig e-post.`,
    contactUse:
      'Den korrespondensen används för att svara och, om det blir ett uppdrag, för att utföra arbetet du frågade om. Den används inte till ett nyhetsbrev, och den säljs inte. Ett dolt fält och en kort begränsning av hur ofta man kan skicka minskar automatisk spam.',
    logsHeading: 'Serverloggar',
    logsBody:
      'När sajten är publicerad kan webbservern behålla vanliga tekniska loggar, som IP-adress, tid och begärd sida, för säkerhet och drift. Hur länge loggarna sparas beror på driftmiljön.',
    whoHeading: 'Vem du kontaktar',
    disclaimer: `Den här sidan beskriver hur webbplatsen beter sig. Den är inte en fullständig juridisk integritetspolicy och bör granskas innan sajten ersätter ${site.url.replace('https://', '')} i produktion.`,
  },
  notFound: {
    title: 'Sidan finns inte | Papa Bravo',
    description: 'Den här sidan finns inte på Papa Bravos webbplats.',
    eyebrow: '404',
    h1: 'Den här sidan finns inte på sajten.',
    lede: 'Adressen kan vara gammal, eller helt enkelt felskriven.',
    home: 'Tillbaka till starten',
    explore: 'Se uppdragen',
  },
  situations: [
    {
      title: 'Du behöver en interim CTO eller CIO.',
      text: 'Någon måste hålla teknikagendan genom ett skifte av personer, ägare eller riktning, medan en permanent tillsättning tar den tid den tar.',
    },
    {
      title: 'Tekniken och verksamheten har glidit isär.',
      text: 'Roadmap, budget och det organisationen behöver är inte längre samma samtal.',
    },
    {
      title: 'Leveransen är upptagen, och ändå sen.',
      text: 'Folk arbetar. Releaser, beroenden och beslut landar inte när verksamheten behöver dem.',
    },
    {
      title: 'Produkt och teknik bygger förbi varandra.',
      text: 'Arbete pågår. Det är mindre tydligt vem som avgör vad som är bra, eller vilket resultat teamen delar.',
    },
    {
      title: 'En transformation behöver en ägare.',
      text: 'Avsikten är överenskommen. Arbetet över teknik, organisation och genomförande håller inte ihop.',
    },
    {
      title: 'Bolaget har vuxit ur hur tekniken styrs.',
      text: 'Det gamla sättet att besluta, teamens form, leverantörerna, arkitekturen — en del av det passar inte längre.',
    },
    {
      title: 'Ett stort teknikbeslut behöver en andra blick.',
      text: 'Arkitektur, en plattform, sourcing eller en leverantör. Från någon som inte försvarar den nuvarande planen.',
    },
    {
      title: 'En AI-ambition behöver en praktisk plan.',
      text: 'Organisationen vill använda AI. Det är mindre tydligt vad som ska byggas, vad som ska lämnas, och vem som skulle driva det.',
    },
    {
      title: 'Ett program måste gå över verksamhet, produkt och teknik.',
      text: 'Verksamhet, produkt och teknik är fortfarande separata samtal, inte en plan.',
    },
    {
      title: 'Berättelsen till styrelsen och leveransplanen säger emot varandra.',
      text: 'Det som presenteras för styrelsen och det leveransplanen kan göra är inte samma sak.',
    },
  ],
  assignments: [
    {
      title: 'Interim CTO',
      text: 'Teknikledning under en avgränsad tid: förändring, tillväxt, ett glapp mellan ledare, eller en leveransfas som behöver en senior ägare.',
    },
    {
      title: 'Interim CIO',
      text: 'När uppdraget är vidare än produktutveckling: drift, leverantörer, teknikorganisationen och agendan med resten av bolaget.',
    },
    {
      title: 'Fractional CTO',
      text: 'Teknikchef som konsult under en del av veckan, när en heltidschef inte är rätt form för bolaget.',
    },
    {
      title: 'Teknikrådgivare',
      text: 'En andra blick på strategi, arkitektur, organisation, sourcing, AI och val som är dyra att göra ogjorda.',
    },
    {
      title: 'Transformationsledare',
      text: 'När en IT-transformation finns på papper, och teknik, organisation och genomförande ännu inte är samma arbete.',
    },
    {
      title: 'Produkt- och teknikledning',
      text: 'En gemensam riktning för produkt, teknik och verksamhet: vad som ska byggas, vad som ska stoppas, och hur leveransen ska fungera.',
    },
    {
      title: 'Program- och leveransledning',
      text: 'Hålla ihop ett kritiskt program över verksamhet, produkt och teknik tills det faktiskt rör sig.',
    },
  ],
  ways: [
    {
      title: 'De första veckorna är till för att ta reda på',
      text: 'Hur beslut fattas, var leveransen faktiskt fastnar, och vad människor är trötta på att förklara. En målbild för organisationen är inte öppningsdraget.',
    },
    {
      title: 'Ett teknikval måste svara på en verksamhetsfråga',
      text: 'Plattformar, team och kostnader ska gå att läsa mot det bolaget försöker göra i år, inte bara mot en arkitekturprincip.',
    },
    {
      title: 'Säg vad som inte ska göras',
      text: 'En full roadmap är en vanlig orsak till att leveransen känns slumpartad. Prioriteringar omfattar arbetet som upphör.',
    },
    {
      title: 'Använd dem som redan finns',
      text: 'Målet är en starkare organisation, inte en andra organisation vid sidan av. Befintliga team stannar i arbetet.',
    },
    {
      title: 'Fatta beslutet som håller arbetet uppe',
      text: 'Uppdrag stannar när det viktiga beslutet skjuts till nästa möte. En del av rollen är att fatta det.',
    },
    {
      title: 'Lämna något som fungerar utan dig',
      text: 'En riktning, ett sätt att besluta, och människor som kan bära båda.',
    },
  ],
  experience: experience.map((item) => ({
    ...item,
    period: item.period === 'Dec 2025 – Dec 2026' ? 'dec 2025 – dec 2026' : item.period,
    summary: experienceSummary[`${item.organisation}|${item.role}`] ?? item.summary,
    homeSummary: homeSummary[`${item.organisation}|${item.role}`] ?? item.homeSummary,
  })),
  products: swedishProducts,
  productLabels: {
    live: 'Produkt i drift',
    also: 'även',
    alsoSentence: 'Även',
    problem: 'Problemet',
    product: 'Produkten',
    audience: 'Vem den är till för',
    status: 'Var den står',
  },
  form: {
    name: 'Namn',
    company: 'Företag',
    optional: '(valfritt)',
    email: 'E-post',
    message: 'Vad kan jag hjälpa till med?',
    submit: 'Skicka meddelande',
    note: 'Meddelandet mejlas till Papa Bravo från den här sajten. Inget annat lagras här. Du kan också skriva direkt till',
    subjectLead: 'Uppdragsförfrågan från',
    status: '',
    success: 'Tack — ditt meddelande skickades. Jag svarar via e-post.',
    error: `Något gick fel när meddelandet skulle skickas. Skriv direkt till ${site.email} i stället.`,
    sending: 'Skickar…',
    labelName: 'Namn',
    labelCompany: 'Företag',
    labelEmail: 'E-post',
  },
  schema: {
    jobTitle: 'Grundare och teknisk ledare',
    knowsAbout: [
      'Teknikledning',
      'Tekniskt ledarskap',
      'Programledning',
      'Interim CTO',
      'Interim CIO',
      'Digital transformation',
      'Produktutveckling',
      'Leveransledning',
    ],
    ogImageAlt: 'Papa Bravo — teknikledning som blir leverans.',
  },
};
