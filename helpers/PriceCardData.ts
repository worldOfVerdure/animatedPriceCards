import * as cardBtns from './priceCardBtnData.ts'
import PriceCardData from "./PriceCardClass.ts";

const PriceCardTier1 = new PriceCardData(
  'Single Session',
  'One time session to address any concerns',
  ['Support needs', 'Doctor appointment scripting'],
  '$75 / 30 minutes',
  '#2a2b78',
  'linear-gradient(135deg, #2a2b78, #5f5fa3)',
  cardBtns.Tier1Btns
);

const PriceCardTier2 = new PriceCardData(
  'Book a Party',
  'Invite 2-10 to learn about supporting their cycles and/or menopause journey',
  [
    'Choose time, date, mood, menu, guest list',
    'At your home or community meeting space',
    'Tell me your vibe and let\'s work with that!',
  ],
  '$10 / person | 60-90 minutes',
  '#7d151c',
  'linear-gradient(135deg, #7d151c, #c03c45)',
  cardBtns.Tier2Btns
);

const PriceCardTier3 = new PriceCardData(
  'Seasonal Package- 4 Sessions',
  'Private tracking form template to automate and privatize your tracking over the course of 3 months',
  [
    'Four, 1-hour sessions (in person or virtual)',
    'Planning, support, and problem solving',
    'Empowering scripting for hard conversations',
    'Predict your unique needs and signals'
  ],
  '$695 / 3 months',
  '#b43cb0ff',
  'linear-gradient(135deg, #b43cb0ff, #db91d5ff)',
  cardBtns.Tier3Btns
);

const priceCards = [PriceCardTier1, PriceCardTier2, PriceCardTier3] as const;

export default priceCards;
