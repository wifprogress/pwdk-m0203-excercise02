import Navbar from "./components/ui/Navbar";
import HeroSection from "./components/section/HeroSection";
import ProfileSection from "./components/section/ProfileSection";
import IdeaSection from "./components/section/IdeaSection";

export default function App() {
  return (
    <div className="page-wrapper">
      <Navbar />
      <main>
        <HeroSection />
        <ProfileSection />
        <IdeaSection />
      </main>
    </div>
  );
}
