import PageHeader from '../components/PageHeader';
import Button from '../components/Button';
import aboutPhoto from '../assets/images/ysse-about.jpg';

const WORK_AREAS = [
  {
    id: 'academy',
    title: 'YSSE Academy & Skill Development',
    description:
      'Democratizing quality professional training through mentorship and practical courses in leadership, project management, and social venture creation.',
  },
  {
    id: 'entrepreneurship',
    title: 'Social Entrepreneurship & YSSE Shop',
    description:
      'Supporting 300+ entrepreneurs and connecting local artisans and youth-led micro-enterprises to national and global markets with fair wages.',
  },
  {
    id: 'career',
    title: 'Virtual Internships & Youth Ambassadors',
    description:
      'Providing global remote internships and campus ambassador networks where young people build real-world experience and lead local awareness.',
  },
  {
    id: 'charity',
    title: 'Charity Hub & Community Support',
    description:
      'Delivering grassroots humanitarian aid, Ekmutho Ahar meal support, educational assistance, and healthcare outreach for underserved communities.',
  },
];

const IMPACT_STATS = [
  {
    id: 'beneficiaries',
    value: '2M+',
    label: 'Beneficiaries Reached',
    note: 'Across education, relief, and empowerment initiatives',
  },
  {
    id: 'entrepreneurs',
    value: '300+',
    label: 'Entrepreneurs Supported',
    note: 'Empowered through training, funding, and market access',
  },
  {
    id: 'countries',
    value: '36+',
    label: 'Countries Reached',
    note: 'Global youth network and virtual collaboration',
  },
  {
    id: 'founded',
    value: '2015',
    label: 'Year Established',
    note: 'Youth-led non-profit driving social innovation',
  },
];

/**
 * About page introducing YSSE's purpose, mission & vision, core wings, and global impact.
 */
function About() {
  return (
    <div>
      <PageHeader
        badge="About YSSE"
        title="Stage of Innovation for Social Change"
        subtitle="Learn about the Youth School for Social Entrepreneurs, our mission since 2015, and the global youth ecosystem powering community impact."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About' }]}
      />

      {/* 1. Introduction */}
      <section className="py-16 lg:py-18">
        <div className="max-w-6xl mx-auto px-5 grid grid-cols-1 lg:grid-cols-2 items-center gap-11">
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-ysse-flag mb-2">
              Introduction
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-ysse-ink leading-tight mb-3.5">
              Who We Are
            </h2>
            <p className="text-ysse-muted text-base leading-relaxed mb-4">
              Youth School for Social Entrepreneurs (YSSE) is a youth-led,
              non-profit global platform founded in 2015 to combat extreme
              poverty, reduce youth unemployment, and champion sustainable
              community development.
            </p>
            <p className="text-ysse-muted text-base leading-relaxed">
              By uniting practical entrepreneurship education, global virtual
              internships, campus leadership networks, and humanitarian outreach,
              YSSE equips young people to transform ideas into lasting social
              impact.
            </p>
          </div>
          <div>
            <img
              src={aboutPhoto}
              alt="YSSE team members smiling together"
              className="w-full aspect-[4/3] object-cover rounded-2xl shadow-sm"
            />
          </div>
        </div>
      </section>

      {/* 2. Mission & Vision */}
      <section className="py-16 lg:py-18 bg-ysse-mint border-y border-ysse-border">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-ysse-flag mb-2">
              Purpose &amp; Direction
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-ysse-ink">
              Mission &amp; Vision
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <article className="bg-white border border-ysse-border rounded-xl p-7 shadow-xs flex flex-col">
              <span className="self-start inline-block px-3 py-1 rounded-full text-xs font-bold bg-ysse-mint-deep text-ysse-flag mb-3.5">
                Our Mission
              </span>
              <h3 className="text-xl font-bold text-ysse-ink mb-2.5">
                Empower Youth Through Social Enterprise
              </h3>
              <p className="text-ysse-muted leading-relaxed">
                To eradicate extreme poverty and solve youth unemployment by
                equipping young people with accessible skill development,
                mentorship, and social entrepreneurship pathways that uplift
                communities.
              </p>
            </article>

            <article className="bg-white border border-ysse-border rounded-xl p-7 shadow-xs flex flex-col">
              <span className="self-start inline-block px-3 py-1 rounded-full text-xs font-bold bg-[#e2f9d6] text-[#1c5a12] mb-3.5">
                Our Vision
              </span>
              <h3 className="text-xl font-bold text-ysse-ink mb-2.5">
                Inclusive &amp; Sustainable Communities
              </h3>
              <p className="text-ysse-muted leading-relaxed">
                To cultivate a global generation of ethical, innovative young
                leaders who build equitable opportunities and drive sustainable
                social and economic transformation worldwide.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 3. What We Do */}
      <section className="py-16 lg:py-18">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-ysse-flag mb-2">
              Core Wings &amp; Activities
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-ysse-ink mb-2">
              What We Do
            </h2>
            <p className="text-ysse-muted text-base">
              Key pillars connecting education, entrepreneurship, career
              readiness, and humanitarian service.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {WORK_AREAS.map((area, index) => (
              <article
                key={area.id}
                className="bg-white border border-ysse-border rounded-xl p-6.5 shadow-xs hover:-translate-y-0.5 hover:shadow-md transition-all duration-200"
              >
                <div className="text-2xl font-extrabold text-ysse-flag mb-2">
                  0{index + 1}
                </div>
                <h3 className="text-lg font-bold text-ysse-ink mb-2">
                  {area.title}
                </h3>
                <p className="text-ysse-muted text-[0.95rem] leading-relaxed">
                  {area.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Our Impact / Achievements */}
      <section className="py-16 lg:py-18 bg-ysse-mint border-y border-ysse-border">
        <div className="max-w-6xl mx-auto px-5">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-ysse-flag mb-2">
              Global Footprint
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-ysse-ink mb-2">
              Our Impact &amp; Achievements
            </h2>
            <p className="text-ysse-muted text-base">
              Measurable reach driven by youth volunteers, mentors, social
              entrepreneurs, and community partners.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {IMPACT_STATS.map((item) => (
              <article
                key={item.id}
                className="bg-white border border-ysse-border border-t-4 border-t-ysse-leaf rounded-xl p-6 text-center shadow-xs"
              >
                <div className="text-3xl font-extrabold text-ysse-flag mb-1.5">
                  {item.value}
                </div>
                <h3 className="text-base font-bold text-ysse-ink mb-1.5">
                  {item.label}
                </h3>
                <p className="text-xs text-ysse-muted leading-relaxed">
                  {item.note}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Get Involved */}
      <section className="py-16 lg:py-18">
        <div className="max-w-6xl mx-auto px-5">
          <div className="bg-gradient-to-br from-ysse-flag via-[#157347] to-ysse-leaf text-white rounded-2xl p-7 sm:p-10 flex flex-wrap items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold mb-2">
                Get Involved with YSSE
              </h2>
              <p className="text-white/90 max-w-[56ch] text-base">
                Explore our active programs and internships or reach out to
                collaborate with our global community.
              </p>
            </div>
            <div className="flex flex-wrap gap-3.5">
              <Button to="/programs" variant="accent" size="lg">
                Explore Programs
              </Button>
              <Button to="/contact" variant="light" size="lg">
                Contact YSSE
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
