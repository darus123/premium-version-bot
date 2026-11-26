export const SQUAD_SIZE = 4;
export const MAX_BOT_GENERATION_COUNT = 50;

export interface SquadAssignment {
  squadNumber: number;
  slotInSquad: number;
  isLeader: boolean;
  roleLabelBn: string;
  shortRoleLabelBn: string;
}

export function getSquadAssignment(index: number, squadSize: number = SQUAD_SIZE): SquadAssignment {
  const safeSize = Math.max(1, Math.floor(squadSize));
  const safeIndex = Math.max(0, Math.floor(index));
  const squadNumber = Math.floor(safeIndex / safeSize) + 1;
  const slotInSquad = (safeIndex % safeSize) + 1;
  const isLeader = slotInSquad === 1;

  return {
    squadNumber,
    slotInSquad,
    isLeader,
    roleLabelBn: isLeader
      ? `স্কোয়াড #${squadNumber} লিডার (Leader)`
      : `স্কোয়াড #${squadNumber} মেম্বার #${slotInSquad}`,
    shortRoleLabelBn: isLeader
      ? `👑 স্কোয়াড #${squadNumber} লিডার`
      : `স্কোয়াড #${squadNumber} মেম্বার #${slotInSquad}`,
  };
}

export function partitionIntoSquads<T>(items: T[], squadSize: number = SQUAD_SIZE): T[][] {
  const safeSize = Math.max(1, Math.floor(squadSize));
  const squads: T[][] = [];
  for (let i = 0; i < items.length; i += safeSize) {
    squads.push(items.slice(i, i + safeSize));
  }
  return squads;
}

export function getActiveRunningCount(
  totalAccounts: number,
  isRunning: boolean,
  isGenerating: boolean,
  generatingCount: number = 4
): number {
  if (isRunning) {
    return Math.max(0, totalAccounts);
  }
  if (isGenerating) {
    return Math.max(1, generatingCount);
  }
  return 0;
}

export function clampBotGenerationCount(rawCount: unknown): number {
  const parsed = typeof rawCount === "number" ? rawCount : parseInt(String(rawCount ?? ""), 10);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    return 4;
  }
  return Math.max(1, Math.min(MAX_BOT_GENERATION_COUNT, Math.floor(parsed)));
}
