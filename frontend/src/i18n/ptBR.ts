const ROLE_LABELS: Record<string, string> = {
  LIBERAL: "Liberal",
  FASCIST: "Fascista",
  HITLER: "Hitler",
};

const DECK_LABELS: Record<string, string> = {
  DRAW: "compra",
  DISCARD: "descarte",
};

export const roleLabel = (role?: string): string => {
  if (!role) {
    return "";
  }
  return ROLE_LABELS[role] || role;
};

export const partyLabel = roleLabel;

export const deckLabel = (deckType: string): string => {
  return DECK_LABELS[deckType] || deckType.toLowerCase();
};
