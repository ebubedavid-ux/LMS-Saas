import CompanionCard from '@/components/CompanionCard'
import CompanionsList from '@/components/CompanionsList'
import CTA from '@/components/CTA'
import { recentSessions } from '@/constants';

const Page = () => {
  return (
    <main>
      <h1>Popular Companions</h1>

      <section className='home-section'>
        <CompanionCard
          id='123'
          name='Neura the Brainy Explora'
          topic= 'Neura Network of the Brain'
          subject= 'science'
          duration= {45}
          color='#'
        />
        <CompanionCard
          id='456'
          name='Countsy the Number Wizard'
          topic= 'Derivatives & Integrals'
          subject= 'Math'
          duration= {30}
          color='#ffda6e'
        />
        <CompanionCard
          id='789'
          name='Verba the Vocabulary Builder'
          topic= 'Language'
          subject= 'English Literature'
          duration= {30}
          color='#BDE7FF'
        />
      </section>

      <section className='home-section'>
        <CompanionsList
        title='Recent Completed Sessions'
        companions={recentSessions}
        className='w-2/3 max-lg:w-full'
        />
        <CTA/>
      </section>
    </main>
  )
}

export default Page