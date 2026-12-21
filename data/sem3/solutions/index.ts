import { buscomSolutions } from "./buscom";
import { linearAlgebraSolutions } from "./linear-algebra";
import { tocSolutions } from "./toc";
import { networkingSolutions } from "./networking";
import { algorithmsSolutions } from "./algorithms";

export const SEM3_SOLUTIONS: Record<string, string> = {
  ...buscomSolutions,
  ...linearAlgebraSolutions,
  ...tocSolutions,
  ...networkingSolutions,
  ...algorithmsSolutions,
};

export function findSolution(ids: string[]): string | undefined {
  for (const id of ids) {
    const sol = SEM3_SOLUTIONS[id];
    if (sol) return sol;
  }
  return undefined;
}
