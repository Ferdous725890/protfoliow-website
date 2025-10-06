import { Button } from "@/components/ui/button"
import { CardDemo } from "./component/navigation_bar/card";
import Portfolio from "@/components/HeroSection/banner";
import Skill, { SkillsSection } from "./component/tech/skills";

export default function Home() {
  return (
 <>
 <Portfolio></Portfolio>
<SkillsSection></SkillsSection>
 </>
  );
}
