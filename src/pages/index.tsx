import Head from "next/head";
import type { GetServerSideProps, InferGetServerSidePropsType } from "next";
import { useEffect, useState } from "react";

import { HEADER_NAV_ITEMS } from "@/config/navigation";
import { Footer } from "@/components/layout/Footer/Footer";
import { Header } from "@/components/layout/Header/Header";
import { HeroSection } from "@/components/sections/Hero/HeroSection";
import { HowItWorksSection } from "@/components/sections/HowItWorks/HowItWorksSection";
import { LatestContractsSection } from "@/components/sections/LatestContracts/LatestContractsSection";
import { PeopleLovedSection } from "@/components/sections/PeopleLoved/PeopleLovedSection";
import styles from "@/styles/Home.module.scss";
import type {
  Contract,
  ContractsApiResponse,
  SearchApiResponse,
  SearchResultContract,
} from "@/types/contract";

type HomeProps = {
  latestContracts: Contract[];
};

export const getServerSideProps: GetServerSideProps<HomeProps> = async ({
  req,
}) => {
  const protocol = (req.headers["x-forwarded-proto"] as string) ?? "http";
  const host = req.headers.host;

  if (!host) {
    return { props: { latestContracts: [] } };
  }

  const response = await fetch(`${protocol}://${host}/api/contracts`, {
    method: "POST",
  });
  const payload = (await response.json()) as ContractsApiResponse;

  return {
    props: {
      latestContracts: payload.contracts ?? [],
    },
  };
};

export default function Home({
  latestContracts,
}: InferGetServerSidePropsType<typeof getServerSideProps>) {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<SearchResultContract[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    if (!searchQuery) {
      setSearchResults([]);
      setIsSearching(false);
      return;
    }

    let isCancelled = false;
    const fetchSearch = async () => {
      setIsSearching(true);
      try {
        const response = await fetch("/api/search", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ query: searchQuery }),
        });
        const payload = (await response.json()) as SearchApiResponse;
        if (!isCancelled) {
          setSearchResults(payload.results ?? []);
        }
      } catch {
        if (!isCancelled) {
          setSearchResults([]);
        }
      } finally {
        if (!isCancelled) {
          setIsSearching(false);
        }
      }
    };

    void fetchSearch();
    return () => {
      isCancelled = true;
    };
  }, [searchQuery]);

  const displayedContracts: SearchResultContract[] = searchQuery
    ? searchResults
    : latestContracts;
  const isSearchMode = searchQuery.trim().length > 0;
  const handleSearchSubmit = (value: string) => {
    setSearchQuery(value.trim());
  };

  useEffect(() => {
    if (!searchQuery || isSearching) return;
    const timer = requestAnimationFrame(() => {
      const target = document.getElementById("latest-contracts");
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    return () => cancelAnimationFrame(timer);
  }, [searchQuery, isSearching]);

  return (
    <>
      <Head>
        <title>Contracts Portal</title>
        <meta name="description" content="SSR contracts test task setup" />
      </Head>

      <div className={styles.page}>
        <section id="top" className={styles.firstScreen}>
          <Header logoText="TEST TASK" navItems={HEADER_NAV_ITEMS} />
          <div className={styles.heroWrap}>
            <HeroSection onSearchSubmit={handleSearchSubmit} />
          </div>
        </section>

        <main className={styles.main}>
          {isSearchMode ? (
            <LatestContractsSection
              contracts={displayedContracts}
              searchQuery={searchQuery}
              isSearching={isSearching}
              mode="search"
            />
          ) : (
            <>
              <LatestContractsSection
                contracts={displayedContracts}
                searchQuery={searchQuery}
                isSearching={isSearching}
                mode="latest"
              />
              <HowItWorksSection />
              <PeopleLovedSection />
            </>
          )}
        </main>

        <Footer />
      </div>
    </>
  );
}
