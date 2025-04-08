import prReview from '@app/assets/images/preview/prReview.png';
import diffDoc from '@app/assets/images/preview/diffDoc.png';
import archDoc from '@app/assets/images/preview/archDoc.png';
import apiDocs from '@app/assets/images/preview/apiDocs.png';

export const featureList = [
  {
    title: '1. Instant Pull Request Insights',
    description: 'Transform complex Pull Requests into clear, concise summaries instantly with our fine-tuned LLM analysis. <a href="https://docs.penify.dev/docs/instant-pull-request-insight.html" target="_blank">Click here for details</a>',
    image: prReview,
  },
  {
    title: '2. CI - Automated Documentation Updates',
    description:
      'Never worry about outdated documentation again! When your code changes, your docs change too. <a href="https://docs.penify.dev/docs/ci-commit-documentation.html" target="_blank"> Read the details.</a>',
    image: diffDoc,
  },
  {
    title: '3. Comprehensive Repository Documentation',
    description:
      'Unlock the full potential of your codebase with one click. Generate complete documentation for your entire repository in minutes.<br> <a href="https://github.com/Snorkell-ai/crewAI/pull/1/files" target="_blank">See an example</a> of how powerful it is! Learn how to use it in our <a href="https://docs.penify.dev/docs/repo-documentation.html" target="_blank">guide</a>.',
    image: diffDoc,
  },
  {
    title: '4. Interactive Architecture Visualization',
    description:
      'See your code from a bird\'s eye view with beautiful, interactive architecture diagrams. <a href="https://xeno-rat-snorkell-ai-6.netlify.app/" target="_blank">Explore a live example!</a>',
    image: archDoc,
  },
  {
    title: '5. Professional API Documentation',
    description:
      'Elevate your API experience with automatically generated, developer-friendly API documentation. Increase adoption, reduce support requests, with our interactive, always up-to-date API references.<br><a href="https://snorkell.apidocumentation.com/reference#tag/github_app/post/api/app/github/webhook" target="_blank">Experience our API docs</a>. Explore the <a href="https://docs.penify.dev/docs/instant-pull-request-insight.html" target="_blank">documentation</a> for more details.',
    image: apiDocs,
  },
];
