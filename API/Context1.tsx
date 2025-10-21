import axios from "axios";
import React, { createContext, useState, ReactNode, useEffect } from "react";
import { getNewsAPI, getSourceAPI } from "./api";

// Define the context type
interface AppContextType {
  news: any[]; // or you can replace `any` with a specific type later
  setNews: React.Dispatch<React.SetStateAction<any[]>>;

  category: string;
  setCategory: React.Dispatch<React.SetStateAction<any>>;

  index: number;
  setIndex: React.Dispatch<React.SetStateAction<number>>;

  fetchNews: () => Promise<void>;
  setSource: React.Dispatch<React.SetStateAction<any>>;
  FetchNewsfromSource?: () => Promise<void>;
}

// Create Context with default value
export const NewsContext = createContext<AppContextType | undefined>(undefined);

// Define Provider Props
interface AppProviderProps {
  children: ReactNode;
}

const Context: React.FC<AppProviderProps> = ({ children }) => {
  const [news, setNews] = useState<any[]>([]);
  const [category, setCategory] = useState<string>("entertainment");
  const [index, setIndex] = useState<number>(1);
  const [source, setSource] = useState<string>("");
  const [darkTheme, setDarkTheme] = useState();

  const FetchNewsfromSource = async () => {
    try {
      const { data } = await axios.get(getSourceAPI(source));

      setNews(data);
      setIndex(1);
    } catch (err) {
      console.log("Error fetching news from source:", err);
    }
  };

  const fetchNews = async (reset = category) => {
    const { data } = await axios.get(getNewsAPI(reset));
    setNews(data);
    setIndex(1);
  };

  useEffect(() => {
    fetchNews();
  }, [category]);

  useEffect(() => {
    FetchNewsfromSource();
  }, [source]);

  return (
    <NewsContext.Provider
      value={{
        news,
        setNews,
        category,
        setCategory,
        index,
        setIndex,
        fetchNews,
        setSource,
        FetchNewsfromSource,
        darkTheme,
        setDarkTheme,
      }}
    >
      {children}
    </NewsContext.Provider>
  );
};

export default Context;
