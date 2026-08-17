import { ChildDetails, Template } from '../types';

const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY;

export async function generateStoryPageText(
  template: Template,
  childDetails: ChildDetails,
  pageNum: number,
  pageOutline: string,
  language: 'en' | 'de' = 'en'
): Promise<string> {
  if (GROQ_API_KEY) {
    const isGerman = language === 'de';

    const promptString = isGerman
      ? `Buchtitel/Thema: ${template.name}
Genre: ${template.genre}
Name des Kinderhelden: ${childDetails.name}
Alter des Kindes: ${childDetails.age} Jahre alt (Klasse: ${childDetails.grade})
Interessen des Kindes: ${childDetails.interests.join(', ')}

Seitenfokus: ${pageOutline}

Richtlinien:
- SCHREIBE DEN TEXT AUF DEUTSCH.
- Halte den Schreibstil warm, magisch, fesselnd und altersgerecht für ein ${childDetails.age}-jähriges Kind.
- Webe die Interessen des Kindes (${childDetails.interests.join(', ')}) natürlich ein.
- Gib NUR 3 bis 4 anschauliche, rhythmische Sätze aus, die für eine Bilderbuchseite geeignet sind. Füge keine Markdown-Labels wie "Seite ${pageNum}:" hinzu.`
      : `Book Title/Theme: ${template.name}
Genre: ${template.genre}
Child Hero Name: ${childDetails.name}
Child Age: ${childDetails.age} years old (Grade: ${childDetails.grade})
Child Interests: ${childDetails.interests.join(', ')}

Page Focus: ${pageOutline}

Guidelines:
- Keep the writing tone warm, magical, engaging, and age-appropriate for a ${childDetails.age}-year-old child.
- Weave in the child's interests (${childDetails.interests.join(', ')}) naturally.
- Output ONLY 3 to 4 vivid, rhythmic sentences suitable for a children's picture book page. Do not include markdown labels like "Page ${pageNum}:".`;

    try {
      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${GROQ_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'llama-3.1-8b-instant',
          messages: [
            {
              role: 'system',
              content: isGerman
                ? "Du bist ein weltklasse Kinderbuchautor. Schreibe wunderschöne Geschichten auf Deutsch."
                : "You are a world-class children's storybook author.",
            },
            {
              role: 'user',
              content: promptString,
            },
          ],
          temperature: 0.8,
          max_tokens: 2000,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const generatedText = data.choices?.[0]?.message?.content;
        if (generatedText) {
          return generatedText.trim();
        }
      } else {
        console.warn('Groq API call returned non-OK status:', response.status);
      }
    } catch (err) {
      console.warn('Groq API call failed, using high-quality template generator fallback:', err);
    }
  }

  // High Quality Dynamic Fallback Story Generator
  return createFallbackPageText(template, childDetails, pageNum, language);
}

function createFallbackPageText(template: Template, child: ChildDetails, pageNum: number, language: 'en' | 'de'): string {
  if (language === 'de') {
    return createGermanFallbackPageText(template, child, pageNum);
  }

  const interestList = child.interests.length > 0 ? child.interests.join(' and ') : 'adventures';

  if (template.genre === 'space') {
    const pages: Record<number, string> = {
      1: `Once upon a starry night, ${child.name}, a brave ${child.age}-year-old explorer who loved ${interestList}, sat in their cozy room looking through a shiny brass telescope. Outside, the night sky shimmered with millions of twinkling cosmic lights calling out for adventure.`,
      2: `Stepping out into the backyard night air, ${child.name} spotted something extraordinary nestling near the flowerbed—a tiny, softly glowing fallen star named Starlight! It wobbled gently and whispered that it needed help finding its way back home.`,
      3: `"Don't worry, Starlight!" cheered ${child.name}, putting on a shiny silver helmet. "Together, we are going on the grandest space mission ever!" The journey to the top of Constellation Ridge was about to begin.`,
      4: `Along the lunar pathway, ${child.name} met Cosmo, a bubbly space-pup with glowing starlight goggles. Cosmo wagged his tail happily and offered to guide them past the cosmic nebulae using his magic star map.`,
      5: `Holding hands, ${child.name}, Starlight, and Cosmo zoomed past Saturn's golden spinning rings. They giggled as floating cosmic bubbles filled with rainbow colors bounced off their rocket boots.`,
      6: `Suddenly, a swirling asteroid field of floating stardust rocks blocked the passage to Star Mountain! The path was tricky, but ${child.name} stayed calm, observing the rhythm of the floating rocks.`,
      7: `Using clever thinking and quick moves inspired by ${child.name}'s love for ${interestList}, our hero guided the team safely through the maze! With a mighty leap, ${child.name} lifted Starlight back up to its celestial constellation home.`,
      8: `The entire night sky burst into a spectacular light show of shooting stars in honor of ${child.name}'s bravery! Wrapped back cozy in bed, ${child.name} smiled warmly, ready for tomorrow's next magical adventure.`
    };
    return pages[pageNum] || pages[1];
  }

  if (template.genre === 'jungle') {
    const pages: Record<number, string> = {
      1: `Deep near the edge of an ancient forest lived ${child.name}, an energetic ${child.age}-year-old who adored exploring and ${interestList}. Today, the tall rainforest trees seemed to hum with a secret golden harmony.`,
      2: `Pushing aside giant fern leaves, ${child.name} discovered a glowing golden stone archway wrapped in luminescent jungle orchids. Stepping through, ${child.name} entered an enchanted rainforest hidden from the rest of the world.`,
      3: `In the distance, the Great Crystal Waterfall had stopped sparkling, and its clear waters turned quiet. The jungle guardians needed a brave leader to restore the magical river of life!`,
      4: `A playful chatter sounded overhead as Barnaby, a tiny spider monkey with a leaf crown, swung down from a vine. "Welcome ${child.name}!" chattered Barnaby. "I'll show you the secret path to the Crystal Cave!"`,
      5: `Together, ${child.name} and Barnaby bounded over mossy stepping stones and marched along winding forest trails. Colorful macaws sang cheerful tunes high up in the emerald canopy.`,
      6: `Oh no! A giant, fluffy sleeping sloth named Barnaby Sr. was napping right across the cave entrance! He was snoring so deeply that not even a thunderclap could wake him.`,
      7: `Remembering how much fun ${interestList} was, ${child.name} played a catchy, upbeat melody on a hollow bamboo stick. The sloth smiled in his sleep, rolled over happily, and revealed the glowing crystal lever!`,
      8: `With a satisfying click, the waterfalls burst back into radiant, sparkling colors! All the forest animals crowned ${child.name} as the Official Jungle Guardian with a grand tropical fruit celebration.`
    };
    return pages[pageNum] || pages[1];
  }

  // Ocean fallback
  const pages: Record<number, string> = {
    1: `On a warm sunny afternoon, ${child.name}, a curiosity-filled ${child.age}-year-old who loved ${interestList}, sat by the ocean shore watching gentle azure waves tickle the white sand.`,
    2: `A sparkling glint caught ${child.name}'s eye in the tidepool—a magical rainbow seashell! As ${child.name} held it up, a bubble of fresh air surrounded them, enabling a dive right into the deep sea.`,
    3: `Deep under the blue waters, ${child.name} noticed that the mother sea turtle was worried—her glowing baby pearl had tumbled into the deep kelp maze!`,
    4: `"Need a hand?" chimed Bubbles, a glowing dolphin who did three playful flips in the water. "I know these ocean currents like the back of my fin, ${child.name}!"`,
    5: `Gliding gracefully together past luminescent coral reefs and glowing jellyfish, ${child.name} felt like a true underwater ocean knight gliding through liquid crystal.`,
    6: `A sudden dark ocean current started spinning around the kelp forest entrance, making it hard to swim straight toward the pearl.`,
    7: `Using smooth, steady swimming strokes and clever teamwork, ${child.name} navigated through the gentle current and untangled the precious pearl safely!`,
    8: `The entire reef burst into sparkling bubbles of applause! ${child.name} was honored with an underwater sea-shield badge, forever known as the Great Ocean Hero.`
  };
  return pages[pageNum] || pages[1];
}

function createGermanFallbackPageText(template: Template, child: ChildDetails, pageNum: number): string {
  const interestList = child.interests.length > 0 ? child.interests.join(' und ') : 'Abenteuer';

  if (template.genre === 'space') {
    const pages: Record<number, string> = {
      1: `In einer sternenklaren Nacht saß ${child.name}, ein mutiges ${child.age}-jähriges Kind, das ${interestList} liebte, im gemütlichen Zimmer und blickte durch ein glänzendes Teleskop. Draußen funkelt der Himmel mit Millionen kosmischen Lichter, die nach Abenteuern riefen.`,
      2: `Als ${child.name} in den Garten trat, entdeckte unser Held etwas Außergewöhnliches neben dem Blumenbeet: einen kleinen, sanft leuchtenden gefallenen Stern namens Sterni! Er flüsterte leise, dass er Hilfe brauchte, um nach Hause zu finden.`,
      3: `"Keine Sorge, Sterni!" rief ${child.name} begeistert und setzte einen silbernen Weltraumhelm auf. "Zusammen starten wir die größte kosmische Mission aller Zeiten!"`,
      4: `Auf dem Mondpfad traf ${child.name} Cosmo, einen fröhlichen Weltraumwelpen mit leuchtender Sternenbrille. Cosmo wedelte aufgeregt und bot an, den Weg durch die Sternennebel zu zeigen.`,
      5: `Hand in Hand sausten ${child.name}, Sterni und Cosmo an den goldenen Ringen des Saturns vorbei. Sie lachten herzlich, als bunte kosmische Seifenblasen von ihren Raketenstiefeln hüpften.`,
      6: `Plötzlich versperrte ein wirbelndes Asteroidenfeld den Weg zum Sternenberg! Der Pfad war knifflig, aber ${child.name} blieb ganz ruhig und beobachtete den Rhythmus der schwebenden Felsen.`,
      7: `Mit schlauem Nachdenken und Geschicklichkeit, inspiriert von der Liebe zu ${interestList}, führte ${child.name} das Team sicher durch das Labyrinth. Mit einem gewaltigen Sprung setzte ${child.name} Sterni zurück an seinen Platz im Sternbild!`,
      8: `Der gesamte Nachthimmel erstrahlte in einem spektakulären Sternschnuppen-Feuerwerk zu Ehren von ${child.name}s Mut! Gemütlich im Bett lächelte ${child.name} voller Wärme, bereit für das nächste magische Abenteuer.`
    };
    return pages[pageNum] || pages[1];
  }

  if (template.genre === 'jungle') {
    const pages: Record<number, string> = {
      1: `Nahe am Rande eines uralten Zauberwaldes lebte ${child.name}, ein energiegeladenes ${child.age}-jähriges Kind, das Erkundungen und ${interestList} liebte. Heute schienen die riesigen Bäume in einer geheimen goldenen Melodie zu summen.`,
      2: `Beim Beiseiteschieben großer Farnblätter entdeckte ${child.name} einen leuchtenden Torbogen aus Stein, umrankt von Orchideen. Dahinter lag ein verzauberter Regenwald voller Wunder.`,
      3: `In der Ferne hatte der Große Kristall-Wasserfall aufgehört zu funkeln, und das Wasser stand still. Die Tiere des Dschungels brauchten einen mutigen Helden!`,
      4: `Ein fröhliches Kichern erklang von oben: Barnaby, ein kleiner Äffchen mit einer Blätterkrone, schwang herunter. "Willkommen ${child.name}! Ich zeige dir den geheimen Weg zur Höhle!"`,
      5: `Gemeinsam hüpften ${child.name} und Barnaby über moosige Steine und marschierten entlang windender Pfade. Bunte Papageien sangen fröhliche Lieder hoch oben im smaragdgrünen Blätterdach.`,
      6: `Oh nein! Ein riesiges, flauschiges Faultier schlief tief und fest direkt vor dem Höhleneingang und versperrte den Weg!`,
      7: `Erinnert an die Freude an ${interestList}, spielte ${child.name} eine fröhliche Melodie auf einer Flöte. Das Faultier lächelte im Schlaf, rollte sich beiseite und gab den magischen Schalter frei!`,
      8: `Mit einem sanften Klick erstrahlte der Wasserfall wieder in allen Regenbogenfarben! Alle Dschungeltiere krönten ${child.name} zum offiziellen Wächter des Dschungels.`
    };
    return pages[pageNum] || pages[1];
  }

  // Ocean German Fallback
  const pages: Record<number, string> = {
    1: `An einem sonnigen Nachmittag saß ${child.name}, ein neugieriges ${child.age}-jähriges Kind, das ${interestList} liebte, am Meeresstrand und beobachtete die sanften blauen Wellen.`,
    2: `Ein magisches Funkeln fiel ${child.name} ins Auge: eine Regenbogen-Zaubermuschel! Als ${child.name} sie hochhielt, entstand eine Luftblase, die das Abtauchen in die Tiefsee ermöglichte.`,
    3: `Tief unter Wasser bemerkte ${child.name}, dass die Schildkrötenmutter traurig war—ihre leuchtende Baby-Perle war im Kelp-Labyrinth verloren gegangen!`,
    4: `"Brauchst du Hilfe?" fragte Bubbles, ein leuchtender Delphin mit einem fröhlichen Sprung. "Ich kenne diese Meeresströmungen wie meine eigene Flosse, ${child.name}!"`,
    5: `Gemeinsam schwebten sie an bunten Korallenriffen und leuchtenden Quallen vorbei. ${child.name} fühlte sich wie ein echter Unterwasser-Held.`,
    6: `Eine plötzliche Meeresströmung begann zu wirbeln und machte es schwer, direkt zur Perle zu schwimmen.`,
    7: `Mit ruhigen Schwimmzügen und klugem Teamwork steuerte ${child.name} sicher durch die Strömung und befreite die Perle unversehrt!`,
    8: `Das gesamte Korallenriff brach in jubelnde Unterwasser-Blasen aus! ${child.name} wurde mit dem Meeres-Heldenorden ausgezeichnet.`
  };
  return pages[pageNum] || pages[1];
}
