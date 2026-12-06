import { ContactFooter } from '../components/ContactFooter';
import { SiteNavigation } from '../components/SiteNavigation';
import { UpNextSection } from '../components/UpNextSection';

const tags = ['League management', 'AI workflows', 'Scheduling'];

export function LocalLegendsPage() {
  return (
    <main className="flex min-h-screen flex-col bg-[#FBFAF9] font-['Poppins',sans-serif] text-[#0f1629]">
      <SiteNavigation />

      <div className="mx-auto flex w-full max-w-[1280px] flex-1 flex-col gap-20 px-4 pb-0 pt-16 sm:pt-20">
        <header>
          <img src="/images/ll-logo.svg" alt="Local Legends" className="mb-5 block h-[82px] w-[82px]" />
          <h1 className="m-0 text-[48px] font-semibold leading-none">Local Legends</h1>
          <div className="mt-1 max-w-[700px]">
            <p className="m-0 text-[30px] font-normal leading-[1.4]">
              I built an AI-first app for people who run adult rec leagues. AI drafts rosters, schedules, and player announcements for commissioners to review, giving them more time to grow their league and enjoy game day.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {tags.map(tag => (
                <span key={tag} className="rounded-full border border-[#D6D3D1] px-4 py-2 text-sm text-[#59524d]">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </header>

        <figure className="m-0 overflow-hidden rounded-t-[32px] bg-[#FA7B7A] p-3 pb-0 sm:p-8 sm:pb-0">
          <img
            src="/images/ll-overview.png"
            alt="Local Legends league overview showing game day schedules and AI recommendations"
            className="block h-auto w-full"
          />
        </figure>

        <section className="grid gap-6 lg:grid-cols-[363px_minmax(0,1fr)] lg:gap-10">
          <h2 className="m-0 text-[24px] font-regular leading-[40px] text-[#616873]">Background</h2>
          <div className="flex flex-col gap-4">
            <h3 className="mb-1 mt-0 text-[30px] font-medium leading-[1.3]">
              David runs an adult kickball league with 120 players across 12 teams.
            </h3>
            <p className="m-0 text-[22px] font-light leading-[1.5] tracking-[0]">
              Each season, he manages registrations, collects waivers, tracks payments, and schedules games. He wanted to grow the league and still have time to enjoy game day.
            </p>
            <div className="mt-4 grid gap-6 sm:grid-cols-3 sm:gap-8">
              <div>
                <h3 className="mb-1 mt-0 text-[20px] font-semibold">Role</h3>
                <p className="m-0 text-[20px] font-light leading-[1.5]">Design lead</p>
              </div>
              <div>
                <h3 className="mb-1 mt-0 text-[20px] font-semibold">Team</h3>
                <p className="m-0 text-[20px] font-light leading-[1.5]">
                  Product designer<br />
                  Product manager<br />
                  Research<br />
                  Engineers (Backend and frontend)
                </p>
              </div>
              <div>
                <h3 className="mb-1 mt-0 text-[20px] font-semibold">Responsibilities</h3>
                <p className="m-0 text-[20px] font-light leading-[1.5]">
                  Research<br />
                  Interaction Design<br />
                  Prototyping<br />
                  Usability Testing<br />
                  Visual Design<br />
                  Design system
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[363px_minmax(0,1fr)] lg:gap-10">
          <h2 className="m-0 text-[24px] font-regular leading-[40px] text-[#616873]">Problem</h2>
          <div>
            <h3 className="mb-4 mt-0 text-[30px] font-medium leading-[1.3]">
              Running a rec league can become a second job.
            </h3>
            <p className="m-0 text-[22px] font-light leading-[1.5] tracking-[0]">
              Every new team brings another roster to fill, more games to schedule, and more player questions to answer.
            </p>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[363px_minmax(0,1fr)] lg:gap-10">
          <h2 className="m-0 text-[24px] font-regular leading-[40px] text-[#616873]">Solution</h2>
          <div>
            <h3 className="mb-4 mt-0 text-[30px] font-medium leading-[1.3]">
              Local Legends gives commissioners a team of AI assistants to handle routine league work.
            </h3>
            <p className="m-0 text-[22px] font-light leading-[1.5] tracking-[0]">
              The assistants flag incomplete registrations, suggest teams for free agents, and draft the season schedule and player announcements. David can adjust the placements, publish the schedule, and send the announcement when he’s ready.
            </p>
          </div>
        </section>

        <section className="overflow-hidden rounded-[28px] bg-[#F3EEE8]">
          <div className="flex min-h-[254px] flex-col items-center justify-center p-6 text-center sm:p-[60px]">
            <h2 className="mb-4 mt-0 text-[32px] font-medium leading-[1.3]">
              See who’s signed up and who needs a team
            </h2>
            <p className="m-0 max-w-[800px] text-[20px] font-normal leading-[1.5]">
            Players can join solo, with friends, or as a team. David can see how each roster is filling up. The assistant checks waivers and payments, then suggests a team for each eligible free agent. David reviews the placements.         </p>
          </div>
          <div className="flex flex-col gap-12 px-6 pb-6 sm:gap-[60px] sm:px-[60px] sm:pb-[60px]">
            <img
              src="/images/ll-registration-1.png"
              alt="Local Legends kickball league registration page"
              className="block h-auto w-full"
            />
            <img
              src="/images/ll-registration-2.png"
              alt="Local Legends players view showing registered free agents ready for a team"
              className="block h-auto w-full"
            />
            <img
              src="/images/ll-registration-3.png"
              alt="Local Legends players view showing registered free agents ready for a team"
              className="block h-auto w-full"
            />
          </div>
        </section>

        <section className="overflow-hidden rounded-[28px] bg-[#F3EEE8]">
          <div className="flex min-h-[254px] flex-col items-center justify-center p-6 text-center sm:p-[60px]">
            <h2 className="mb-4 mt-0 text-[32px] font-medium leading-[1.3]">
              Find a team for every free agent
            </h2>
            <p className="m-0 max-w-[800px] text-[20px] font-normal leading-[1.5]">
              The assistant finds open roster spots for all seven free agents and highlights their proposed teams on the board. David can move a player to another team before confirming the assignments.
            </p>
          </div>
          <div className="flex flex-col gap-12 px-6 pb-6 sm:gap-[60px] sm:px-[60px] sm:pb-[60px]">
            <img
              src="/images/ll-teams-1.png"
              alt="Local Legends team assignments for free agents"
              className="block h-auto w-full"
            />
            <img
              src="/images/ll-teams-2.png"
              alt="Local Legends team board for reviewing player placements"
              className="block h-auto w-full"
            />
          </div>
        </section>

        <section className="overflow-hidden rounded-[28px] bg-[#F3EEE8]">
          <div className="flex min-h-[254px] flex-col items-center justify-center p-6 text-center sm:p-[60px]">
            <h2 className="mb-4 mt-0 text-[32px] font-medium leading-[1.3]">
              Build your season schedule with your AI assistant
            </h2>
            <p className="m-0 max-w-[800px] text-[20px] font-normal leading-[1.5]">
              The assistant schedules matchups around your season length, game days, and field availability. It checks for double-bookings before you review the draft, request any changes, and publish.
            </p>
          </div>
          <div className="flex flex-col gap-12 px-6 pb-6 sm:gap-[60px] sm:px-[60px] sm:pb-[60px]">
            <img
              src="/images/ll-sched-1.png"
              alt="Local Legends schedule setup with the AI assistant"
              className="block h-auto w-full"
            />
            <img
              src="/images/ll-sched-2.png"
              alt="Local Legends draft season schedule"
              className="block h-auto w-full"
            />
            <img
              src="/images/ll-sched-3.png"
              alt="Local Legends schedule ready for review and publishing"
              className="block h-auto w-full"
            />
          </div>
        </section>

        <section className="overflow-hidden rounded-[28px] bg-[#F3EEE8]">
          <div className="flex min-h-[254px] flex-col items-center justify-center p-6 text-center sm:p-[60px]">
            <h2 className="mb-4 mt-0 text-[32px] font-medium leading-[1.3]">
              Keep players in the loop
            </h2>
            <p className="m-0 max-w-[800px] text-[20px] font-normal leading-[1.5]">
              After publishing, the commissioner selects Draft announcement. The assistant prepares an email with the schedule link, opening-night details, and shirt pickup information. The commissioner reviews it and sends it to all 56 players.
            </p>
          </div>
          <div className="flex flex-col gap-12 px-6 pb-6 sm:gap-[60px] sm:px-[60px] sm:pb-[60px]">
            <img
              src="/images/ll-message-1.png"
              alt="Local Legends assistant drafting a league announcement"
              className="block h-auto w-full"
            />
            <img
              src="/images/ll-message-2.png"
              alt="Local Legends draft announcement with schedule and opening-night details"
              className="block h-auto w-full"
            />
            <img
              src="/images/ll-message-3.png"
              alt="Local Legends announcement ready to send to league players"
              className="block h-auto w-full"
            />
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[363px_minmax(0,1fr)] lg:gap-10" aria-labelledby="local-legends-results-heading">
          <h2 id="local-legends-results-heading" className="m-0 text-[24px] font-regular leading-[40px] text-[#616873]">
            Results
          </h2>
          <div className="flex flex-col gap-12">
            <p className="m-0 text-[32px] font-medium leading-[1.4]">
              Early testing revealed that AI agents cut onboarding, roster, and schedule prep in half—freeing enough weekly admin capacity to run a second league—while competitive play and automated recognition for hustle and attendance kept players showing up.
            </p>
            <div className="grid gap-5 rounded-[24px] bg-[#F3EEE8] p-8 sm:grid-cols-3 sm:p-10">
              {[
                { value: '50%', label: 'Faster season setup & launch', icon: 'down' },
                { value: '40%', label: 'Fewer weekly admin hours per league than last season', icon: 'down' },
                { value: '80%', label: 'Of registered players attended at least 5 of 6 games', icon: 'up' },
              ].map(({ value, label, icon }) => (
                <div key={value} className="flex min-w-0 flex-col gap-1">
                  <p className="m-0 flex items-center gap-1 text-[36px] font-medium leading-[1.2] text-[#0f1629]">
                    <img
                      src={icon === 'down' ? '/images/downLeft-arr.svg' : '/images/upRight-arr.svg'}
                      alt=""
                      aria-hidden="true"
                      className="h-[22px] w-[22px] shrink-0"
                    />
                    {value}
                  </p>
                  <p className="m-0 text-[14px] font-normal leading-[1.5]">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <UpNextSection
          title="More work"
          description="A CRM redesign with an AI assistant, plus product launch collateral and illustrations."
          tags={['CRM Redesign', 'Marketing', 'Illustration']}
          href="/more-work"
          imageSrc="/images/thumb-OP.png"
          imageAlt="Preview of the More work collection"
          logoSrc="/images/Logo.svg"
        />

        <ContactFooter />
      </div>
    </main>
  );
}
