import { useContext } from "react";
import { SavedContext } from "./SavedContextValue";

export const useSaved = () => useContext(SavedContext);
