




import SpeakersHero from "../../components/speakers/SpeakersHero";
import SpeakerIntro from "../../components/speakers/SpeakerIntro";
import SpeakerDirectory from "../../components/speakers/SpeakerDirectory";
import SpeakerContent from "../../components/speakers/SpeakerContent";

export default function SpeakersPage() {
  return (
    <main className="min-h-screen">
      <SpeakersHero />

      <SpeakerIntro />

      <SpeakerDirectory />

      <SpeakerContent />
    </main>
  );
}
