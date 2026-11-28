import React from 'react';
import PageLayout from '../components/layouts/PageLayout';
import H, { hLevel } from '../components/shared/H';
import SEO, { ogTypeProfile } from '../components/shared/SEO';

const AboutPage = (): React.ReactElement => {
  return (
    <PageLayout>
      <SEO
        title="About"
        description="About Claudia Flores-Saviaga, PhD: Human-Centered AI researcher in LLM evaluation, model behavior, and AI safety, and AI Development Lead at Meta’s Oversight Board. Bio, academic service, honors, and education."
        type={ogTypeProfile}
      />
      <H level={hLevel.h1}>About</H>

      <div className="mt-8">
        <H level={hLevel.h2}>Bio</H>
        <p className="mt-4 font-light leading-relaxed">
          Hi, I’m Claudia, a Computer Science PhD and Human-Centered AI researcher working at the
          intersection of LLM evaluation, model behavior, AI safety, and real-world governance.
        </p>
        <p className="mt-4 font-light leading-relaxed">
          In my research, I apply methods from Human-Computer Interaction and computational social
          science to study how large language models and agentic systems behave under real-world
          social, multilingual, and policy constraints. My recent work examines context-aware agentic
          guardrails across languages (NeurIPS 2026) and model evaluation awareness, alongside
          published research at CHI, CSCW, HCOMP, ICWSM, and EAAMO.
        </p>
        <p className="mt-4 font-light leading-relaxed">
          In industry, I am AI Development Lead at Meta’s Oversight Board, where I own data and AI
          strategy, establish evaluation frameworks for AI tools (accuracy, reliability, bias,
          security, and human oversight), monitor Meta’s implementation of Board decisions, and use
          technical analysis to advise Board panels on policy recommendations, including their
          practicality and implementation by human content moderators and automated systems across
          Meta’s product ecosystem (Facebook, Instagram, and Threads). Previously, I was a Data
          Scientist at Twitter Cortex and a Facebook Computational Social Science Research Fellow.
        </p>
      </div>

      <div className="mt-12">
        <H level={hLevel.h2}>Academic Service</H>
        <p className="mt-4 mb-6 font-light text-gray-600">
          Editorial and Committee Participations
        </p>

        <div className="space-y-8">
          {/* 2027 */}
          <div>
            <H level={hLevel.h3}>2027</H>
            <ul className="mt-3 space-y-2 font-light">
              <li><span className="font-medium">AIxVR:</span> Program Committee (PC)</li>
              <li><span className="font-medium">ACM TRUST 2027</span> (Conference on Trustworthy and Responsible AI and Computing Systems): Reviewer</li>
            </ul>
          </div>

          {/* 2026 */}
          <div>
            <H level={hLevel.h3}>2026</H>
            <ul className="mt-3 space-y-2 font-light">
              <li><span className="font-medium">NeurIPS:</span> Reviewer</li>
              <li><span className="font-medium">CHI:</span> Program Committee (PC)</li>
              <li><span className="font-medium">CSCW:</span> Program Committee (PC)</li>
              <li><span className="font-medium">IUI:</span> Program Committee (PC)</li>
              <li><span className="font-medium">AIxVR:</span> Program Committee (PC)</li>
            </ul>
          </div>

          {/* 2025 */}
          <div>
            <H level={hLevel.h3}>2025</H>
            <ul className="mt-3 space-y-2 font-light">
              <li><span className="font-medium">CHI:</span> Associate Chair (AC)</li>
              <li><span className="font-medium">UIST:</span> Program Committee (PC)</li>
              <li><span className="font-medium">AIxVR:</span> Program Committee (PC)</li>
            </ul>
          </div>

          {/* 2024 */}
          <div>
            <H level={hLevel.h3}>2024</H>
            <ul className="mt-3 space-y-2 font-light">
              <li><span className="font-medium">AIxVR:</span> Program Committee (PC)</li>
              <li><span className="font-medium">WebSci:</span> Program Committee (PC)</li>
              <li><span className="font-medium">IUI:</span> Program Committee (PC)</li>
              <li><span className="font-medium">CSCW:</span> Associate Chair (AC)</li>
            </ul>
          </div>

          {/* 2023 */}
          <div>
            <H level={hLevel.h3}>2023</H>
            <ul className="mt-3 space-y-2 font-light">
              <li><span className="font-medium">HCOMP:</span> Industry and Sponsorship Co-Chair</li>
              <li><span className="font-medium">CHI:</span> Program Committee (PC)</li>
              <li><span className="font-medium">WebSci:</span> Program Committee (PC)</li>
              <li><span className="font-medium">IUI:</span> Program Committee (PC)</li>
              <li><span className="font-medium">CSCW:</span> Associate Chair (AC)</li>
            </ul>
          </div>

          {/* 2022 */}
          <div>
            <H level={hLevel.h3}>2022</H>
            <ul className="mt-3 space-y-2 font-light">
              <li><span className="font-medium">WebSci:</span> Program Committee (PC)</li>
              <li><span className="font-medium">IUI:</span> Program Committee (PC)</li>
              <li><span className="font-medium">CSCW:</span> Associate Chair (AC)</li>
              <li><span className="font-medium">AIVR:</span> Program Committee (PC)</li>
            </ul>
          </div>

          {/* 2021 */}
          <div>
            <H level={hLevel.h3}>2021</H>
            <ul className="mt-3 space-y-2 font-light">
              <li><span className="font-medium">CHI:</span> Late Breaking Work, Program Committee (PC)</li>
              <li><span className="font-medium">CSCW:</span> Program Committee (PC)</li>
              <li><span className="font-medium">IUI:</span> Program Committee (PC)</li>
              <li><span className="font-medium">ICWSM:</span> Program Committee (PC)</li>
            </ul>
          </div>

          {/* 2020 */}
          <div>
            <H level={hLevel.h3}>2020</H>
            <ul className="mt-3 space-y-2 font-light">
              <li><span className="font-medium">CHI:</span> Late Breaking Work, Associate Chair (AC)</li>
              <li><span className="font-medium">ICWSM:</span> Program Committee (PC)</li>
              <li><span className="font-medium">IUI:</span> Program Committee (PC)</li>
              <li><span className="font-medium">IEEE AIVR:</span> Program Committee (PC)</li>
            </ul>
          </div>

          {/* 2019 */}
          <div>
            <H level={hLevel.h3}>2019</H>
            <ul className="mt-3 space-y-2 font-light">
              <li><span className="font-medium">CHI:</span> Program Committee (PC)</li>
              <li><span className="font-medium">ICWSM:</span> Program Committee (PC)</li>
              <li><span className="font-medium">IUI:</span> Program Committee (PC)</li>
            </ul>
          </div>

          {/* 2018 */}
          <div>
            <H level={hLevel.h3}>2018</H>
            <ul className="mt-3 space-y-2 font-light">
              <li><span className="font-medium">CSCW:</span> Program Committee (PC)</li>
              <li><span className="font-medium">IUI:</span> Program Committee (PC)</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-12">
        <H level={hLevel.h2}>Fellowships, Honors & Awards</H>
        <div className="mt-6 space-y-4 font-light">
          <div>
            <p className="font-semibold">MIT AI Alignment (MAIA) AI Safety Fundamentals Fellow</p>
            <p className="text-gray-600">2026</p>
          </div>
          <div>
            <p className="font-semibold">Facebook Emerging Scholar Fellowship</p>
            <p className="text-gray-600">2019</p>
          </div>
          <div>
            <p className="font-semibold">Highest Distinction, M.S. in Information Technology, Carnegie Mellon University</p>
            <p className="text-gray-600">2012</p>
          </div>
          <div>
            <p className="font-semibold">Sigma Xi: The Scientific Research Honor Society</p>
            <p className="text-gray-600">Member (by invitation only)</p>
          </div>
          <div>
            <p className="font-semibold">Upsilon Pi Epsilon: The Computer Science Honorary Society</p>
            <p className="text-gray-600">Member</p>
          </div>
        </div>
      </div>

      <div className="mt-12">
        <H level={hLevel.h2}>Education & Professional Training</H>
        <div className="mt-6 space-y-4 font-light">
          <div>
            <p className="font-semibold">Ph.D. in Computer Science</p>
            <p className="text-gray-600">Northeastern University, USA</p>
          </div>
          <div>
            <p className="font-semibold">Ph.D. Summer Doctoral Program</p>
            <p className="text-gray-600">Oxford Internet Institute, University of Oxford, UK</p>
          </div>
          <div>
            <p className="font-semibold">M.S. in Information Technology (Highest Distinction)</p>
            <p className="text-gray-600">Carnegie Mellon University, USA</p>
          </div>
          <div>
            <p className="font-semibold">M.S. in Information Technology Management</p>
            <p className="text-gray-600">Monterrey Institute of Technology and Higher Education, Mexico</p>
          </div>
          <div>
            <p className="font-semibold">B.S. in Computer Systems Engineering</p>
            <p className="text-gray-600">University of the Americas (UDLAP), Mexico</p>
          </div>
          <div>
            <p className="font-semibold">Stanford Artificial Intelligence Professional Program</p>
            <p className="text-gray-600">
              CGOE, 2026 — Reinforcement
              Learning (XCS234), Deep Generative Models (XCS236), Natural Language Processing with
              Deep Learning (XCS224N), and Ethics, Technology & Public Policy for Practitioners
            </p>
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default AboutPage;
