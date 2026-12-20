import { getCliClient } from 'sanity/cli'

const client = getCliClient()

const teamMembers = [
  {
    _id: 'teamMember-manoj-kg',
    _type: 'teamMember',
    name: 'Manoj KG',
    role: 'Faculty In-Charge',
    description: 'Institutional oversight and academic mentorship',
    order: 1,
  },
  {
    _id: 'teamMember-ananthan-ps',
    _type: 'teamMember',
    name: 'Ananthan PS',
    role: 'Team CEO',
    description: 'Strategic leadership and operational execution',
    order: 2,
  },
  {
    _id: 'teamMember-midhun-mohan',
    _type: 'teamMember',
    name: 'Midhun Mohan',
    role: 'Technical Designer',
    description: 'Machinery design, prototyping, and technical specifications',
    order: 3,
  },
  {
    _id: 'teamMember-swaroop-s',
    _type: 'teamMember',
    name: 'Swaroop S',
    role: 'Sales & Supply Coordinator',
    description: 'Supply chain, client outreach, and vendor logistics',
    order: 4,
  },
  {
    _id: 'teamMember-aparna-sk',
    _type: 'teamMember',
    name: 'Aparna SK',
    role: 'Documentation Head',
    description: 'Compliance, technical reporting, and corporate documentation',
    order: 5,
  },
]

async function run() {
  for (const member of teamMembers) {
    const res = await client.createOrReplace(member)
    console.log(`Synced: ${res.name} (${res._id})`)
  }
  console.log('All 5 Leadership & Mentorship members added to Sanity!')
}

run().catch((err) => {
  console.error('Error seeding team members:', err)
  process.exit(1)
})
