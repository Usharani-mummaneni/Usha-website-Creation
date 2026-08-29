export interface SacredMantra {
  deity: string;
  templeMatch?: string[];
  sanskrit: string;
  transliteration: string;
  meaning: string;
  significance: string;
  audioPronunciationNotes: string;
  recommendedChants: number;
  blessingPhalam: string;
}

export const SACRED_MANTRAS: Record<string, SacredMantra> = {
  Shiva: {
    deity: 'Lord Shiva (Mahadev)',
    sanskrit: 'ॐ नमः शिवाय',
    transliteration: 'Om Namah Shivaya',
    meaning: 'I bow to Lord Shiva, the supreme auspicious consciousness who dissolves ignorance and bestows liberation.',
    significance: 'The Panchakshari Mantra purifies the five primal elements (Earth, Water, Fire, Air, Space) within the devotee.',
    audioPronunciationNotes: 'Ohm Nah-mah Shee-vah-yah',
    recommendedChants: 108,
    blessingPhalam: 'May the eternal grace of Lord Shiva dissolve all fears, grants inner tranquility, and illuminate your spiritual path with the light of eternal wisdom.',
  },
  Mahamrityunjaya: {
    deity: 'Kashi Vishwanath (Lord Shiva)',
    sanskrit: 'ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम्। उर्वारुकमिव बन्धनान्मृत्योर्मुक्षीय मामृतात्॥',
    transliteration: 'Om Tryambakam Yajamahe Sugandhim Pushti-Vardhanam | Urvarukamiva Bandhanan Mrityor Mukshiya Maamritat ||',
    meaning: 'We venerate the Three-Eyed Lord who is fragrant and nourishes all beings. May He liberate us from mortality and spiritual bondages, as effortlessly as a ripe cucumber is severed from its vine, and lead us to immortality.',
    significance: 'The supreme life-nourishing and fear-dispelling Vedic mantra from the Rigveda, traditionally chanted at Kashi for Moksha and health.',
    audioPronunciationNotes: 'Ohm Try-am-ba-kam Ya-jaa-ma-hay Soo-gan-dhim Poosh-ti-var-dha-nam...',
    recommendedChants: 108,
    blessingPhalam: 'May Lord Vishwanath protect you and your loved ones from all untimely tribulations, conferring vital energy, longevity, and peaceful equanimity.',
  },
  Vishnu: {
    deity: 'Lord Venkateswara / Balaji & Maha Vishnu',
    sanskrit: 'ॐ नमो भगवते वासुदेवाय',
    transliteration: 'Om Namo Bhagavate Vasudevaya',
    meaning: 'Salutations to the Supreme Lord Vasudeva (Vishnu), the omnipresent indweller of all hearts and preserver of the universe.',
    significance: 'The sacred 12-syllable Dvadasakshari mantra that invokes universal protection, auspicious fortune, and liberation.',
    audioPronunciationNotes: 'Ohm Nah-moh Bhah-gah-vah-tay Vaa-soo-day-vaay-yah',
    recommendedChants: 108,
    blessingPhalam: 'May Lord Balaji bestow upon you unyielding righteousness, abundance, auspicious grace in your household, and fulfillment of your pure sankalpa.',
  },
  Jagannath: {
    deity: 'Lord Jagannath (Puri)',
    sanskrit: 'नीलाचलनिवासाय नित्याय परमात्मने। बलभद्रसुभद्राभ्यां जगन्नाथाय ते नमः॥',
    transliteration: 'Nilachala Nivasaya Nityaya Paramatmane | Balabhadra Subhadrabhyam Jagannathaya Te Namah ||',
    meaning: 'Salutations to Lord Jagannath, the eternal Supreme Soul dwelling on Nilachala (the Blue Mountain), accompanied by Balabhadra and Subhadra.',
    significance: 'Chanted during the divine Ratha Yatra and Mahaprasad offering for unconditional love and universal brotherhood.',
    audioPronunciationNotes: 'Nee-laa-cha-la Nee-vaa-saa-ya Nith-yaa-ya Pa-ra-maat-ma-nay...',
    recommendedChants: 108,
    blessingPhalam: 'May the compassionate Lord of the Universe shower His boundless affection upon you, removing sorrow and guiding every step of your sacred journey.',
  },
  Devi: {
    deity: 'Maa Durga / Kamakhya / Meenakshi (Divine Mother)',
    sanskrit: 'सर्वमङ्गलमाङ्गल्ये शिवे सर्वार्थसाधिके। शरण्ये त्र्यम्बके गौरि नारायणि नमोऽस्तु ते॥',
    transliteration: 'Sarva Mangala Mangalye Shive Sarvartha Sadhike | Sharanye Tryambake Gauri Narayani Namo-stute ||',
    meaning: 'Salutations to You, O Divine Mother, the most auspicious of all that is auspicious, the fulfiller of all pure objectives, the eternal refuge and giver of grace.',
    significance: 'Invokes the maternal protective shelter of Shakti for courage, domestic harmony, and victory over inner negativity.',
    audioPronunciationNotes: 'Sar-va Man-ga-la Maan-gal-yay Shee-vay Sar-vaar-tha Saa-dhi-kay...',
    recommendedChants: 108,
    blessingPhalam: 'May Maa Durga and the Divine Mother surround you with a celestial shield of protection, granting fearlessness, mental clarity, and auspicious joy.',
  },
  Hanuman: {
    deity: 'Sankat Mochan Hanuman',
    sanskrit: 'मनोजवं मारुततुल्यवेगं जितेन्द्रियं बुद्धिमतां वरिष्ठम्। वातात्मजं वानरयूथमुख्यं श्रीरामदूतं शरणं प्रपद्ये॥',
    transliteration: 'Manojavam Maruta-Tulya-Vegam Jitendriyam Buddhimatam Varishtham | Vatatmajam Vanarayuthamukhyam Shri Rama Dootam Sharanam Prapadye ||',
    meaning: 'I seek refuge in Lord Hanuman, the swift messenger of Shri Rama, who possesses speed like the mind and wind, mastery over the senses, supreme intellect, and boundless courage.',
    significance: 'Dispels planetary doshas, fear, anxiety, and physical ailments; traditionally recited at Sankat Mochan Varanasi.',
    audioPronunciationNotes: 'Mah-noh-ja-vam Maa-roo-ta Tul-ya Vay-gam...',
    recommendedChants: 108,
    blessingPhalam: 'May Sri Sankat Mochan Hanuman eliminate every hurdle from your endeavors, infusing your spirit with unshakeable fortitude, humility, and devoted strength.',
  },
  Rama: {
    deity: 'Lord Rama (Ayodhya Ram Janmabhoomi)',
    sanskrit: 'श्री राम जय राम जय जय राम',
    transliteration: 'Shri Rama Jaya Rama Jaya Jaya Rama',
    meaning: 'Victory to Lord Rama, embodiment of Dharma, truth, compassion, and divine grace.',
    significance: 'The Taraka Mantra that cleanses the chitta (subconscious mind) and elevates spiritual awareness to the highest peace.',
    audioPronunciationNotes: 'Shree Raa-ma Ja-ya Raa-ma Ja-ya Ja-ya Raa-ma',
    recommendedChants: 108,
    blessingPhalam: 'May Bhagwan Sri Ram bless your life with righteous triumph, steady wisdom, purity of conduct, and unwavering peace in all seasons.',
  },
  Surya: {
    deity: 'Surya Dev (Sacred Morning Arghya)',
    sanskrit: 'ॐ सूर्याय नमः। ॐ घृणिः सूर्य आदित्यो न मोऽस्तु ते॥',
    transliteration: 'Om Suryaya Namah | Om Ghrinih Surya Adityo Namostute ||',
    meaning: 'Salutations to the Sun God, the radiant eye of the cosmos, the giver of light, health, and cosmic vital prana.',
    significance: 'Offered during early dawn snana at Varanasi and Haridwar ghats for physical vitality, vision, and mental brilliance.',
    audioPronunciationNotes: 'Ohm Soor-yaa-ya Na-mah...',
    recommendedChants: 12,
    blessingPhalam: 'May the golden radiance of the rising Sun awaken your soul, infusing your life with vibrant health, clarity, and renewed spiritual vigor.',
  },
};

export function getMantraForDeity(deityName: string, templeName?: string): SacredMantra {
  const name = (deityName || '').toLowerCase();
  const tName = (templeName || '').toLowerCase();

  if (tName.includes('vishwanath') || tName.includes('kashi') || name.includes('shiva') || name.includes('jyotirlinga') || name.includes('kedarnath') || name.includes('mahakal') || name.includes('somnath') || name.includes('rameswaram') || name.includes('omkareshwar')) {
    return tName.includes('vishwanath') ? SACRED_MANTRAS.Mahamrityunjaya : SACRED_MANTRAS.Shiva;
  }
  if (name.includes('hanuman') || tName.includes('sankat mochan')) {
    return SACRED_MANTRAS.Hanuman;
  }
  if (name.includes('rama') || tName.includes('ayodhya') || tName.includes('janmabhoomi')) {
    return SACRED_MANTRAS.Rama;
  }
  if (name.includes('devi') || name.includes('durga') || name.includes('shakti') || name.includes('kamakhya') || name.includes('meenakshi') || name.includes('kali')) {
    return SACRED_MANTRAS.Devi;
  }
  if (name.includes('jagannath') || tName.includes('puri')) {
    return SACRED_MANTRAS.Jagannath;
  }
  if (name.includes('surya') || name.includes('ganga') || tName.includes('ghat')) {
    return SACRED_MANTRAS.Surya;
  }
  return SACRED_MANTRAS.Vishnu;
}
