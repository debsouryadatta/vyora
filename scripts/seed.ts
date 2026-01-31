/**
 * Database Reset and Seed Script
 * 
 * This script will:
 * 1. Clear all existing data from tables
 * 2. Seed with AI/Tech YouTube channel data
 * 
 * Run with: pnpm db:seed
 */

import { createClient } from '@supabase/supabase-js'
import * as dotenv from 'dotenv'
import { randomUUID } from 'crypto'

// Load environment variables
dotenv.config({ path: '.env.local' })
dotenv.config({ path: '.env' })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ Missing Supabase credentials. Please check your .env file.')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseKey)

// Generate deterministic UUIDs for referential integrity
const channelIds = {
  fireship: randomUUID(),
  theo: randomUUID(),
  aicodking: randomUUID(),
  traversy: randomUUID(),
  deved: randomUUID(),
  webdevsimplified: randomUUID(),
  techwithtim: randomUUID(),
  networkchuck: randomUUID(),
  freecodecamp: randomUUID(),
  codewithharry: randomUUID(),
}

const sponsorIds = {
  brilliant: randomUUID(),
  nordvpn: randomUUID(),
  hostinger: randomUUID(),
  mongodb: randomUUID(),
  linear: randomUUID(),
  vercel: randomUUID(),
  clerk: randomUUID(),
  planetscale: randomUUID(),
  raycast: randomUUID(),
  neon: randomUUID(),
  algolia: randomUUID(),
  retool: randomUUID(),
}

// ============================================
// SEED DATA - AI/Tech YouTube Channels
// ============================================

const channels = [
  {
    id: channelIds.fireship,
    channel_id: '@Fireship',
    name: 'Fireship',
    description: 'High-intensity code tutorials and tech news to help you ship your app faster. New videos every week.',
    thumbnail_url: 'https://ui-avatars.com/api/?name=Fireship&background=ef4444&color=fff&size=176&bold=true',
    subscriber_count: 3200000,
    video_count: 450,
    view_count: 350000000,
    niche: 'Tech & Programming',
    country: 'USA',
    estimated_rate_min: 15000,
    estimated_rate_max: 35000,
  },
  {
    id: channelIds.theo,
    channel_id: '@t3dotgg',
    name: 'Theo - t3.gg',
    description: 'I build stuff and mass produce opinions. Full-stack TypeScript developer and content creator.',
    thumbnail_url: 'https://ui-avatars.com/api/?name=Theo&background=8b5cf6&color=fff&size=176&bold=true',
    subscriber_count: 850000,
    video_count: 620,
    view_count: 95000000,
    niche: 'Tech & Programming',
    country: 'USA',
    estimated_rate_min: 8000,
    estimated_rate_max: 20000,
  },
  {
    id: channelIds.aicodking,
    channel_id: '@AICodeKing',
    name: 'AI Code King',
    description: 'Master AI-powered coding with tutorials on ChatGPT, GitHub Copilot, Claude, and the latest AI coding assistants.',
    thumbnail_url: 'https://ui-avatars.com/api/?name=AI+Code+King&background=22c55e&color=fff&size=176&bold=true',
    subscriber_count: 280000,
    video_count: 180,
    view_count: 25000000,
    niche: 'AI & Coding',
    country: 'USA',
    estimated_rate_min: 3000,
    estimated_rate_max: 8000,
  },
  {
    id: channelIds.traversy,
    channel_id: '@TraversyMedia',
    name: 'Traversy Media',
    description: 'The best online web development and programming tutorials for all of the latest web technologies from Brad Traversy.',
    thumbnail_url: 'https://ui-avatars.com/api/?name=Traversy+Media&background=3b82f6&color=fff&size=176&bold=true',
    subscriber_count: 2300000,
    video_count: 900,
    view_count: 200000000,
    niche: 'Web Development',
    country: 'USA',
    estimated_rate_min: 12000,
    estimated_rate_max: 28000,
  },
  {
    id: channelIds.deved,
    channel_id: '@developedbyed',
    name: 'developedbyed',
    description: 'Creative web development tutorials focusing on modern JavaScript, CSS animations, and beautiful UI design.',
    thumbnail_url: 'https://ui-avatars.com/api/?name=Dev+Ed&background=f97316&color=fff&size=176&bold=true',
    subscriber_count: 1100000,
    video_count: 280,
    view_count: 85000000,
    niche: 'Web Development',
    country: 'Canada',
    estimated_rate_min: 8000,
    estimated_rate_max: 18000,
  },
  {
    id: channelIds.webdevsimplified,
    channel_id: '@WebDevSimplified',
    name: 'Web Dev Simplified',
    description: 'Web Dev Simplified is all about teaching web development skills and techniques in an efficient and practical manner.',
    thumbnail_url: 'https://ui-avatars.com/api/?name=WDS&background=06b6d4&color=fff&size=176&bold=true',
    subscriber_count: 1600000,
    video_count: 520,
    view_count: 150000000,
    niche: 'Web Development',
    country: 'USA',
    estimated_rate_min: 10000,
    estimated_rate_max: 25000,
  },
  {
    id: channelIds.techwithtim,
    channel_id: '@TechWithTim',
    name: 'Tech With Tim',
    description: 'Python tutorials, machine learning, AI projects, and programming tutorials. Learn to code and build amazing projects!',
    thumbnail_url: 'https://ui-avatars.com/api/?name=Tech+Tim&background=eab308&color=fff&size=176&bold=true',
    subscriber_count: 1400000,
    video_count: 700,
    view_count: 130000000,
    niche: 'Python & AI',
    country: 'Canada',
    estimated_rate_min: 9000,
    estimated_rate_max: 22000,
  },
  {
    id: channelIds.networkchuck,
    channel_id: '@NetworkChuck',
    name: 'NetworkChuck',
    description: 'I LOVE Information Technology!! Making people fall in love with IT! Cybersecurity, networking, Linux, and coffee.',
    thumbnail_url: 'https://ui-avatars.com/api/?name=Network+Chuck&background=ec4899&color=fff&size=176&bold=true',
    subscriber_count: 3800000,
    video_count: 380,
    view_count: 280000000,
    niche: 'IT & Cybersecurity',
    country: 'USA',
    estimated_rate_min: 18000,
    estimated_rate_max: 40000,
  },
  {
    id: channelIds.freecodecamp,
    channel_id: '@freecodecamp',
    name: 'freeCodeCamp.org',
    description: 'Learn to code for free. Full courses on Python, JavaScript, machine learning and more.',
    thumbnail_url: 'https://ui-avatars.com/api/?name=FCC&background=0a0a0a&color=fff&size=176&bold=true',
    subscriber_count: 10000000,
    video_count: 1800,
    view_count: 700000000,
    niche: 'Programming Education',
    country: 'USA',
    estimated_rate_min: 25000,
    estimated_rate_max: 60000,
  },
  {
    id: channelIds.codewithharry,
    channel_id: '@CodeWithHarry',
    name: 'CodeWithHarry',
    description: 'Programming tutorials in Hindi and English. Python, JavaScript, C++, Web Development, and more.',
    thumbnail_url: 'https://ui-avatars.com/api/?name=Code+Harry&background=6366f1&color=fff&size=176&bold=true',
    subscriber_count: 6500000,
    video_count: 2200,
    view_count: 500000000,
    niche: 'Programming Education',
    country: 'India',
    estimated_rate_min: 15000,
    estimated_rate_max: 35000,
  },
]

const sponsors = [
  {
    id: sponsorIds.brilliant,
    name: 'Brilliant',
    logo_url: 'https://ui-avatars.com/api/?name=Brilliant&background=ff6b35&color=fff&size=64&rounded=true&bold=true',
    website: 'https://brilliant.org',
    niche: 'Education',
    description: 'Learn math and science through interactive problem solving.',
  },
  {
    id: sponsorIds.nordvpn,
    name: 'NordVPN',
    logo_url: 'https://ui-avatars.com/api/?name=Nord+VPN&background=4687ff&color=fff&size=64&rounded=true&bold=true',
    website: 'https://nordvpn.com',
    niche: 'Cybersecurity',
    description: 'Online VPN service that encrypts your internet traffic and hides your IP.',
  },
  {
    id: sponsorIds.hostinger,
    name: 'Hostinger',
    logo_url: 'https://ui-avatars.com/api/?name=Hostinger&background=673de6&color=fff&size=64&rounded=true&bold=true',
    website: 'https://hostinger.com',
    niche: 'Web Hosting',
    description: 'Affordable and reliable web hosting for developers and businesses.',
  },
  {
    id: sponsorIds.mongodb,
    name: 'MongoDB',
    logo_url: 'https://ui-avatars.com/api/?name=MongoDB&background=00ed64&color=001e2b&size=64&rounded=true&bold=true',
    website: 'https://mongodb.com',
    niche: 'Database',
    description: 'The developer data platform. Build faster with MongoDB Atlas.',
  },
  {
    id: sponsorIds.linear,
    name: 'Linear',
    logo_url: 'https://ui-avatars.com/api/?name=Linear&background=5e6ad2&color=fff&size=64&rounded=true&bold=true',
    website: 'https://linear.app',
    niche: 'Developer Tools',
    description: 'The issue tracking tool you will enjoy using.',
  },
  {
    id: sponsorIds.vercel,
    name: 'Vercel',
    logo_url: 'https://ui-avatars.com/api/?name=Vercel&background=000000&color=fff&size=64&rounded=true&bold=true',
    website: 'https://vercel.com',
    niche: 'Cloud Platform',
    description: 'Develop. Preview. Ship. The platform for frontend developers.',
  },
  {
    id: sponsorIds.clerk,
    name: 'Clerk',
    logo_url: 'https://ui-avatars.com/api/?name=Clerk&background=6c47ff&color=fff&size=64&rounded=true&bold=true',
    website: 'https://clerk.com',
    niche: 'Authentication',
    description: 'Complete user management and authentication for modern applications.',
  },
  {
    id: sponsorIds.planetscale,
    name: 'PlanetScale',
    logo_url: 'https://ui-avatars.com/api/?name=PS&background=000000&color=fff&size=64&rounded=true&bold=true',
    website: 'https://planetscale.com',
    niche: 'Database',
    description: 'The MySQL-compatible serverless database platform.',
  },
  {
    id: sponsorIds.raycast,
    name: 'Raycast',
    logo_url: 'https://ui-avatars.com/api/?name=Raycast&background=ff6363&color=fff&size=64&rounded=true&bold=true',
    website: 'https://raycast.com',
    niche: 'Developer Tools',
    description: 'A blazingly fast, totally extendable launcher for productivity.',
  },
  {
    id: sponsorIds.neon,
    name: 'Neon',
    logo_url: 'https://ui-avatars.com/api/?name=Neon&background=00e599&color=000&size=64&rounded=true&bold=true',
    website: 'https://neon.tech',
    niche: 'Database',
    description: 'Serverless Postgres. Build and scale your applications with Neon.',
  },
  {
    id: sponsorIds.algolia,
    name: 'Algolia',
    logo_url: 'https://ui-avatars.com/api/?name=Algolia&background=5468ff&color=fff&size=64&rounded=true&bold=true',
    website: 'https://algolia.com',
    niche: 'Search',
    description: 'AI-powered search and discovery platform.',
  },
  {
    id: sponsorIds.retool,
    name: 'Retool',
    logo_url: 'https://ui-avatars.com/api/?name=Retool&background=ff5c35&color=fff&size=64&rounded=true&bold=true',
    website: 'https://retool.com',
    niche: 'Developer Tools',
    description: 'Build internal tools, remarkably fast.',
  },
]

const sponsorships = [
  // Fireship sponsorships
  {
    id: randomUUID(),
    channel_id: channelIds.fireship,
    sponsor_id: sponsorIds.brilliant,
    video_url: 'https://youtube.com/watch?v=abc123',
    deal_date: '2025-12-15',
    estimated_amount: 25000,
  },
  {
    id: randomUUID(),
    channel_id: channelIds.fireship,
    sponsor_id: sponsorIds.mongodb,
    video_url: 'https://youtube.com/watch?v=def456',
    deal_date: '2025-11-20',
    estimated_amount: 30000,
  },
  {
    id: randomUUID(),
    channel_id: channelIds.fireship,
    sponsor_id: sponsorIds.linear,
    video_url: 'https://youtube.com/watch?v=ghi789',
    deal_date: '2025-10-10',
    estimated_amount: 22000,
  },
  {
    id: randomUUID(),
    channel_id: channelIds.fireship,
    sponsor_id: sponsorIds.neon,
    video_url: 'https://youtube.com/watch?v=jkl012',
    deal_date: '2025-09-05',
    estimated_amount: 20000,
  },
  // Theo sponsorships
  {
    id: randomUUID(),
    channel_id: channelIds.theo,
    sponsor_id: sponsorIds.clerk,
    video_url: 'https://youtube.com/watch?v=mno345',
    deal_date: '2025-12-01',
    estimated_amount: 15000,
  },
  {
    id: randomUUID(),
    channel_id: channelIds.theo,
    sponsor_id: sponsorIds.planetscale,
    video_url: 'https://youtube.com/watch?v=pqr678',
    deal_date: '2025-11-15',
    estimated_amount: 18000,
  },
  {
    id: randomUUID(),
    channel_id: channelIds.theo,
    sponsor_id: sponsorIds.vercel,
    video_url: 'https://youtube.com/watch?v=stu901',
    deal_date: '2025-10-20',
    estimated_amount: 20000,
  },
  {
    id: randomUUID(),
    channel_id: channelIds.theo,
    sponsor_id: sponsorIds.raycast,
    video_url: 'https://youtube.com/watch?v=vwx234',
    deal_date: '2025-09-25',
    estimated_amount: 12000,
  },
  // AI Code King sponsorships
  {
    id: randomUUID(),
    channel_id: channelIds.aicodking,
    sponsor_id: sponsorIds.brilliant,
    video_url: 'https://youtube.com/watch?v=yza567',
    deal_date: '2025-12-10',
    estimated_amount: 5000,
  },
  {
    id: randomUUID(),
    channel_id: channelIds.aicodking,
    sponsor_id: sponsorIds.hostinger,
    video_url: 'https://youtube.com/watch?v=bcd890',
    deal_date: '2025-11-05',
    estimated_amount: 4000,
  },
  // Traversy Media sponsorships
  {
    id: randomUUID(),
    channel_id: channelIds.traversy,
    sponsor_id: sponsorIds.hostinger,
    video_url: 'https://youtube.com/watch?v=efg123',
    deal_date: '2025-12-20',
    estimated_amount: 20000,
  },
  {
    id: randomUUID(),
    channel_id: channelIds.traversy,
    sponsor_id: sponsorIds.mongodb,
    video_url: 'https://youtube.com/watch?v=hij456',
    deal_date: '2025-11-10',
    estimated_amount: 22000,
  },
  {
    id: randomUUID(),
    channel_id: channelIds.traversy,
    sponsor_id: sponsorIds.brilliant,
    video_url: 'https://youtube.com/watch?v=klm789',
    deal_date: '2025-10-05',
    estimated_amount: 18000,
  },
  // developedbyed sponsorships
  {
    id: randomUUID(),
    channel_id: channelIds.deved,
    sponsor_id: sponsorIds.hostinger,
    video_url: 'https://youtube.com/watch?v=nop012',
    deal_date: '2025-12-05',
    estimated_amount: 12000,
  },
  {
    id: randomUUID(),
    channel_id: channelIds.deved,
    sponsor_id: sponsorIds.brilliant,
    video_url: 'https://youtube.com/watch?v=qrs345',
    deal_date: '2025-11-01',
    estimated_amount: 10000,
  },
  // Web Dev Simplified sponsorships
  {
    id: randomUUID(),
    channel_id: channelIds.webdevsimplified,
    sponsor_id: sponsorIds.brilliant,
    video_url: 'https://youtube.com/watch?v=tuv678',
    deal_date: '2025-12-18',
    estimated_amount: 18000,
  },
  {
    id: randomUUID(),
    channel_id: channelIds.webdevsimplified,
    sponsor_id: sponsorIds.hostinger,
    video_url: 'https://youtube.com/watch?v=wxy901',
    deal_date: '2025-11-22',
    estimated_amount: 15000,
  },
  {
    id: randomUUID(),
    channel_id: channelIds.webdevsimplified,
    sponsor_id: sponsorIds.retool,
    video_url: 'https://youtube.com/watch?v=zab234',
    deal_date: '2025-10-15',
    estimated_amount: 14000,
  },
  // Tech With Tim sponsorships
  {
    id: randomUUID(),
    channel_id: channelIds.techwithtim,
    sponsor_id: sponsorIds.brilliant,
    video_url: 'https://youtube.com/watch?v=cde567',
    deal_date: '2025-12-12',
    estimated_amount: 16000,
  },
  {
    id: randomUUID(),
    channel_id: channelIds.techwithtim,
    sponsor_id: sponsorIds.nordvpn,
    video_url: 'https://youtube.com/watch?v=fgh890',
    deal_date: '2025-11-18',
    estimated_amount: 14000,
  },
  // NetworkChuck sponsorships
  {
    id: randomUUID(),
    channel_id: channelIds.networkchuck,
    sponsor_id: sponsorIds.nordvpn,
    video_url: 'https://youtube.com/watch?v=ijk123',
    deal_date: '2025-12-22',
    estimated_amount: 35000,
  },
  {
    id: randomUUID(),
    channel_id: channelIds.networkchuck,
    sponsor_id: sponsorIds.brilliant,
    video_url: 'https://youtube.com/watch?v=lmn456',
    deal_date: '2025-11-28',
    estimated_amount: 30000,
  },
  {
    id: randomUUID(),
    channel_id: channelIds.networkchuck,
    sponsor_id: sponsorIds.hostinger,
    video_url: 'https://youtube.com/watch?v=opq789',
    deal_date: '2025-10-30',
    estimated_amount: 28000,
  },
  // freeCodeCamp sponsorships
  {
    id: randomUUID(),
    channel_id: channelIds.freecodecamp,
    sponsor_id: sponsorIds.mongodb,
    video_url: 'https://youtube.com/watch?v=rst012',
    deal_date: '2025-12-25',
    estimated_amount: 50000,
  },
  {
    id: randomUUID(),
    channel_id: channelIds.freecodecamp,
    sponsor_id: sponsorIds.algolia,
    video_url: 'https://youtube.com/watch?v=uvw345',
    deal_date: '2025-11-30',
    estimated_amount: 45000,
  },
  // CodeWithHarry sponsorships
  {
    id: randomUUID(),
    channel_id: channelIds.codewithharry,
    sponsor_id: sponsorIds.hostinger,
    video_url: 'https://youtube.com/watch?v=xyz678',
    deal_date: '2025-12-08',
    estimated_amount: 25000,
  },
  {
    id: randomUUID(),
    channel_id: channelIds.codewithharry,
    sponsor_id: sponsorIds.brilliant,
    video_url: 'https://youtube.com/watch?v=abc901',
    deal_date: '2025-11-12',
    estimated_amount: 22000,
  },
]

// ============================================
// SEED FUNCTIONS
// ============================================

async function resetDatabase() {
  console.log('🗑️  Resetting database...')
  
  // Delete in order of dependencies (child tables first)
  const tables = ['saved_channels', 'sponsorships', 'sponsors', 'channels', 'users']
  
  for (const table of tables) {
    const { error } = await supabase
      .from(table)
      .delete()
      .neq('id', '00000000-0000-0000-0000-000000000000') // Delete all rows
    
    if (error) {
      console.log(`⚠️  Could not clear ${table}: ${error.message}`)
    } else {
      console.log(`   ✓ Cleared ${table}`)
    }
  }
  
  console.log('✅ Database reset complete\n')
}

async function seedChannels() {
  console.log('📺 Seeding channels...')
  
  const { error } = await supabase
    .from('channels')
    .upsert(channels, { onConflict: 'id' })
  
  if (error) {
    console.error('❌ Error seeding channels:', error.message)
    return false
  }
  
  console.log(`   ✓ Inserted ${channels.length} channels`)
  return true
}

async function seedSponsors() {
  console.log('🏢 Seeding sponsors...')
  
  const { error } = await supabase
    .from('sponsors')
    .upsert(sponsors, { onConflict: 'id' })
  
  if (error) {
    console.error('❌ Error seeding sponsors:', error.message)
    return false
  }
  
  console.log(`   ✓ Inserted ${sponsors.length} sponsors`)
  return true
}

async function seedSponsorships() {
  console.log('🤝 Seeding sponsorships...')
  
  const { error } = await supabase
    .from('sponsorships')
    .upsert(sponsorships, { onConflict: 'id' })
  
  if (error) {
    console.error('❌ Error seeding sponsorships:', error.message)
    return false
  }
  
  console.log(`   ✓ Inserted ${sponsorships.length} sponsorships`)
  return true
}

async function main() {
  console.log('🚀 Starting database seed script...\n')
  console.log(`📍 Supabase URL: ${supabaseUrl}\n`)
  
  // Reset database
  await resetDatabase()
  
  // Seed data in order of dependencies
  const channelsOk = await seedChannels()
  if (!channelsOk) {
    console.error('❌ Failed to seed channels. Aborting.')
    process.exit(1)
  }
  
  const sponsorsOk = await seedSponsors()
  if (!sponsorsOk) {
    console.error('❌ Failed to seed sponsors. Aborting.')
    process.exit(1)
  }
  
  const sponsorshipsOk = await seedSponsorships()
  if (!sponsorshipsOk) {
    console.error('❌ Failed to seed sponsorships. Aborting.')
    process.exit(1)
  }
  
  console.log('\n🎉 Database seeded successfully!')
  console.log('\n📊 Summary:')
  console.log(`   • ${channels.length} AI/Tech YouTube channels`)
  console.log(`   • ${sponsors.length} sponsors/brands`)
  console.log(`   • ${sponsorships.length} sponsorship deals`)
}

main().catch(console.error)
