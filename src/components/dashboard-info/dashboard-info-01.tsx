import Paragraph from 'antd/lib/typography/Paragraph';
import Title from 'antd/lib/typography/Title';
import { Link } from 'react-router-dom';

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
            ✨ <strong>Raise Pull Request: </strong>
            <span>
              Raise a pull request to your <span style={{ color: '#7568f6' }}> &quot;main/master&quot; </span> branch in
              your repository.
            </span>
          </li>
          <li>
            ✨ <strong>Merge Pull Request: </strong>
            <span>
              Once merged, a PR with an human-readable <span style={{ color: '#7568f6' }}>Docstrings</span> for your
              changes will be raised.
            </span>
          </li>
        </ol>
      </div>
      <br />
      <div>
        <Title level={4}>Signup & Referral Coupons! </Title>

        <ol style={{ listStyle: 'none' }}>
          <li>
            <span>
              ➼ We have a referral program where you can earn <span style={{ color: '#7568f6' }}>1$</span> for every
              user you refer to Snorkell.ai. You can find the referral link in the dashboard.
            </span>
          </li>
          <li>
            <span>
              ➼ You can redeem your referral coupons by going to the <Link to="/redeem-coupons">Coupons</Link> tab in
              the dashboard.
            </span>
          </li>
        </ol>
      </div>
    </>
  );
};
