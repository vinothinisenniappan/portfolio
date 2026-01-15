import { useState } from 'react'
import styled, { keyframes } from 'styled-components'

const projects = [
  {
    title: 'Product Design System',
    description:
      'Crafted a reusable design system and component library that cut engineering handoff time in half while boosting accessibility.',
    role: 'Lead Frontend Developer',
    year: '2024',
    tags: ['React', 'Styled Components', 'Design Ops'],
  },
  {
    title: 'Data Storytelling Dashboard',
    description:
      'Built a responsive analytics dashboard with human-readable insights and interactive charts to guide product strategy decisions.',
    role: 'UI Engineer',
    year: '2023',
    tags: ['React', 'TypeScript', 'Data Visualization'],
  },
  {
    title: 'Immersive Portfolio Experience',
    description:
      'Delivered a cinematic portfolio site with motion-first storytelling, resulting in a 35% increase in inbound opportunities.',
    role: 'Creative Developer',
    year: '2022',
    tags: ['React', 'Framer Motion', 'Narrative UX'],
  },
]

const socialLinks = [
  { label: 'Email', href: '#' },
  { label: 'LinkedIn', href: '#' },
  { label: 'GitHub', href: '#' },
]

const palette = {
  primaryStart: '#f97316',
  primaryEnd: '#facc15',
  primaryShadow: '0 20px 35px rgba(249, 115, 22, 0.24)',
  primaryHoverShadow: '0 24px 45px rgba(249, 115, 22, 0.32)',
  secondaryBg: 'rgba(250, 204, 21, 0.22)',
  secondaryHoverBg: 'rgba(234, 179, 8, 0.28)',
  surface: '#fff7ed',
  surfaceSoft: '#fffaf5',
  borderSoft: 'rgba(249, 115, 22, 0.28)',
  text: '#1f2937',
  subtext: '#9a3412',
  headerBg: 'rgba(255, 247, 237, 0.85)',
  headerBorder: 'rgba(250, 204, 21, 0.35)',
  logo: '#be123c',
  navLink: '#9a3412',
  navLinkHover: '#ea580c',
  navIndicator: '#f97316',
  accentShadow: '0 30px 60px rgba(234, 88, 12, 0.14)',
  portraitStart: '#f97316',
  portraitEnd: '#ec4899',
  portraitShadow: '0 40px 70px rgba(190, 24, 93, 0.22)',
  projectBorder: 'rgba(249, 115, 22, 0.24)',
  projectShadow: '0 25px 40px rgba(234, 88, 12, 0.18)',
  tagBg: 'rgba(249, 115, 22, 0.18)',
  tagText: '#c2410c',
  contactStart: '#f97316',
  contactEnd: '#ec4899',
  contactShadow: '0 30px 60px rgba(236, 72, 153, 0.35)',
  contactText: 'rgba(255, 247, 237, 0.86)',
  formBorder: 'rgba(249, 115, 22, 0.28)',
  formShadow: '0 25px 40px rgba(249, 115, 22, 0.16)',
  inputBg: 'rgba(255, 247, 237, 0.9)',
  focusOutline: 'rgba(250, 204, 21, 0.45)',
  footerText: '#b45309',
  skipBg: '#7c2d12',
  skipText: '#fff7ed',
  socialLink: '#fff7ed',
}

const float = keyframes`
  0% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
  100% { transform: translateY(0); }
`

const Page = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`

const SkipLink = styled.a`
  position: absolute;
  left: -999px;
  top: auto;
  width: 1px;
  height: 1px;
  overflow: hidden;

  &:focus {
    left: 1rem;
    top: 1rem;
    width: auto;
    height: auto;
    padding: 0.75rem 1rem;
    background: ${palette.skipBg};
    color: ${palette.skipText};
    border-radius: 0.5rem;
    box-shadow: 0 12px 30px rgba(124, 45, 18, 0.28);
    z-index: 1000;
  }
`

const SiteHeader = styled.header`
  position: sticky;
  top: 0;
  z-index: 999;
  backdrop-filter: blur(18px);
  background: ${palette.headerBg};
  border-bottom: 1px solid ${palette.headerBorder};
`

const HeaderInner = styled.div`
  margin: 0 auto;
  max-width: 1100px;
  padding: 1.25rem clamp(1.5rem, 4vw, 3rem);
  display: flex;
  align-items: center;
  justify-content: space-between;

  @media (max-width: 720px) {
    flex-direction: column;
    gap: 0.75rem;
  }
`

const LogoMark = styled.span`
  font-size: 1.125rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${palette.logo};
`

const NavList = styled.ul`
  display: flex;
  gap: 1.5rem;
  margin: 0;
  padding: 0;
  list-style: none;
  color: ${palette.navLink};

  a {
    font-size: 0.95rem;
    font-weight: 500;
    position: relative;
    padding-bottom: 0.2rem;
  }

  a::after {
    content: '';
    position: absolute;
    left: 0;
    bottom: 0;
    width: 100%;
    height: 2px;
    background: ${palette.navIndicator};
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 180ms ease;
  }

  a:focus-visible,
  a:hover {
    color: ${palette.navLinkHover};
  }

  a:hover::after,
  a:focus-visible::after {
    transform: scaleX(1);
  }

  @media (max-width: 720px) {
    flex-wrap: wrap;
    justify-content: center;
  }
`

const Section = styled.section`
  padding: clamp(4rem, 6vw, 6.5rem) clamp(1.5rem, 4vw, 3rem);
  background: ${({ accent }) => (accent ? palette.surface : 'transparent')};
  border-radius: ${({ accent }) => (accent ? '2rem' : '0')};
  margin: ${({ accent }) => (accent ? '2.5rem auto' : '0 auto')};
  max-width: 1100px;
  box-shadow: ${({ accent }) => (accent ? palette.accentShadow : 'none')};

  @media (max-width: 720px) {
    border-radius: ${({ accent }) => (accent ? '1.5rem' : '0')};
  }
`

const HeroLayout = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: clamp(2rem, 4vw, 4rem);
  align-items: center;
`

const HeroTitle = styled.h1`
  font-size: clamp(2.75rem, 6vw, 3.75rem);
  line-height: 1.1;
`

const HeroSubtitle = styled.p`
  font-size: clamp(1.05rem, 2.5vw, 1.2rem);
  margin-top: 1.25rem;
  color: ${palette.subtext};
`

const CTAGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  margin-top: 2.5rem;
`

const PrimaryButton = styled.a`
  padding: 0.85rem 1.6rem;
  border-radius: 999px;
  background: linear-gradient(135deg, ${palette.primaryStart} 0%, ${palette.primaryEnd} 100%);
  color: ${palette.surfaceSoft};
  font-weight: 600;
  letter-spacing: 0.02em;
  box-shadow: ${palette.primaryShadow};
  transition: transform 180ms ease, box-shadow 180ms ease;

  &:hover,
  &:focus-visible {
    transform: translateY(-2px);
    box-shadow: ${palette.primaryHoverShadow};
  }
`

const SecondaryButton = styled.a`
  padding: 0.85rem 1.6rem;
  border-radius: 999px;
  background: ${palette.secondaryBg};
  color: ${palette.text};
  font-weight: 600;
  letter-spacing: 0.02em;
  transition: background 180ms ease, transform 180ms ease;

  &:hover,
  &:focus-visible {
    background: ${palette.secondaryHoverBg};
    transform: translateY(-2px);
  }
`

const Portrait = styled.div`
  width: min(320px, 70vw);
  aspect-ratio: 4 / 5;
  margin: 0 auto;
  border-radius: 2.4rem;
  background: linear-gradient(160deg, ${palette.portraitStart} 0%, ${palette.portraitEnd} 100%);
  position: relative;
  overflow: hidden;
  box-shadow: ${palette.portraitShadow};
  animation: ${float} 6s ease-in-out infinite;

  &::after {
    content: '';
    position: absolute;
    inset: 12%;
    border-radius: 2rem;
    background: rgba(248, 250, 252, 0.15);
  }
`

const SectionHeading = styled.h2`
  font-size: clamp(2rem, 3vw, 2.4rem);
  margin-bottom: 1.5rem;
`

const SectionIntro = styled.p`
  max-width: 640px;
  margin-bottom: 3rem;
  color: ${palette.subtext};
`

const AboutGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 2rem;
`

const ExperienceCard = styled.div`
  background: rgba(250, 204, 21, 0.2);
  border-radius: 1.5rem;
  padding: 1.75rem;
  border: 1px solid ${palette.borderSoft};
`

const AccentTitle = styled.h3`
  font-size: 1.1rem;
  margin-bottom: 0.75rem;
`

const ProjectGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: clamp(1.5rem, 3vw, 2rem);
`

const ProjectCard = styled.article`
  background: linear-gradient(135deg, ${palette.surfaceSoft} 0%, #fde68a 100%);
  border-radius: 1.75rem;
  padding: 2rem;
  border: 1px solid ${palette.projectBorder};
  box-shadow: ${palette.projectShadow};
  display: flex;
  flex-direction: column;
  gap: 1.25rem;

  h3 {
    font-size: 1.35rem;
  }

  span {
    font-size: 0.95rem;
    color: ${palette.subtext};
  }
`

const TagList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin: 0;
  padding: 0;
  list-style: none;
`

const Tag = styled.li`
  padding: 0.35rem 0.75rem;
  border-radius: 999px;
  background: ${palette.tagBg};
  color: ${palette.tagText};
  font-size: 0.85rem;
  font-weight: 600;
`

const ContactLayout = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 2.5rem;
  align-items: start;
`

const ContactPanel = styled.div`
  background: linear-gradient(135deg, ${palette.contactStart} 0%, ${palette.contactEnd} 100%);
  border-radius: 1.75rem;
  color: ${palette.surfaceSoft};
  padding: clamp(2rem, 5vw, 2.75rem);
  position: relative;
  overflow: hidden;
  box-shadow: ${palette.contactShadow};
`

const ContactText = styled.p`
  margin-top: 1.25rem;
  color: ${palette.contactText};
`

const ContactFormWrapper = styled.div`
  background: ${palette.surfaceSoft};
  border-radius: 1.75rem;
  padding: clamp(2rem, 5vw, 2.75rem);
  border: 1px solid ${palette.formBorder};
  box-shadow: ${palette.formShadow};
`

const Form = styled.form`
  display: grid;
  gap: 1.4rem;
`

const Label = styled.label`
  display: grid;
  gap: 0.4rem;
  font-size: 0.95rem;
  color: ${palette.subtext};
`

const Input = styled.input`
  padding: 0.85rem 1rem;
  border-radius: 0.85rem;
  border: 1px solid ${palette.formBorder};
  background: ${palette.inputBg};
  transition: border-color 180ms ease, box-shadow 180ms ease;

  &:focus {
    border-color: ${palette.primaryStart};
    box-shadow: 0 0 0 3px ${palette.focusOutline};
    outline: none;
  }
`

const TextArea = styled.textarea`
  padding: 0.85rem 1rem;
  border-radius: 0.85rem;
  min-height: 140px;
  border: 1px solid ${palette.formBorder};
  background: ${palette.inputBg};
  transition: border-color 180ms ease, box-shadow 180ms ease;
  resize: vertical;

  &:focus {
    border-color: ${palette.primaryStart};
    box-shadow: 0 0 0 3px ${palette.focusOutline};
    outline: none;
  }
`

const SubmitButton = styled.button`
  justify-self: start;
  padding: 0.9rem 1.8rem;
  border-radius: 999px;
  border: none;
  background: linear-gradient(135deg, ${palette.primaryStart} 0%, ${palette.primaryEnd} 100%);
  color: ${palette.surfaceSoft};
  font-weight: 600;
  letter-spacing: 0.02em;
  cursor: pointer;
  box-shadow: ${palette.primaryShadow};
  transition: transform 180ms ease, box-shadow 180ms ease;

  &:hover,
  &:focus-visible {
    transform: translateY(-2px);
    box-shadow: ${palette.primaryHoverShadow};
  }

  &:disabled {
    opacity: 0.7;
    cursor: progress;
  }
`

const FormStatus = styled.p`
  font-size: 0.95rem;
  color: ${({ success }) => (success ? '#16a34a' : '#b91c1c')};
  background: ${({ success }) =>
    success ? 'rgba(22, 163, 74, 0.12)' : 'rgba(185, 28, 28, 0.12)'};
  padding: 0.75rem 1rem;
  border-radius: 0.9rem;
`

const SocialList = styled.ul`
  list-style: none;
  margin: 2rem 0 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 1rem;

  li a {
    color: ${palette.socialLink};
    font-weight: 600;
    letter-spacing: 0.03em;
  }

  li a:hover,
  li a:focus-visible {
    color: #fef3c7;
  }
`

const SiteFooter = styled.footer`
  margin-top: auto;
  text-align: center;
  padding: 3rem 1.5rem 4rem;
  color: ${palette.footerText};
  font-size: 0.95rem;
`

function App() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState({ state: 'idle', message: '' })

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!formData.name || !formData.email || !formData.message) {
      setStatus({ state: 'error', message: 'Please fill in every field before sending your message.' })
      return
    }

    setStatus({ state: 'success', message: 'Thanks for reaching out! I will reply within two business days.' })
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <Page>
      <SkipLink href="#main-content">Skip to content</SkipLink>

      <SiteHeader>
        <HeaderInner>
          <LogoMark>VINOTHINI</LogoMark>
          <nav aria-label="Primary">
            <NavList>
              <li><a href="#about">About</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#contact">Contact</a></li>
            </NavList>
          </nav>
        </HeaderInner>
      </SiteHeader>

      <main id="main-content">
        <Section id="hero">
          <HeroLayout>
            <div>
              <HeroTitle>
                Building thoughtful digital products
                <br /> that feel as good as they look.
              </HeroTitle>
              <HeroSubtitle>
                I’m Vinothini, a creative front-end developer specializing in immersive, accessible experiences for fast-growing teams.
              </HeroSubtitle>
              <CTAGroup>
                <PrimaryButton href="#projects">See recent work</PrimaryButton>
                <SecondaryButton href="#contact">Let’s collaborate</SecondaryButton>
              </CTAGroup>
            </div>
            <Portrait aria-hidden="true" />
          </HeroLayout>
        </Section>

        <Section id="about" accent>
          <SectionHeading>About</SectionHeading>
          <SectionIntro>
            With seven years crafting digital products, I translate complex ideas into calm, intuitive interfaces. I work closely with design and product teams to ship polished experiences that scale without sacrificing craft.
          </SectionIntro>
          <AboutGrid>
            <ExperienceCard>
              <AccentTitle>What I do</AccentTitle>
              <p>Design systems, component architecture, motion design, accessibility audits, and product storytelling.</p>
            </ExperienceCard>
            <ExperienceCard>
              <AccentTitle>How I work</AccentTitle>
              <p>Collaborative, detail-focused, and data-informed. I love pairing design thinking with robust engineering foundations.</p>
            </ExperienceCard>
            <ExperienceCard>
              <AccentTitle>Currently exploring</AccentTitle>
              <p>Generative UI tooling, multimodal prototyping, and ways to bring more personality into product experiences.</p>
            </ExperienceCard>
          </AboutGrid>
        </Section>

        <Section id="projects">
          <SectionHeading>Featured Projects</SectionHeading>
          <SectionIntro>
            A selection of recent engagements blending design systems, storytelling, and technical depth. Each project balances pixel-perfection with measurable impact.
          </SectionIntro>
          <ProjectGrid>
            {projects.map((project) => (
              <ProjectCard key={project.title}>
                <div>
                  <h3>{project.title}</h3>
                  <span>{project.year} &bull; {project.role}</span>
                </div>
                <p>{project.description}</p>
                <TagList>
                  {project.tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </TagList>
              </ProjectCard>
            ))}
          </ProjectGrid>
        </Section>

        <Section id="contact" accent>
          <SectionHeading>Let’s create something together</SectionHeading>
          <ContactLayout>
            <ContactPanel>
              <h3>New projects, collaborations, or just a hello—my inbox is open.</h3>
              <ContactText>
                Share a bit about what you’re building and I’ll set up time to explore how we can bring it to life.
              </ContactText>
              <SocialList>
                {socialLinks.map((item) => (
                  <li key={item.label}>
                    <a href={item.href}>{item.label}</a>
                  </li>
                ))}
              </SocialList>
            </ContactPanel>
            <ContactFormWrapper>
              <Form onSubmit={handleSubmit}>
                <Label htmlFor="name">
                  Name
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    autoComplete="name"
                    required
                  />
                </Label>
                <Label htmlFor="email">
                  Email
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                  />
                </Label>
                <Label htmlFor="message">
                  Message
                  <TextArea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Share a few details about your project..."
                    required
                  />
                </Label>
                <SubmitButton type="submit">Send message</SubmitButton>
                {status.state !== 'idle' && (
                  <FormStatus success={status.state === 'success'}>{status.message}</FormStatus>
                )}
              </Form>
            </ContactFormWrapper>
          </ContactLayout>
        </Section>
      </main>

      <SiteFooter>
        © {new Date().getFullYear()} Vino Arul • Crafted with care in React.
      </SiteFooter>
    </Page>
  )
}

export default App
