import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Gpus } from "@/components/sections/Gpus";
import { Hero } from "@/components/sections/Hero";
import { Lifecycle } from "@/components/sections/Lifecycle";
import { Playground } from "@/components/sections/Playground";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Stats } from "@/components/sections/Stats";
import { Stack } from "@/components/sections/Stack";
import { CommandPalette } from "@/components/ui/CommandPalette";
import { Navbar } from "@/components/ui/Navbar";

export default function Page() {
  return (
    <>
      <Navbar />
      <CommandPalette />
      <main id="main">
        <Hero />
        <About />
        <Playground />
        <Stack />
        <Gpus />
        <Lifecycle />
        <Projects />
        <Experience />
        <Skills />
        <Stats />
        <Contact />
      </main>
    </>
  );
}
