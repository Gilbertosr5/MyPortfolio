import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Career } from './components/Career';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { useGitHub } from './hooks/useGitHub';

function App() {
  const { repos, status, isFeatured } = useGitHub();

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Career />
        <Projects repos={repos} status={status} isFeatured={isFeatured} />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
