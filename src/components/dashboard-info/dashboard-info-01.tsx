import Paragraph from 'antd/lib/typography/Paragraph';
import Title from 'antd/lib/typography/Title';

export const DashboardInfo01 = () => {
  return (
    <>
      <div>
        <Title level={3}>Welcome to Snorkell.ai!</Title>
        <Paragraph>
          👋 Hey there! Thank you for choosing Snorkell.ai:{' '}
          <a href="https://github.com/apps/snorkell-ai" target="_blank" rel="noreferrer">
            Automated Documentation Generator
          </a>
          . We are super excited to have you on board.
        </Paragraph>
      </div>

      <br />

      <div>
        <Title level={4}>Here is what you can do with our tool:</Title>

        <ul style={{ listStyle: 'none' }}>
          <li style={{ marginBlock: '8px' }}>
            ✔ <strong>Automate Your Documentation: </strong>
            <span>Easily generate docs directly from your GitHub repositories.</span>
          </li>
          <li>
            ✔ <strong>Multi-Language Support: </strong>
            <span>Seamlessly generate docs for projects in JavaScript, TypeScript, Python, Java, and Kotlin.</span>
          </li>
        </ul>
      </div>

      <br />

      <div>
        <Title level={4}>Need a hand getting started? </Title>

        <ol style={{ listStyle: 'none' }}>
          <li>
            🔍 <strong>Find our PR </strong>
            <p>
              Spot our pull request titled
              <span style={{ color: '#7568f6' }}>
                {' '}
                &ldquo;[Snorkell.ai]: Setting up Automated AI-Driven Documentation for GitHub&rdquo;
              </span>{' '}
              in your Project Repository.
            </p>
          </li>

          <li>
            🤖 <strong>Enable Snorkell.ai </strong>
            <p>
              This PR contains the necessary changes needed to enable Snorkell.ai in your repository. Review and then
              merge it.
            </p>
          </li>

          <li>
            ✨ <strong>Automatic Documentation </strong>
            <p>
              Once merged, any changes made to your
              <span style={{ color: '#7568f6' }}> &quot;main/master&quot; </span> branch will automatically trigger
              Snorkell.ai to update your documentation.
            </p>
          </li>
        </ol>
      </div>
    </>
  );
};
