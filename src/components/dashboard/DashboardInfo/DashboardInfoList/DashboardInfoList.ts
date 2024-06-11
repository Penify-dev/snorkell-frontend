import prReview from '@app/assets/images/preview/prReview.png';
import diffDoc from '@app/assets/images/preview/diffDoc.png';
import archDoc from '@app/assets/images/preview/archDoc.png';
import apiDocs from '@app/assets/images/preview/apiDocs.png';

export const featureList = [
  {
    title: '1. Pull Request Documentation',
    description: 'Creates a summary of the Pull Request and Code review.',
    image: prReview,
  },
  {
    title: '2. Updated Code - Documentation Generation',
    description:
      'Whenever the pull request is merged to the "main/master" branch, it will generate a new pull request with a code documentation of the modified code.',
    image: diffDoc,
  },
  {
    title: '3. Full Repository Documentation',
    description:
      'It will generate code documentation of the entire Git repository. Here is a <a href="https://github.com/Snorkell-ai/crewAI/pull/1/files" target="_blank">Sample PR</a> for the same.',
    image: diffDoc,
  },
  {
    title: '4. Architecture Documentation',
    description:
      'It will generate an architecture diagram of your repository, creating an HTML page (<a href="https://xeno-rat-snorkell-ai-6.netlify.app/" target="_blank">Sample Architecture Documentation</a>) hosted at a URL which shows how each module in your repo interacts with others.',
    image: archDoc,
  },
  {
    title: '5. API Documentation',
    description:
      'It will generate an HTML page of your hosted Open APIs. Here is a sample <a href="https://snorkell.apidocumentation.com/reference#tag/github_app/post/api/app/github/webhook" target="_blank"> API Documentation</a> for the same.',
    image: apiDocs,
  },
];
