import { useQueryStates } from "nuqs";
import {
  createLoader,
  type Options,
  parseAsString,
  parseAsStringLiteral,
} from "nuqs/server";

const searchParams = {
  c: parseAsString.withDefault("all"),
  q: parseAsString.withDefault(""),
};

export const loadFilters = createLoader(searchParams);

export const useFilters = (options: Options = {}) =>
  useQueryStates(searchParams, {
    ...options,
    shallow: false,
  });
