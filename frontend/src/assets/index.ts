import p1 from "./player-portraits/player-portrait-1.svg";
import p2 from "./player-portraits/player-portrait-2.svg";
import p3 from "./player-portraits/player-portrait-3.svg";
import p4 from "./player-portraits/player-portrait-4.svg";
import p5 from "./player-portraits/player-portrait-5.svg";
import p6 from "./player-portraits/player-portrait-6.svg";
import p7 from "./player-portraits/player-portrait-7.svg";
import p8 from "./player-portraits/player-portrait-8.svg";
import p9 from "./player-portraits/player-portrait-9.svg";
import p10 from "./player-portraits/player-portrait-10.svg";
import p11 from "./player-portraits/player-portrait-11.svg";
import p12 from "./player-portraits/player-portrait-12.svg";
import p13 from "./player-portraits/player-portrait-13.svg";
import p14 from "./player-portraits/player-portrait-14.svg";
import p15 from "./player-portraits/player-portrait-15.svg";
import p16 from "./player-portraits/player-portrait-16.svg";
import p17 from "./player-portraits/player-portrait-17.svg";
import p18 from "./player-portraits/player-portrait-18.svg";
import p19 from "./player-portraits/player-portrait-19.svg";
import p20 from "./player-portraits/player-portrait-20.svg";
import p_default from "./player-portraits/player-portrait-default.svg";
import twitter_icon from "./twitter-icon.svg";
import badge_img from "./badge.svg";

const portraits: Record<string, string> = {
  p_default,
  p1,
  p2,
  p3,
  p4,
  p5,
  p6,
  p7,
  p8,
  p9,
  p10,
  p11,
  p12,
  p13,
  p14,
  p15,
  p16,
  p17,
  p18,
  p19,
  p20,
};
export default portraits;

export const defaultPortrait = "p_default";

export const unlockedPortraits: string[] = [
  "p1",
  "p2",
  "p3",
  "p4",
  "p5",
  "p6",
  "p7",
  "p8",
  "p9",
  "p10",
];
export const lockedPortraits: string[] = [
  "p11",
  "p12",
  "p13",
  "p14",
  "p15",
  "p16",
  "p17",
  "p18",
  "p19",
  "p20",
];

export const portraitsAltText: Record<string, string> = {
  p_default: "Nenhum ícone selecionado.",
  p1: "Uma pessoa desconhecida em traje social elegante com gravata escura.",
  p2: "Uma pessoa desconhecida com um coque elegante escondida atrás de um grande leque.",
  p3: "Uma pessoa desconhecida com cabelo branco estiloso e suéter moderno.",
  p4: "Uma pessoa desconhecida com cabelos claros e cacheados usando um sobretudo escuro.",
  p5: "Uma pessoa desconhecida de cabelo curto e avental usando grandes brincos de argola.",
  p6: "Uma pessoa desconhecida com cabelo afro, suéter e colete.",
  p7: "Uma pessoa desconhecida de cabelos escuros usando uma blusa elegante.",
  p8: "Uma pessoa desconhecida de óculos grossos enrolada em um cachecol.",
  p9: "Uma pessoa desconhecida com cabelo despenteado usando uma jaqueta universitária.",
  p10: "Uma pessoa desconhecida de cabelo repartido usando fones de ouvido grandes.",
  p11: "Uma pessoa desconhecida com jaqueta de couro e bigode grosso.",
  p12: "Uma pessoa desconhecida com cabelos escuros e cacheados usando um sobretudo claro.",
  p13: "Uma pessoa desconhecida com óculos de leitura e um elegante chapéu de sol.",
  p14: "Uma pessoa desconhecida espiando por trás de um jornal.",
  p15: "Uma pessoa desconhecida, careca e barbada, usando um cardigã elegante.",
  p16: "Uma pessoa desconhecida com cabelos brancos e volumosos usando um distinto uniforme militar.",
  p17: "Uma pessoa desconhecida que definitivamente não é formada por duas crianças, uma sobre a outra.",
  p18: "Uma pessoa desconhecida com uma longa franja cobrindo metade do rosto.",
  p19: "Um gato.",
  p20: "Uma pessoa desconhecida e inquietante, encoberta pela escuridão.",
};

export const badge = badge_img;
export const twitterIcon = twitter_icon;
