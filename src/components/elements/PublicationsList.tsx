import React from 'react';

import Cards, { cardModeList } from '../shared/Cards';
import { Publication } from '../../types/Publication';
import PublicationPreview from './PublicationPreview';

type PublicationsListProps = {
  publications: Publication[],
};

const PublicationsList = (props: PublicationsListProps): React.ReactElement => {
  const { publications } = props;

  // Shown in the exact order of src/data/publications.ts (newest first).
  const publicationElements = publications
    .map((publication) => {
      return (
        <PublicationPreview
          publication={publication}
          key={publication.publisher + publication.title}
        />
      );
    });

  return (
    <Cards mode={cardModeList}>
      {publicationElements}
    </Cards>
  );
};

export default PublicationsList;
