import prReview from '@app/assets/images/preview/prReview.png';
import diffDoc from '@app/assets/images/preview/diffDoc.png';
import archDoc from '@app/assets/images/preview/archDoc.png';
import apiDocs from '@app/assets/images/preview/apiDocs.png';

export const featureList = [
  {
    title: 'Pull Request Documentation',
    description: 'Creates a summary of the Pull Request and Code review.',
    image: prReview,
  },
  {
    title: 'Updated Code - Documentation Generation',
    description:
      'Merging a pull request into "main" triggers a request to update the code documentation for the changes.',
    image: diffDoc,
  },
  {
    title: 'Full Repository Documentation',
    description:
      'It will generate code documentation of the entire Git repository. Here is a <a href="https://github.com/Snorkell-ai/crewAI/pull/1/files" target="_blank">Sample PR</a> for the same.',
    image: diffDoc,
  },
  {
    title: 'Architecture Documentation',
    description:
      'It generates an architecture diagram of your repository and creates an HTML page (<a href="https://xeno-rat-snorkell-ai-6.netlify.app/" target="_blank">Sample Architecture Documentation</a>) showcasing how each module interacts with others.',
    image: archDoc,
  },
  {
    title: 'API Documentation',
    description:
      'It will generate an HTML page of your APIs endpoints. Here is a sample <a href="https://snorkell.apidocumentation.com/reference#tag/github_app/post/api/app/github/webhook" target="_blank"> API Documentation</a> for the same.',
    image: apiDocs,
  },
];
