import Head from "next/head";
import type { GetServerSideProps, InferGetServerSidePropsType } from "next";
import { useEffect, useState } from "react";

import { HEADER_NAV_ITEMS } from "@/config/navigation";
import { Header } from "@/components/layout/Header/Header";
import { HeroSection } from "@/components/sections/Hero/HeroSection";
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

  const displayedContracts = searchQuery ? searchResults : latestContracts.slice(0, 6);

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
            <HeroSection onSearchSubmit={setSearchQuery} />
          </div>
        </section>

        <main className={styles.main}>
          <section id="latest-contracts">
            <h2>{searchQuery ? "Search Result" : "Latest Contracts Post"}</h2>
            <p>
              {searchQuery
                ? `Query: "${searchQuery}" | Found: ${displayedContracts.length}`
                : `Total: ${latestContracts.length}`}
            </p>
            {isSearching ? <p>Searching...</p> : null}
            <ul className={styles.list}>
              {displayedContracts.map((contract) => (
                <li key={contract.id}>
                  <strong>{contract.title}</strong>
                  <p>{contract.description}</p>
                  <p>{contract.company}</p>
                </li>
              ))}
            </ul>
          </section>
        </main>
      </div>
    </>
  );
}
