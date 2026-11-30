import ErrorBoundary from "./components/ErrorBoundary";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Twins from "./components/Twins";
import Timeline from "./components/Timeline";
import Cake from "./components/Cake";
import Receipts from "./components/Receipts";
import Song from "./components/Song";
import Footer from "./components/Footer";

export default function App() {
  return (
    <ErrorBoundary>
      <Nav />
      <main>
        <ErrorBoundary inline>
          <Hero />
        </ErrorBoundary>
        <ErrorBoundary inline>
          <Twins />
        </ErrorBoundary>
        <ErrorBoundary inline>
          <Timeline />
        </ErrorBoundary>
        <ErrorBoundary inline>
          <Cake />
        </ErrorBoundary>
        <ErrorBoundary inline>
          <Receipts />
        </ErrorBoundary>
        <ErrorBoundary inline>
          <Song />
        </ErrorBoundary>
      </main>
      <ErrorBoundary inline>
        <Footer />
      </ErrorBoundary>
    </ErrorBoundary>
  );
}
