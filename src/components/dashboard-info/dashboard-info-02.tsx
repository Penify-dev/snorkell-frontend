import Paragraph from 'antd/lib/typography/Paragraph';
import Title from 'antd/lib/typography/Title';

export const DashboardInfo02 = () => {
  return (
    <>
      <div>
        <Title level={3}>Welcome to Snorkell.ai!</Title>
        <Paragraph>
          👋 Hey there! Thank you for choosing Snorkell.ai: Ultimate AI-Powered{' '}
          <a
            href="https://marketplace.visualstudio.com/items?itemName=Snorkell.snorkell"
            target="_blank"
            rel="noreferrer"
          >
            Coding Assistant
          </a>{' '}
          extension for Visual Studio Code.
        </Paragraph>
      </div>

      <br />

      <div>
        <Title level={4}>Here is what you can do with our extension:</Title>

        <ul style={{ listStyle: 'none' }}>
          <li style={{ marginBlock: '8px' }}>
            ✔ <strong>Integrate AI Chat: </strong>
            <span>
              Got questions about your code? Just highlight code block and ask away in Snorkell.ai&apos;s chat for
              detailed answer.
            </span>
          </li>

          <li style={{ marginBlock: '8px' }}>
            ✔ <strong>Automatic Documentation: </strong>
            <span>Capable of automatically generating documentation for your codebase.</span>
          </li>

          <li style={{ marginBlock: '8px' }}>
            ✔ <strong>Explain Code: </strong>
            <span>
              Right-click on any code block and our Explain feature will break it down for you in friendly and easy to
              understand way.
            </span>
          </li>

          <li style={{ marginBlock: '8px' }}>
            ✔ <strong>Smart Code Review: </strong>
            <span>Get suggestions on best practises, optimization tips and ways to enhance your codebase.</span>
          </li>

          <li>
            ✔ <strong>Language Support: </strong>
            <span>Explore and experiment freely with our robust support for over 60 programming languages.</span>
          </li>
        </ul>
      </div>

      <br />

      <div>
        <Title level={4}>Need a hand getting started? </Title>

        <ol style={{ listStyle: 'none' }}>
          <li>
            ⚒️
            <strong> Installation: </strong>
            <p>
              Start your Visual Studio Code IDE, and go to the extensions markelplace panel, and search for{' '}
              <span style={{ color: '#7568f6' }}>&ldquo;Snorkell.ai&rdquo;</span> and hit Install.
            </p>
          </li>

          <li>
            🔑
            <strong> Login / Register: </strong>
            <p>
              Right-click on a file on VSCode and <em>Snorkell.ai</em> menu will appear, select the option{' '}
              <em style={{ color: '#7568f6' }}>Open Chat</em> provided in the context menu. Enter your credentials in
              the login interface, or follow the steps to create a new account.
            </p>
          </li>

          <li>
            📖
            <strong> Using the Extension: </strong>
            <p>
              Highlight a block of code, Right-click and look for the <em>Snorkell.ai</em> menu, select{' '}
              <em>Explain Code</em> and a side panel will display the explanation or allow further interaction for
              specific code queries.
            </p>
          </li>
        </ol>
      </div>
    </>
  );
};
