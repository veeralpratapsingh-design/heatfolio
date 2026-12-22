import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { HomeLink, StateCard } from "@/components/site/StateCard";

export default function NotFound() {
  return (
    <>
      <Header />
      <main>
        <StateCard title="This page doesn’t exist" text="The link may be old or mistyped.">
          <HomeLink />
        </StateCard>
      </main>
      <Footer />
    </>
  );
}
