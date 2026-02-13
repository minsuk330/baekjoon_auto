const TIERS = [
  'Unrated',
  'Bronze V', 'Bronze IV', 'Bronze III', 'Bronze II', 'Bronze I',
  'Silver V', 'Silver IV', 'Silver III', 'Silver II', 'Silver I',
  'Gold V', 'Gold IV', 'Gold III', 'Gold II', 'Gold I',
  'Platinum V', 'Platinum IV', 'Platinum III', 'Platinum II', 'Platinum I',
  'Diamond V', 'Diamond IV', 'Diamond III', 'Diamond II', 'Diamond I',
  'Ruby V', 'Ruby IV', 'Ruby III', 'Ruby II', 'Ruby I',
];

const TIER_EMOJI = {
  Unrated: '',
  Bronze: '\u{1F7E4}',
  Silver: '\u{26AA}',
  Gold: '\u{1F7E1}',
  Platinum: '\u{1F7E2}',
  Diamond: '\u{1F535}',
  Ruby: '\u{1F534}',
};

export function getTierName(level) {
  return TIERS[level] || 'Unrated';
}

export function getTierEmoji(level) {
  const tierName = getTierName(level);
  const tierGroup = tierName.split(' ')[0];
  return TIER_EMOJI[tierGroup] || '';
}
