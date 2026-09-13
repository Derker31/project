import Image from "next/image";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import WaveSection from "./components/WaveSection";
import EventSection from "./components/EventSection";
import SeasonSection from "./components/ReasonSection";
import WorkShopSection from "./components/WorkShopSection";
import RegistrationForm from "./components/RegistrationForm";
import NetworkingSection from "./components/NetworkingSection";
import { Slider } from "radix-ui";
import SliderSection from "./components/SliderSection";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <WaveSection />
      <EventSection />
      <SeasonSection />
      <WorkShopSection />
      <NetworkingSection />
      <SliderSection />
      <RegistrationForm />
    </div>
  );
}
