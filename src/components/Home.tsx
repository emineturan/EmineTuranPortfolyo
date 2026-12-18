import { AboutHero } from './AboutHero';
import { Experience } from './Experience';
import { SelectedProjects } from './SelectedProjects';
import { Certificates } from './Certificates';
import { Education } from './Education';

// Ana sayfanın bölüm sırası burada görünür; içerikler veri dosyalarından gelir.
export function Home() {
  return (
    <>
      <AboutHero />
      <Experience />
      <SelectedProjects />
      <Certificates />
      <Education />
    </>
  );
}
