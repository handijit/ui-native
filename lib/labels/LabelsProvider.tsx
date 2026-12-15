import type { ReactElement } from "react";
import { createContext, useContext, useMemo } from "react";
import type { ReactNode } from "react";

import { DEFAULT_LABELS } from "./labels";
import type { Labels } from "./labels";

const LabelsContext = createContext<Labels>(DEFAULT_LABELS);

export type LabelsProviderProps = {
  children: ReactNode;
  /** The strings to change; the rest keep the Turkish defaults. Keep the object stable. */
  labels: Partial<Labels>;
};

export const LabelsProvider = ({
  children,
  labels,
}: LabelsProviderProps): ReactElement => {
  const merged = useMemo(() => ({ ...DEFAULT_LABELS, ...labels }), [labels]);
  return (
    <LabelsContext.Provider value={merged}>{children}</LabelsContext.Provider>
  );
};

export const useLabels = (): Labels => useContext(LabelsContext);
