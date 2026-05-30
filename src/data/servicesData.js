import { 
  IoTvOutline, 
  IoCameraOutline, 
  IoMegaphoneOutline, 
  IoGlobeOutline, 
  IoLayersOutline, 
  IoColorPaletteOutline, 
  IoShareSocialOutline, 
  IoCodeSlashOutline, 
  IoFilmOutline, 
  IoBrushOutline, 
  IoPeopleOutline, 
  IoSearchOutline, 
  IoLogoFacebook, 
  IoStarOutline, 
  IoBookOutline, 
  IoDocumentTextOutline, 
  IoPencilOutline, 
  IoSchoolOutline, 
  IoPlayOutline, 
  IoNewspaperOutline, 
  IoStorefrontOutline 
} from 'react-icons/io5';

export const servicesCategories = [
  { id: 'all', name: 'All Services' },
  { id: 'ads', name: 'Ads & Production' },
  { id: 'marketing', name: 'Digital Marketing' },
  { id: 'design', name: 'Design & Web' },
  { id: 'scripts', name: 'Scripts & Content' },
];

export const servicesData = [
  // Ads & Production
  {
    id: 'tvc-ads',
    title: 'TVC Ads',
    category: 'ads',
    icon: IoTvOutline,
    description: 'High-end television commercials tailored to elevate your brand presence on prime channels, shot with cinema-grade equipment and compelling narratives.',
    features: ['Cinema-grade camera rigs', 'Storyboard scripting', 'Broadcast standards compliance', 'Prime time targeting']
  },
  {
    id: 'brand-shoots',
    title: 'Brand Shoots',
    category: 'ads',
    icon: IoCameraOutline,
    description: 'Stunning premium photography and video shoots highlighting product quality, core company values, and professional team portraits.',
    features: ['High-resolution studio setups', 'Professional art direction', 'Multi-platform optimization', 'Creative set design']
  },
  {
    id: 'promotional-ads',
    title: 'Promotional Ads',
    category: 'ads',
    icon: IoMegaphoneOutline,
    description: 'High-conversion short-form promotional videos and banners designed specifically to boost sales, promote events, or launch new products.',
    features: ['Direct-response style copy', 'Engaging micro-animations', 'A/B testing visual assets', 'Quick-turnaround delivery']
  },
  {
    id: 'editing',
    title: 'Editing & Post-Prod',
    category: 'ads',
    icon: IoFilmOutline,
    description: 'Precision editing, visual effects, flawless color grading, and crisp sound design that turns raw footage into cinematic masterpieces.',
    features: ['DaVinci Resolve grading', 'Premium sound design', 'Visual effects (VFX)', 'Dynamic motion graphics']
  },
  {
    id: 'graphic-design',
    title: 'Graphic Design',
    category: 'ads',
    icon: IoBrushOutline,
    description: 'Premium visual brand assets, custom typography, luxury vector graphics, and high-impact social media creatives that define brand excellence.',
    features: ['Brand style manuals', 'Custom packaging design', 'Premium vector illustrations', 'High-end print layouts']
  },

  // Digital Marketing
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    category: 'marketing',
    icon: IoGlobeOutline,
    description: 'End-to-end digital growth strategies that integrate organic content, technical search optimization, and automated funnel mechanics.',
    features: ['Comprehensive growth audits', 'Technical SEO & backlinks', 'Lead capture automation', 'Data-driven marketing reports']
  },
  {
    id: 'page-promotions',
    title: 'Page Promotions',
    category: 'marketing',
    icon: IoShareSocialOutline,
    description: 'Hyper-targeted booster campaigns to accelerate follower growth, community building, and organic interactions on your brand pages.',
    features: ['Follower acquisition funnels', 'Viral giveaway setups', 'Interactive post boosts', 'Community moderation support']
  },
  {
    id: 'google-ads',
    title: 'Google Ads',
    category: 'marketing',
    icon: IoSearchOutline,
    description: 'Surgical search engine marketing, display ads, and YouTube remarketing designed to capture users at peak purchase intent.',
    features: ['Intent-based keyword targeting', 'Negative keyword scrubbing', 'High-converting lander design', 'Strict ROAS optimization']
  },
  {
    id: 'meta-ads',
    title: 'Meta Ads',
    category: 'marketing',
    icon: IoLogoFacebook,
    description: 'Sleek lookalike targeting, creative-first Facebook and Instagram campaigns, and smart pixel conversion setups to scale visual brands.',
    features: ['Custom audience matching', 'Dynamic catalog configurations', 'Instant experience ads', 'Cost-per-acquisition scaling']
  },
  {
    id: 'influencer-marketing',
    title: 'Influencer Marketing',
    category: 'marketing',
    icon: IoPeopleOutline,
    description: 'Authentic partnerships with micro and macro-influencers who reflect your brand ethos, driving viral engagement and trust.',
    features: ['Vetted creator networks', 'Contract negotiations', 'Custom campaign brief builders', 'Trackable discount codes']
  },
  {
    id: 'celebrity-marketing',
    title: 'Celebrity Marketing',
    category: 'marketing',
    icon: IoStarOutline,
    description: 'Elite endorsements and custom campaigns pairing high-profile celebrities with your products to capture immediate mass authority.',
    features: ['High-level talent sourcing', 'Public relations alignment', 'Exclusive event appearances', 'Cinematic endorsement shoots']
  },
  {
    id: 'movie-promotions',
    title: 'Movie Promotions',
    category: 'marketing',
    icon: IoPlayOutline,
    description: 'Dynamic buzz-building strategies for theatrical and OTT releases, combining digital teasers, audio trends, and fan engagements.',
    features: ['Viral trend brainstorming', 'Audio launch campaigns', 'Press tour amplification', 'Meme marketing setups']
  },
  {
    id: 'pr-works',
    title: 'PR Works',
    category: 'marketing',
    icon: IoNewspaperOutline,
    description: 'Strategic press releases, organic media placement, crisis management, and brand positioning in premium global publications.',
    features: ['Tier-1 digital publication listings', 'Press kit design', 'Strategic narrative pitching', 'Crisis communications']
  },
  {
    id: 'offline-online-marketing',
    title: 'Offline & Online',
    category: 'marketing',
    icon: IoStorefrontOutline,
    description: 'Seamless hybrid marketing campaigns linking offline print, billboards, and activation events directly to your digital tracking funnels.',
    features: ['QR code tracking bridges', 'Experiential pop-up designs', 'Outdoor display setups', 'Unified omnichannel analytics']
  },

  // Design & Web
  {
    id: 'page-designs',
    title: 'Page Designs',
    category: 'design',
    icon: IoLayersOutline,
    description: 'Beautifully structured social media pages, landing pages, and email newsletter templates designed to capture immediate visual attention.',
    features: ['Cohesive feed aesthetic grid', 'Landing page visual templates', 'Mailable newsletter assets', 'Interactive link trees']
  },
  {
    id: 'ui-ux-designs',
    title: 'UI/UX Designs',
    category: 'design',
    icon: IoColorPaletteOutline,
    description: 'Premium, user-centered layouts, wireframes, and gorgeous glassmorphic interfaces designed to ensure seamless digital experiences.',
    features: ['Figma interactive prototypes', 'Comprehensive user flows', 'Dark/light theme specialists', 'Usability friction testing']
  },
  {
    id: 'web-page-works',
    title: 'Web Page Works',
    category: 'design',
    icon: IoCodeSlashOutline,
    description: 'Premium front-end development, high-performance speeds, full responsive compatibility, and custom interactive features.',
    features: ['React & NextJS modern frameworks', 'Framer Motion page animations', 'Tailwind mobile-first design', 'Ultra-fast loading audits']
  },

  // Scripts & Content
  {
    id: 'story-writing',
    title: 'Story Writing',
    category: 'scripts',
    icon: IoBookOutline,
    description: 'High-concept narratives, immersive storytelling arcs, and creative thematic plots designed to build a legacy around your products.',
    features: ['Emotional story design', 'Character profile development', 'Core thematic blueprints', 'Long-form narrative frameworks']
  },
  {
    id: 'content-writing',
    title: 'Content Writing',
    category: 'scripts',
    icon: IoDocumentTextOutline,
    description: 'Engaging, SEO-optimized blog posts, descriptive case studies, high-conversion email newsletters, and premium editorial articles.',
    features: ['SEO semantic keywords', 'Persuasive hooks & CTA copy', 'Thorough technical research', 'Consistent brand voice guidelines']
  },
  {
    id: 'script-writing',
    title: 'Script Writing',
    category: 'scripts',
    icon: IoPencilOutline,
    description: 'Professional shooting scripts, digital ad copy, hook-driven TikTok/Reel scripts, and polished corporate voiceover scripts.',
    features: ['3-second hook variations', 'Shooting & screen directions', 'Natural, conversational dialog', 'Pacing and cadence outlines']
  },
  {
    id: 'script-training',
    title: 'Script Training',
    category: 'scripts',
    icon: IoSchoolOutline,
    description: 'Interactive workshops and coaching sessions to train creators and corporate speakers to deliver their scripts with dynamic confidence.',
    features: ['Teleprompter delivery training', 'Vocal pitch and pacing coaching', 'Body language alignments', 'Live feedback workshops']
  }
];
