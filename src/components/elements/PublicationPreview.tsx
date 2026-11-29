import React from 'react';
import { FaInfoCircle } from '@react-icons/all-files/fa/FaInfoCircle';

import Card, { cardModeRow } from '../shared/Card';
import CardContent, { cardContentModeRow } from '../shared/CardContent';
import CardTitle from '../shared/CardTitle';
import Row from '../shared/Row';
import { Publication } from '../../types/Publication';
import Publisher from '../shared/Publisher';
import { publishers } from '../../data/publishers';
import Tooltip from '../shared/Tooltip';

type PublicationPreviewProps = {
  publication: Publication | null;
};

const PublicationPreview = (
  props: PublicationPreviewProps,
): React.ReactElement | null => {
  const { publication } = props;

  if (!publication) {
    return null;
  }

  const authorsText = (publication.authors || []).join(', ');
  const authorsLine = authorsText ? (
    <div className="mb-3 font-light">
      {authorsText.endsWith('.') ? authorsText : `${authorsText}.`}
    </div>
  ) : null;

  /* eslint-disable react/no-array-index-key */
  const publicationSummary = publication.summary && publication.summary.length ? (
    <div className="mb-3 font-light">
      {publication.summary.map((summaryLine: string, index: number) => (
        <p key={index}>{summaryLine}</p>
      ))}
    </div>
  ) : null;

  const publisherDetails =publishers[publication.publisher].description ? (
    <div className="ml-2">
      <Tooltip content={publishers[publication.publisher].description}>
        <FaInfoCircle />
      </Tooltip>
    </div>
  ) : null;

  return (
    <Card mode={cardModeRow}>
      <CardContent mode={cardContentModeRow}>
        <CardTitle link={publication.link} newTab>{publication.title}</CardTitle>
        <Row className="mb-3 justify-between">
          <div className="flex flex-row justify-center items-center">
            <Publisher
              publisher={publication.publisher}
              publisherLogo={publishers[publication.publisher].logo}
              label={publication.venue}
            />
            {publisherDetails}
          </div>
        </Row>
        {authorsLine}
        {publicationSummary}
      </CardContent>
    </Card>
  );
};

export default PublicationPreview;
