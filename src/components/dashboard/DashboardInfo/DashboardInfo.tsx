import React, { useEffect, useState } from 'react';
import { Modal, Typography, Button } from 'antd';
import styled, { DefaultTheme, ThemeProvider } from 'styled-components';
import { useTranslation } from 'react-i18next';

const { Title, Paragraph } = Typography;

// Define your custom theme object
// Define your custom theme object
const theme: DefaultTheme = {
  cardBackground: '#F8F9FA', // Slack-like light background color
  primary8: '#1259b0', // Slack primary color
  textColor: '#1D1C1D', // Slack text color
  borderColor: '#E1E4E8', // Slack border color
};

const FeatureList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 2rem 0;

  li {
    margin: 1rem 0;
    padding: 1rem;
    background-color: white;
    border: 1px solid ${({ theme }) => theme.borderColor};
    border-radius: 5px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    transition: transform 0.2s;

    &:hover {
      transform: translateY(-5px);
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    }
  }
`;

/* Add this to your styled-components or CSS file */
const FeatureCard = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  background: ${({ theme }) => theme.cardBackground};
  border: 1px solid ${({ theme }) => theme.borderColor};
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
  padding: 2rem;
  margin: 1rem 0;
  transition: transform 0.2s, box-shadow 0.2s;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  }
`;
const FeatureImage = styled.img`
  width: 100%;
  max-width: 200px;
  height: auto;
  border-radius: 5px;
  margin-bottom: 1rem;
`;

const FeatureContent = styled.div`
  text-align: center;

  h4 {
    font-size: 1.25rem;
    font-weight: bold;
    margin-bottom: 0.5rem;
  }

  p {
    font-size: 1rem;
    color: ${({ theme }) => theme.textColor};
    line-height: 1.5;
    margin: 0.5rem 0;
  }
`;



const Navigation = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 1rem;
`;

const NavButton = styled(Button)`
  font-size: 1.5rem;
  background-color: ${({ theme }) => theme.primary8};
  border: none;
  color: #fff;
  &:hover {
    background-color: ${({ theme }) => theme.primary8};
    opacity: 0.8;
  }
`;

const StyledModal = styled(Modal)`
  .ant-modal-content {
    background-color: ${({ theme }) => theme.cardBackground};
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    padding: 2rem;
  }
  .ant-modal-header {
    background-color: ${({ theme }) => theme.cardBackground};
    border-bottom: none;
    padding: 0;
    margin-bottom: 1rem;
  }
  .ant-modal-title {
    color: ${({ theme }) => theme.textColor};
    font-size: 1.5rem;
    font-weight: bold;
  }
  .ant-modal-close-x {
    color: ${({ theme }) => theme.textColor};
  }
`;


const cardContents = [
  {
    title: 'Pull Request Documentation',
    description: 'This card includes a summary of the pull request and code review.',
    image: 'public/prReview.png'
  },
  {
    title: 'Pull Request Documentation',
    description: 'This card includes a summary of the pull request and code review.',
    image: 'public/prReview.png'
  },
  {
    title: 'Updated Code Documentation Generation',
    description: 'Whenever the pull request is merged to the main branch, it will generate a new pull request with a code documentation of the modified code. You can also generate code documentation from the above step using the Snorkel Config file.',
    image: 'public/prReview.png'

  },
  {
    title: 'Full Repository Documentation',
    description: 'It will generate code documentation of the entire Git repository.',
    image: 'path/to/image1.jpg'
  },
  {
    title: 'Architecture Documentation',
    description: 'It will generate an architecture diagram of your repository, creating an HTML page hosted at a URL which shows how each module in your repo interacts with others. This is helpful for onboarding new developers.',
    image: 'path/to/image1.jpg'

  },
  {
    title: 'API Documentation',
    description: 'It will generate an HTML page of your hosted Open APIs.',
    
  }
];

export const DashboardInfo: React.FC = () => {
  const { t } = useTranslation();
  const [isModalVisible, setIsModalVisible] = useState(true);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);

  useEffect(() => {
    const hasSeenIntro = !localStorage.getItem('hasSeenIntro');
    if (!hasSeenIntro) {
      setIsModalVisible(true);
      localStorage.setItem('hasSeenIntro', 'true');
    } else {
      setIsModalVisible(false);
    }
  }, []);

  const handleNext = () => {
    setCurrentCardIndex((prevIndex) => (prevIndex + 1) % cardContents.length);
  };

  const handlePrev = () => {
    setCurrentCardIndex((prevIndex) => (prevIndex - 1 + cardContents.length) % cardContents.length);
  };

  return (
    <ThemeProvider theme={theme}>
      <StyledModal
        title={isModalVisible && currentCardIndex === 0 ? t('dashboard.welcomeTitle') : cardContents[currentCardIndex].title}
        visible={isModalVisible}
        footer={null}
        onCancel={() => setIsModalVisible(false)}
        closable={currentCardIndex === 0}
      >
        {currentCardIndex === 0 ? (
          <>
            <Paragraph>
              {t('dashboard.welcomeDescStart')}.<br />
              Install {' '}
              <a href="https://github.com/apps/penify-dev" target="_blank" rel="noopener noreferrer">
                {t('dashboard.docGenLink')}{' '}
              </a> if you haven't installed.
            </Paragraph>
            <Title level={4}>Features</Title>
            <FeatureList>
              {cardContents.filter((itm, index)=> {
                return index> 0;
              }).map((content, index) => (
                <li key={index}>
                  <strong>{content.title}</strong>
                </li>
              ))}
            </FeatureList>
            <Button type="primary" onClick={handleNext} style={{ backgroundColor: theme.primary8, border: 'none' }}>
              {t('Get Started')}
            </Button>
          </>
        ) : (
          <>
            <FeatureCard>
              <FeatureImage src={cardContents[currentCardIndex].image} alt={`Image for ${cardContents[currentCardIndex].title}`} />
              <FeatureContent>
                <h4>{cardContents[currentCardIndex].title}</h4>
                <Paragraph>{cardContents[currentCardIndex-1].description}</Paragraph>
              </FeatureContent>
            </FeatureCard>
            <Navigation>
              <NavButton onClick={handlePrev}>{'<'}</NavButton>
              <NavButton onClick={handleNext}>{'>'}</NavButton>
            </Navigation>
          </>
        )}
      </StyledModal>
    </ThemeProvider>
  );
};