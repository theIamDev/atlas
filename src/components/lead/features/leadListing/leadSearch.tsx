"use client";

import React, { useState, useEffect } from "react";
import SearchBox from "@/components/ui/search";
import { useApiContext } from "@/packages/apiServices/apiContext";
import { apiPaths } from "../../urls";
import { useRouter, usePathname } from "next/navigation";

type Lead = {
  id: number;
  name: string;
  email: string;
  contact: string;
};

const LeadSearch = () => {
  const { callApi } = useApiContext();
  const [searchTerm, setSearchTerm] = useState("");
  const [searchResults, setSearchResults] = useState<Lead[]>([]);
  const [isLoading, setLoading] = useState<boolean>(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const delay = setTimeout(async () => {
      setLoading(true);
      if (searchTerm.trim()) {
        const res = await callApi({
          method: "GET",
          server: "BACKEND",
          endpoint: `${apiPaths.LEAD_SEARCH}?s=${encodeURIComponent(searchTerm)}`,
        });
        setSearchResults(res?.data);
        setLoading(false);
      } else {
        setSearchResults([]);
        setLoading(false);
      }
    }, 300);
    return () => clearTimeout(delay);
  }, [searchTerm]);

  const handle_select = (item: any) => {
    router.push(`${pathname}/${item.id}`);
  };

  return (
    <SearchBox
      isLoading={isLoading}
      searchResults={searchResults}
      setSearchTerm={setSearchTerm}
      displayKeys={["name", "email", "contact"]}
      onSelect={(item) => handle_select(item)}
      placeholder="Search leads by name, email, or phone"
    />
  );
};

export default LeadSearch;
