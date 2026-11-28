import React from 'react';

import PageLayout from '../layouts/PageLayout';
import type { Profile as ProfileType } from '../../types/Profile';
import Profile from '../elements/Profile';
import SEO, { ogTypeProfile } from '../shared/SEO';
import { defaultSiteDescription } from '../../constants/siteMeta';
import ErrorBoundary from '../shared/ErrorBoundary';

type AboutScreenProps = {
  profile: ProfileType,
};

const AboutScreen = (props: AboutScreenProps): React.ReactElement => {
  const { profile } = props;

  return (
    <PageLayout>
      {/* Renders as "Claudia Flores-Saviaga, PhD | LLM Evaluation, Model Behavior & AI Safety". */}
      <SEO
        title="LLM Evaluation, Model Behavior & AI Safety"
        description={defaultSiteDescription}
        type={ogTypeProfile}
      />
      <ErrorBoundary>
        <Profile profile={profile} />
      </ErrorBoundary>
    </PageLayout>
  );
};

export default AboutScreen;
