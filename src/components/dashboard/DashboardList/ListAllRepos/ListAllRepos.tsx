import { GitAppUsageType, getGitAppUsage } from '@app/api/git.api';
import { BaseSpin } from '@app/components/common/BaseSpin/BaseSpin';
import { Flex } from 'antd';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { VendorDropdown, VendorIconKey, vendorIcon } from '../../common/VendorDropdown/VendorDropdown';
import { InnerBaseCard, OuterBaseCard, TransparentCard } from './ListAllRepos.Styles';
import { BaseRow } from '@app/components/common/BaseRow/BaseRow';
import { BaseCol } from '@app/components/common/BaseCol/BaseCol';
import { EyeOutlined, GithubOutlined, GitlabOutlined, CloudOutlined } from '@ant-design/icons';
import { SearchDropdown } from '../../common/SearchDropdown/SearchDropdown';
import { Button, Typography, Modal } from 'antd';
import ConnectMoreVendors from './ConnectMoreVendors';
import { v4 as uuidv4 } from 'uuid';
import CustomTerminal, { MessageType, TerminalMessage } from '../../DashboardTerminal/CustomTerminal';
import EventSourceWithAuth from '@app/utils/EventSourceWithAuth';
import { readToken } from '@app/services/localStorage.service';
import { BitBucketOutlined } from '../../common/VendorDropdown/vendorIcons/VendorIcons';
import './IntegrationButtons.css';

interface GroupedReposType {
  [key: string]: GitAppUsageType[];
}

/**
 * React functional component to display an empty repositories message and handle app installations.
 *
 * This component manages the installation process for BitBucket, GitLab, and Azure DevOps apps. It includes state management for modal visibility,
 * terminal messages, installation status, and type. The component handles installation start by connecting to a streaming endpoint using EventSource,
 * displaying real-time messages, and managing errors. It also provides UI elements for selecting the integration platform and closing the installation modal.
 *
 * @returns A React functional component.
 */
const EmptyReposMessage: React.FC = () => {
  // BitBucket and GitLab App installation modal state
  const [isModalVisible, setIsModalVisible] = useState<boolean>(false);
  const [terminalMessages, setTerminalMessages] = useState<TerminalMessage[]>([]);
  const [isInstallationComplete, setIsInstallationComplete] = useState<boolean>(false);
  const [isInstalling, setIsInstalling] = useState<boolean>(false);
  const [installationType, setInstallationType] = useState<'bitbucket' | 'gitlab' | 'azure'>('bitbucket');
  let eventSourceWithAuth: EventSourceWithAuth | null = null;

  // Function to handle BitBucket App installation
  const handleBitbucketInstall = () => {
    if (isInstalling) return; // Prevent multiple calls
    setInstallationType('bitbucket');
    startInstallation('bitbucket');
  };

  // Function to handle GitLab App installation
  const handleGitlabInstall = () => {
    if (isInstalling) return; // Prevent multiple calls
    setInstallationType('gitlab');
    startInstallation('gitlab');
  };
  
  // Function to handle Azure DevOps App installation
  /**
   * Handles Azure DevOps installation by setting type and starting the process.
   */
  const handleAzureDevopsInstall = () => {
    if (isInstalling) return; // Prevent multiple calls
    setInstallationType('azure');
    startInstallation('azure');
  };

  // Common installation function
  /**
   * Initiates the installation process for a specified vendor application.
   *
   * This function handles the installation process by connecting to the server,
   * managing authentication, and listening for events to update the terminal messages.
   * It sets various state flags to indicate the progress and status of the installation.
   *
   * @param vendor - The vendor type for which the installation is being initiated ('bitbucket', 'gitlab', or 'azure').
   */
  const startInstallation = (vendor: 'bitbucket' | 'gitlab' | 'azure') => {
    setIsInstalling(true);
    setIsModalVisible(true);
    setTerminalMessages([]);
    setIsInstallationComplete(false);
    
    // Initial message
    let vendorName = 'BitBucket';
    if (vendor === 'gitlab') vendorName = 'GitLab';
    if (vendor === 'azure') vendorName = 'Azure DevOps';
    
    addMessage(`Starting ${vendorName} App installation...`, MessageType.SYSTEM);
    addMessage('Connecting to server...', MessageType.INFO);
    
    try {
      // Create EventSource to connect to streaming endpoint with auth headers
      const baseUrl = import.meta.env.VITE_BASE_URL || 'https://production-gateway.snorkell.ai/api';
      let url = `${baseUrl}/v2/${vendor}/install`;
      if (vendor === 'gitlab') {
        url = `${baseUrl}/v1/${vendor}/reinstall`;
      } else if (vendor === 'azure') {
        url = `${baseUrl}/v1/${vendor}/install`;
      }
      
      
      // Get authentication token
      const token = readToken();
      
      // Create a new EventSource with authorization header
      eventSourceWithAuth = new EventSourceWithAuth(url, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      eventSourceWithAuth.onopen = () => {
        addMessage('Connection established. Starting installation process.', MessageType.SUCCESS);
      };
      
      eventSourceWithAuth.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);          
          if (data.message) {
            addMessage(data.message, MessageType.INFO);
          }
          
          // Check if installation is complete
          if (data.message === 'COMPLETE') {
            addMessage('Installation complete!', MessageType.COMPLETE);
            window.location.reload();
          }
        } catch {
           if (event.data == 'COMPLETE') {
            setIsInstallationComplete(true);
            addMessage('Installation complete!', MessageType.COMPLETE);
            window.location.reload();
           } else {
            addMessage(event.data, MessageType.INFO);
          }
        }
      };
      
      eventSourceWithAuth.onerror = (error) => {
        addMessage(`Error: Connection to server failed or was interrupted. Please check your authentication.`, MessageType.ERROR);
        setIsInstalling(false);
        console.error('EventSource error:', error);
      };
    } catch (error) {
      console.error(`Failed to start ${vendor} installation:`, error);
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      addMessage(`Failed to start installation: ${errorMessage}`, MessageType.ERROR);
      setIsInstalling(false);
    }
  };
  
  // Helper function to add a message to the terminal
  const addMessage = (content: string, type: MessageType = MessageType.INFO) => {
    const newMessage: TerminalMessage = {
      content,
      type,
      timestamp: new Date(),
      id: uuidv4()
    };
    
    setTerminalMessages(prev => [...prev, newMessage]);
  };
  
  // Close the terminal modal
  const handleCloseModal = () => {
    setIsModalVisible(false);
    setIsInstalling(false);
    eventSourceWithAuth?.close(); // <-- Close the EventSource instance
  };
  
  // Function to handle termination (required by CustomTerminal, but not used)
  const handleTerminate = async () => {
    addMessage('Installation process terminated by user.', MessageType.TERMINATED);
    return { message: 'terminated' };
  };
  
  // Dummy function for status check (required by CustomTerminal)
  const dummyStatusCheck = async () => {
    return { percentage: 0, messages: [] };
  };

  useEffect(() => {
    return () => {
      eventSourceWithAuth?.close(); // <-- Cleanup on component unmount
    };
  }, [eventSourceWithAuth]);

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '70vh',
      textAlign: 'center',
      padding: '0 20px',
    }}>
      <div style={{ fontSize: '90px', marginBottom: '24px', opacity: 0.8 }}>
        🔍
      </div>
      
      <Typography.Title level={2} style={{ marginBottom: '16px', fontSize: '32px', fontWeight: 600 }}>
        Connect Your Repositories
      </Typography.Title>
      
      <div style={{ 
        fontSize: '17px', 
        color: 'rgba(0, 0, 0, 0.65)', 
        maxWidth: '600px', 
        marginBottom: '45px',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        lineHeight: '1.6'
      }}>
        <div>To get started with Penify, select a platform to connect your repositories.</div>
        <div style={{ fontWeight: 500 }}>Choose your preferred integration:</div>
      </div>
      
      <div className="integration-grid">
        <div className={`integration-container ${isInstalling ? 'disabled-integration' : ''}`}>
          <a 
            href="https://github.com/apps/penify-dev/installations/select_target"
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: 'none' }}
          >
            <div className="integration-icon-container github-bg">
              <GithubOutlined style={{ fontSize: '60px', color: 'white' }} />
            </div>
            <div className="integration-label github-color">
              GitHub
            </div>
          </a>
        </div>
        
        <div 
          className={`integration-container ${isInstalling ? 'disabled-integration' : ''}`}
          onClick={isInstalling ? undefined : handleBitbucketInstall}
        >
          <div className="integration-icon-container bitbucket-bg">
            <BitBucketOutlined style={{ fontSize: '60px', color: 'white' }} />
          </div>
          <div className="integration-label bitbucket-color">
            Bitbucket
          </div>
        </div>
        
        <div 
          className={`integration-container ${isInstalling ? 'disabled-integration' : ''}`}
          onClick={isInstalling ? undefined : handleGitlabInstall}
        >
          <div className="integration-icon-container gitlab-bg">
            <GitlabOutlined style={{ fontSize: '60px', color: 'white' }} />
          </div>
          <div className="integration-label gitlab-color">
            GitLab
          </div>
        </div>
        
        <div 
          className={`integration-container ${isInstalling ? 'disabled-integration' : ''}`}
          onClick={isInstalling ? undefined : handleAzureDevopsInstall}
        >
          <div className="integration-icon-container azure-bg">
            <CloudOutlined style={{ fontSize: '60px', color: 'white' }} />
          </div>
          <div className="integration-label azure-color">
            Azure DevOps
          </div>
        </div>
      </div>

      <Modal
        title={`${
          installationType === 'bitbucket' 
            ? 'BitBucket' 
            : installationType === 'gitlab' 
              ? 'GitLab' 
              : 'Azure DevOps'
        } App Installation`}
        visible={isModalVisible}
        onCancel={handleCloseModal}
        footer={[
          <Button key="close" onClick={handleCloseModal}>
            {isInstallationComplete ? 'Close' : 'Cancel'}
          </Button>
        ]}
        width={800}
        centered
        destroyOnClose
      >
        <CustomTerminal
          messages={terminalMessages}
          title={`${
            installationType === 'bitbucket' 
              ? 'BitBucket' 
              : installationType === 'gitlab' 
                ? 'GitLab' 
                : 'Azure DevOps'
          } App Installation`}
          height="400px"
          onClear={() => setTerminalMessages([])}
          isModal={false}
          visible={true}
          onClose={handleCloseModal}
          onTerminate={handleTerminate}
          terminalKey={`${installationType}-install`}
          jobId=""
          orgName=""
          repoName=""
          vendor=""
          statusCheckFn={dummyStatusCheck}
        />
      </Modal>
    </div>
  );
};

/**
 * A React component that lists all repositories fetched from the GitAppUsage API.
 *
 * This component handles fetching repository data, filtering it by vendor, and displaying it in an organized manner grouped by organization. It also provides functionality to view usage details of individual repositories and supports connecting more vendors.
 *
 * The main steps include:
 * 1. Fetching repository data using the `getGitAppUsage` function.
 * 2. Setting up state for repositories, loading status, selected vendor, and vendor options.
 * 3. Filtering and grouping the fetched repositories based on the selected vendor and organization name.
 * 4. Rendering a loading spinner while fetching data.
 * 5. Displaying an empty message if no repositories are found after filtering.
 * 6. Providing UI elements for searching, connecting more vendors, and selecting vendors.
 *
 * @returns A React component that renders a list of repositories with additional controls for interaction and organization.
 */
export const ListAllRepos: React.FC = () => {
  const navigate = useNavigate();

  const [repos, setRepos] = useState<GitAppUsageType[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const [selectedVendor, setSelectedVendor] = useState('all');
  const [vendorOptions, setVendorOptions] = useState<string[]>([]);

  const fetchRepos = useCallback(() => {
    getGitAppUsage()
      .then((resp) => {
        setRepos(resp);

        const uniqueVendors = Array.from(new Set(resp.map((item) => item.vendor)));
        setVendorOptions(['All', ...uniqueVendors]);
      })
      .catch((err) => {
        console.error(err);
      })
      .finally(() => setIsLoading(false));
  }, []);

  useEffect(() => {
    fetchRepos();
  }, [fetchRepos]);

  const filteredRepos = useMemo(() => {
    if (selectedVendor === 'all') {
      return repos;
    }

    return repos.filter((repo) => repo.vendor.toLowerCase().includes(selectedVendor));
  }, [repos, selectedVendor]);

  const groupedByOrg = useMemo(() => {
    const groupedRepos: GroupedReposType = {};

    filteredRepos.forEach((repo) => {
      const { organizationName: organization_name } = repo;

      if (!groupedRepos[organization_name]) {
        groupedRepos[organization_name] = [];
      }

      groupedRepos[organization_name].push(repo);
    });

    return groupedRepos;
  }, [filteredRepos]);

  const handleViewUsageDetails = useCallback(
    (repoDetails: GitAppUsageType) => {
      navigate(
        `/repositories/${repoDetails.vendor}/${repoDetails.organizationName}/${repoDetails.repoName}`,
      );
    },
    [navigate],
  );

  if (isLoading) {
    return (
      <Flex align="center" justify="center" style={{ margin: '28px 0' }}>
        <BaseSpin size="large" />
      </Flex>
    );
  }
  
  if (!isLoading && repos.length === 0) {
    return <EmptyReposMessage />;
  }

  return (
    <>
      <Flex align="center" justify="space-between" wrap="wrap" gap="14px">
        {repos.length > 0 && (
          <div style={{ flex: 'auto' }}>
            <SearchDropdown repos={repos} />
          </div>
        )}

        <Flex align="center" gap="small">
          <ConnectMoreVendors 
            existingVendors={vendorOptions.filter(v => v !== 'All')} 
            onVendorConnected={fetchRepos} 
          />
          <VendorDropdown
            setSelectedVendor={setSelectedVendor}
            selectedVendor={selectedVendor}
            vendorOptions={vendorOptions}
          />
        </Flex>
      </Flex>

      <BaseRow gutter={[10, 10]}>
        {Object.entries(groupedByOrg)
          .sort(([a], [b]) => a.localeCompare(b))
          .map(([organization, repos]) => (
            <BaseCol key={organization} span={24}>
              <OuterBaseCard title={organization} style={{ marginTop: '1rem', height: 'auto' }}>
                <BaseRow gutter={[16, 16]}>
                  {repos
                    .sort((a, b) => {
                      if (a.planType === 'PREMIUM' && b.planType !== 'PREMIUM') return -1;
                      else if (a.planType !== 'PREMIUM' && b.planType === 'PREMIUM') return 1;
                      else return a.repoName.localeCompare(b.repoName);
                    })
                    .map((repo) => (
                      <BaseCol span={24} sm={12} md={8} xl={6} xxl={4} key={repo.id}>
                        <InnerBaseCard
                          type="inner"
                          bordered
                          onClick={() => handleViewUsageDetails(repo)}
                          className={repo.planType === 'FREE' ? '' : 'premium-card'}
                        >
                          <Flex align="center" gap="8px">
                            {vendorIcon[repo.vendor.toLowerCase() as VendorIconKey]}
                            <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                              {repo.repoName}
                            </span>
                          </Flex>

                          <TransparentCard data-element="repo-card" className={repo.planType === 'FREE' ? '' : 'premium-card'}>
                            <EyeOutlined style={{ fontSize: '28px', color: '#fff' }} />
                          </TransparentCard>
                        </InnerBaseCard>
                      </BaseCol>
                    ))}
                </BaseRow>
              </OuterBaseCard>
            </BaseCol>
          ))}
      </BaseRow>

    </>
  );
};
