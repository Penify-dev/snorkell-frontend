import { GitAppUsageType, getGitAppUsage } from '@app/api/git.api';
import { BaseSpin } from '@app/components/common/BaseSpin/BaseSpin';
import { Flex } from 'antd';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { VendorDropdown, VendorIconKey, vendorIcon } from '../../common/VendorDropdown/VendorDropdown';
import { InnerBaseCard, OuterBaseCard, TransparentCard } from './ListAllRepos.Styles';
import { BaseRow } from '@app/components/common/BaseRow/BaseRow';
import { BaseCol } from '@app/components/common/BaseCol/BaseCol';
import { EyeOutlined, GithubOutlined, GitlabOutlined } from '@ant-design/icons';
import { SearchDropdown } from '../../common/SearchDropdown/SearchDropdown';
import { Button, Typography, Modal } from 'antd';
import { v4 as uuidv4 } from 'uuid';
import CustomTerminal, { MessageType, TerminalMessage } from '../../DashboardTerminal/CustomTerminal';
import EventSourceWithAuth from '@app/utils/EventSourceWithAuth';
import { readToken } from '@app/services/localStorage.service';
import { BitBucketOutlined } from '../../common/VendorDropdown/vendorIcons/VendorIcons';

interface GroupedReposType {
  [key: string]: GitAppUsageType[];
}

const EmptyReposMessage: React.FC = () => {
  // BitBucket and GitLab App installation modal state
  const [isModalVisible, setIsModalVisible] = useState<boolean>(false);
  const [terminalMessages, setTerminalMessages] = useState<TerminalMessage[]>([]);
  const [isInstallationComplete, setIsInstallationComplete] = useState<boolean>(false);
  const [isInstalling, setIsInstalling] = useState<boolean>(false);
  const [installationType, setInstallationType] = useState<'bitbucket' | 'gitlab'>('bitbucket');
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

  // Common installation function
  const startInstallation = (vendor: 'bitbucket' | 'gitlab') => {
    setIsInstalling(true);
    setIsModalVisible(true);
    setTerminalMessages([]);
    setIsInstallationComplete(false);
    
    // Initial message
    addMessage(`Starting ${vendor === 'bitbucket' ? 'BitBucket' : 'GitLab'} App installation...`, MessageType.SYSTEM);
    addMessage('Connecting to server...', MessageType.INFO);
    
    try {
      // Create EventSource to connect to streaming endpoint with auth headers
      const baseUrl = import.meta.env.VITE_BASE_URL || 'https://production-gateway.snorkell.ai/api';
      let url = `${baseUrl}/v2/${vendor}/install`;
      if (vendor === 'gitlab') {
        url = `${baseUrl}/v1/${vendor}/reinstall`;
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
  }, []);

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
      
      <Typography.Title level={2} style={{ marginBottom: '16px' }}>
        No Repositories Found
      </Typography.Title>
      
      <div style={{ 
        fontSize: '16px', 
        color: 'rgba(0, 0, 0, 0.45)', 
        maxWidth: '600px', 
        marginBottom: '40px',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px'
      }}>
        <div>To use this feature, you need to install Penify App for your repositories.</div>
        <div>Connect your GitHub or Bitbucket or GitLab account to get started.</div>
      </div>
      
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center' }}>
        <Button
          type="primary"
          size="large"
          icon={<GithubOutlined />}
          href="https://github.com/apps/penify-dev/installations/select_target"
          target="_blank"
          rel="noopener noreferrer"
          style={{ height: '48px', padding: '0 24px', fontSize: '16px' }}
        >
          Install GitHub App
        </Button>
        <Button
          size="large"
          onClick={handleBitbucketInstall}
          style={{ height: '48px', padding: '0 24px', fontSize: '16px' }}
          disabled={isInstalling} // <-- Disable while installing
        >
          <BitBucketOutlined></BitBucketOutlined> Install Bitbucket App
        </Button>
        <Button
          size="large"
          onClick={handleGitlabInstall}
          style={{ height: '48px', padding: '0 24px', fontSize: '16px' }}
          disabled={isInstalling} // <-- Disable while installing
        >
          <GitlabOutlined></GitlabOutlined> Install GitLab App
        </Button>
      </div>

      <Modal
        title={`${installationType === 'bitbucket' ? 'BitBucket' : 'GitLab'} App Installation`}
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
          title={`${installationType === 'bitbucket' ? 'BitBucket' : 'GitLab'} App Installation`}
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

        <VendorDropdown
          setSelectedVendor={setSelectedVendor}
          selectedVendor={selectedVendor}
          vendorOptions={vendorOptions}
        />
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
