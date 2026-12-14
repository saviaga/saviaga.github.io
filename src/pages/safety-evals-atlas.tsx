import React from 'react';

import SafetyEvalsAtlasScreen from '../components/screens/SafetyEvalsAtlasScreen';
import atlasData from '../data/safety-evals-atlas-data.json';
import { SafetyEvalsAtlasData } from '../types/SafetyEvalsAtlas';

const SafetyEvalsAtlasPage = (): React.ReactElement => {
  return (
    <SafetyEvalsAtlasScreen data={atlasData as SafetyEvalsAtlasData} />
  );
};

export default SafetyEvalsAtlasPage;
