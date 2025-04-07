import prReview from '@app/assets/images/preview/prReview.png';
import diffDoc from '@app/assets/images/preview/diffDoc.png';
import archDoc from '@app/assets/images/preview/archDoc.png';
import apiDocs from '@app/assets/images/preview/apiDocs.png';

export const featureList = [
  {
    title: '1. Instant Pull Request Insights',
    description: 'Transform complex pull requests into clear, concise summaries instantly. Save hours of code review time with AI-powered analysis that highlights key changes, potential issues, and improvement opportunities at a glance.',
    image: prReview,
  },
  {
    title: '2. Automated Documentation Updates',
    description:
      'Never worry about outdated documentation again! When your code changes, your docs change too. Our system automatically generates a new pull request with precise documentation for all modified code, keeping your team in sync and your codebase transparent.',
    image: diffDoc,
  },
  {
    title: '3. Comprehensive Repository Documentation',
    description:
      'Unlock the full potential of your codebase with one click. Generate complete, professional documentation for your entire repository in minutes instead of days. New team members can get up to speed faster, and veterans gain fresh insights. <a href="https://github.com/Snorkell-ai/crewAI/pull/1/files" target="_blank">See a real example</a> of how powerful this can be!',
    image: diffDoc,
  },
  {
    title: '4. Interactive Architecture Visualization',
    description:
      'See your code from a bird\'s eye view with beautiful, interactive architecture diagrams. Understand complex systems at a glance, identify optimization opportunities, and communicate technical concepts clearly to both technical and non-technical stakeholders. <a href="https://xeno-rat-snorkell-ai-6.netlify.app/" target="_blank">Explore a live example</a> and imagine what this could do for your project!',
    image: archDoc,
  },
  {
    title: '5. Professional API Documentation',
    description:
      'Elevate your API experience with automatically generated, developer-friendly documentation. Increase adoption, reduce support requests, and make integration seamless with interactive, always up-to-date API references. <a href="https://snorkell.apidocumentation.com/reference#tag/github_app/post/api/app/github/webhook" target="_blank">Experience our API docs</a> and see the difference quality documentation makes.',
    image: apiDocs,
  },
];
