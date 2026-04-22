import "./styles/globals.css";

import { AuthProvider }    from "./context/AuthContext";
import { NewsProvider }    from "./context/NewsContext";
import { AthleteProvider } from "./context/AthleteContext";
import { SportsProvider }  from "./context/SportsContext";
import { EventProvider }   from "./context/EventContext";
import Navbar         from "./components/ui/Navbar";
import Footer         from "./components/ui/Footer";
import HeroBanner     from "./components/sections/HeroBanner";
import VideoCountdown from "./components/sections/VideoCountdown";
import Sponsors       from "./components/sections/Sponsors";
import CallToAction   from "./components/sections/CallToAction";
import NewsPage       from "./pages/news/NewsPage";
import AthletePage    from "./pages/athletes/AthletePage";
import SportsPage     from "./pages/sports/SportsPage";
import EventsPage     from "./pages/events/EventsPage";

export default function App() {
  return (
    <AuthProvider>
      <EventProvider>
        <SportsProvider>
          <AthleteProvider>
            <NewsProvider>
              <Navbar />
              <main>
                {/* 1. Hero Banner */}
                <HeroBanner />

                {/* 2. Portal Berita & Media */}
                <NewsPage />

                {/* 3. Manajemen Event & Kompetisi */}
                <EventsPage />

                {/* 4. Manajemen Cabang Olahraga */}
                <SportsPage />

                {/* 5. Manajemen Atlet */}
                <AthletePage />

                {/* 6. Video Highlight + Countdown */}
                <VideoCountdown />

                {/* 7. Sponsor Showcase */}
                <Sponsors />

                {/* 8. Call to Action */}
                <CallToAction />
              </main>
              <Footer />
            </NewsProvider>
          </AthleteProvider>
        </SportsProvider>
      </EventProvider>
    </AuthProvider>
  );
}
