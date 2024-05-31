import React, { useEffect, useState } from 'react';
import { Modal, Typography, Button } from 'antd';
import styled, { DefaultTheme, ThemeProvider } from 'styled-components';
import { useTranslation } from 'react-i18next';

const { Title, Paragraph } = Typography;

const theme: DefaultTheme = {
  cardBackground: '#F8F9FA',
  primary8: '#1259b0',
  textColor: '#1D1C1D',
  borderColor: '#E1E4E8',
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
  transition:
    transform 0.2s,
    box-shadow 0.2s;
  width: 100%;
`;

const FeatureImage = styled.img`
  width: 100%;
  max-width: 800px; // Ensures image does not exceed this width
  height: auto;
  border-radius: 5px;
  margin-bottom: 1rem;
  transition: transform 0.3s ease-in-out; // Smooth transition for scaling

  &:hover {
    transform: scale(1.2); // Increase size by 20%
  }
`;

const FeatureContent = styled.div`
  text-align: center;
  width: 100%;

  h4 {
    font-size: 1.5rem;
    font-weight: bold;
    margin-bottom: 0.5rem;
  }

  p {
    font-size: 1.25rem;
    color: ${({ theme }) => theme.textColor};
    line-height: 1.5;
    margin: 0.5rem 0;
  }

  .description-content {
    font-size: 1.25rem;
    color: ${({ theme }) => theme.textColor};
    line-height: 1.5;
    margin: 0.5rem 0;
  }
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
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
`;

const Navigation = styled.div`
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 1rem;
`;

const PrevButton = styled(NavButton)`
  left: 0;
`;

const NextButton = styled(NavButton)`
  right: 0;
`;

const StyledModal = styled(Modal)`
  width: 50vw !important; /* Increase modal width */
  max-width: 70vw !important; /* Ensure it doesn't exceed the screen width */
  .ant-modal-content {
    background-color: ${({ theme }) => theme.cardBackground};
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    padding: 1rem;
    position: relative; /* Add relative positioning */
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
    description: 'Creates a summary of the Pull Request Summary and Code review.',
    image: 'public/prReview.png',
  },
  {
    title: 'Pull Request Documentation',
    description: 'Creates a summary of the Pull Request Summary and Code review.',
    image: 'public/prReview.png',
  },
  {
    title: 'Updated Code - Documentation Generation',
    description:
      'Whenever the pull request is merged to the "main/master" branch, it will generate a new pull request with a code documentation of the modified code.',
    image: 'public/diffDoc.png',
  },
  {
    title: 'Full Repository Documentation',
    description:
      'It will generate code documentation of the entire Git repository. Here is a link to <a href="https://github.com/Snorkell-ai/crewAI/pull/1/files" target="_blank"> Sample PR </a> for the same.',
    image: 'public/diffDoc.png',
  },
  {
    title: 'Architecture Documentation',
    description:
      'It will generate an architecture diagram of your repository, creating an HTML page(<a href="https://github.com/Snorkell-ai/crewAI/pull/1/files" target="_blank">Sample Architecture Documentation</a>) hosted at a URL which shows how each module in your repo interacts with others. This is helpful for onboarding new developers.',
    image: 'public/archDoc.png',
  },
  {
    title: 'API Documentation',
    description:
      'It will generate an HTML page of your hosted Open APIs. Here is a sample <a href="https://snorkell.apidocumentation.com/reference#tag/github_app/post/api/app/github/webhook" target="_blank"> API Documentation</a> for the same.',
    image: 'public/apiDocs.png',
  },
];
//export const VendorDropdown: React.FC<VendorDropdownProps> = ({ setSelectedVendor, selectedVendor, vendorOptions }) => {
// export const DashboardInfo: React.FC<{}> = ({repoLen: Number}) => {

export const DashboardInfo: React.FC<{repoLen: number}> = ({repoLen}) => {
  const { t } = useTranslation();
  const [isModalVisible, setIsModalVisible] = useState(true);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);

  useEffect(() => {
    const hasSeenIntro = repoLen === 0 ? false: localStorage.getItem('hasSeenIntro');
    console.log(repoLen, hasSeenIntro);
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
        title={isModalVisible && currentCardIndex === 0 ? t('dashboard.welcomeTitle') : ''}
        visible={isModalVisible}
        footer={null}
        onCancel={() => setIsModalVisible(false)}
        closable={currentCardIndex === 0}
      >
        {currentCardIndex === 0 ? (
          <>
            <Paragraph>
              {t('dashboard.welcomeDescStart')}<br />
              Install the {' '}
              <a href="https://github.com/apps/penify-dev" target="_blank" rel="noopener noreferrer">
                {t('Github App')}{' '}
              </a>{' '}
              if you haven't installed. 
              <br />We have ton of features that will make your life easy as a Developer.
            </Paragraph>
            <Title level={4}>Features</Title>
            <FeatureList>
              {cardContents
                .filter((itm, index) => index > 0)
                .map((content, index) => (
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
              <FeatureImage
                src={cardContents[currentCardIndex].image}
                alt={`Image for ${cardContents[currentCardIndex].title}`}
              />
              <FeatureContent>
                <h4>{cardContents[currentCardIndex].title}</h4>
                <div
                  className="description-content"
                  dangerouslySetInnerHTML={{ __html: cardContents[currentCardIndex].description }}
                />
              </FeatureContent>
            </FeatureCard>
            <Navigation>
              <PrevButton onClick={handlePrev}>{'<'}</PrevButton>
              <NextButton onClick={handleNext}>{'>'}</NextButton>
            </Navigation>
          </>
        )}
      </StyledModal>
    </ThemeProvider>
  );
};