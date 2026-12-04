import HeroScene from "@/components/hero-scene-wrapper";
const HeroScene = dynamic(() => import("@/components/hero-scene"), { ssr: false, loading: () => <div className="grid" /> });
