import { useContext } from "react";
import { ComposedDropdownContext } from "./composed-dropdown-context";

export const useComposedDropdownContext = () =>
  useContext(ComposedDropdownContext);
