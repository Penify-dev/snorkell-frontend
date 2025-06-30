import { GitAppUsageType, getGitAppUsage, getInstallationStatus, InstallationStatus } from '@app/api/git.api';
import { BaseSpin } from '@app/components/common/BaseSpin/BaseSpin';
import { Flex } from 'antd';
import { useCallback, useEffect, useMemo, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { VendorDropdown, VendorIconKey, vendorIcon } from '../../common/VendorDropdown/VendorDropdown';
import { InnerBaseCard, OuterBaseCard, TransparentCard } from './ListAllRepos.Styles';
import { BaseRow } from '@app/components/common/BaseRow/BaseRow';
import { BaseCol } from '@app/components/common/BaseCol/BaseCol';
import { EyeOutlined, GithubOutlined, GitlabOutlined, SyncOutlined } from '@ant-design/icons';
import { SearchDropdown } from '../../common/SearchDropdown/SearchDropdown';
import { Button, Typography, Modal, Tooltip } from 'antd';
import ConnectMoreVendors from './ConnectMoreVendors';
import { v4 as uuidv4 } from 'uuid';
import CustomTerminal, { MessageType, TerminalMessage } from '../../DashboardTerminal/CustomTerminal';
import EventSourceWithAuth from '@app/utils/EventSourceWithAuth';
import { readToken } from '@app/services/localStorage.service';
import { BitBucketOutlined } from '../../common/VendorDropdown/vendorIcons/VendorIcons';
import './IntegrationButtons.css';
import { AzureOutlined } from '../../common/VendorDropdown/vendorIcons/VendorIcons';
import { useAppSelector } from '@app/hooks/reduxHooks';
import PropTypes from 'prop-types';

interface GroupedReposType {
  [key: string]: GitAppUsageType[];
}

interface EmptyReposMessageProps {
  connectedVendors: string[];
  handleSyncAllVendors: () => void;
  // Add sync modal props
  isSyncModalVisible: boolean;
  syncTerminalMessages: TerminalMessage[];
  isSyncing: boolean;
  isSyncComplete: boolean;
  handleCloseSyncModal: () => void;
  handleSyncTerminate: () => Promise<{ message: string }>;
  dummySyncStatusCheck: () => Promise<{ percentage: number; messages: string[] }>;
  setSyncTerminalMessages: (messages: TerminalMessage[]) => void;
}

/**
 * React component to display a message and handle installations for empty repositories.
 *
 * This component manages the installation process for BitBucket, GitLab, and Azure DevOps,
 * including handling state management, UI rendering, and interaction with server endpoints.
 * It also includes modals for displaying terminal messages and syncing vendors.
 *
 * @param connectedVendors - An array of connected vendor names.
 * @param handleSyncAllVendors - A function to sync all connected vendors.
 * @param isSyncModalVisible - A boolean indicating if the sync modal is visible.
 * @param syncTerminalMessages - Messages for the sync terminal.
 * @param isSyncComplete - A boolean indicating if the sync process is complete.
 * @param handleCloseSyncModal - A function to close the sync modal.
 * @param handleSyncTerminate - A function to terminate the sync process.
 * @param dummySyncStatusCheck - A dummy function for status check during sync.
 * @param setSyncTerminalMessages - A function to update sync terminal messages.
 */
const EmptyReposMessage: React.FC<EmptyReposMessageProps> = ({ 
  connectedVendors, 
  handleSyncAllVendors,
  isSyncModalVisible,
  syncTerminalMessages,
  isSyncComplete,
  handleCloseSyncModal,
  handleSyncTerminate,
  dummySyncStatusCheck,
  setSyncTerminalMessages
}) => {
  // BitBucket, GitLab and Azure DevOps installation modal state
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
  const handleAzureDevopsInstall = () => {
    if (isInstalling) return; // Prevent multiple calls
    setInstallationType('azure');
    // Directly start installation for Azure (no form)
    startInstallation('azure');
  };

  // Common installation function
  const startInstallation = (vendor: 'bitbucket' | 'gitlab' | 'azure', azureOrgName?: string, azurePAT?: string) => {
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
      let url = `${baseUrl}/v2/${vendor}/reinstall`;
      if (vendor === 'gitlab') {
        url = `${baseUrl}/v1/${vendor}/reinstall`;
      } else if (vendor === 'azure') {
        url = `${baseUrl}/v1/${vendor}/reinstall`;
        // If organization name is provided, add it as a query parameter
        if (azureOrgName) {
          url += `?organizations=${azureOrgName}`;
        }
      }
      
      
      // Get authentication token
      const token = readToken();
      
      // Create headers for EventSource
      const headers: Record<string, string> = {
        'Authorization': `Bearer ${token}`
      };
      
      // Add PAT to headers for Azure DevOps
      if (vendor === 'azure' && azurePAT) {
        headers['X-Azure-DevOps-PAT'] = azurePAT;
      }
      
      // Create a new EventSource with headers
      eventSourceWithAuth = new EventSourceWithAuth(url, {
        headers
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
  /**
   * Adds a message to the terminal messages with a given content and type.
   */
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
      <div style={{ fontSize: '90px', marginBottom: '24px', opacity: 0.8, height: '90px' }}>
        &nbsp;
      </div>
      
      <Typography.Title level={2} style={{ marginBottom: '16px', fontSize: '32px', fontWeight: 600 }}>
        Connect Vendors
      </Typography.Title>
      
      <div style={{ 
        fontSize: '17px', 
        color: 'rgba(0, 0, 0, 0.65)', 
        maxWidth: '700px', 
        marginBottom: '40px',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
        lineHeight: '1.6'
      }}>
        <div>Get started by connecting your Git repositories or syncing existing connections.</div>
        
        {/* Action Options */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '24px',
          marginTop: '16px',
          flexWrap: 'wrap'
        }}>
          <Button 
            type="primary" 
            size="large"
            icon={<SyncOutlined />}
            style={{ 
              height: '48px', 
              paddingLeft: '24px', 
              paddingRight: '24px',
              fontSize: '16px',
              fontWeight: 500
            }}
            onClick={() => {
              console.log('Sync button clicked in EmptyReposMessage');
              console.log('Connected vendors:', connectedVendors);
              handleSyncAllVendors();
            }}
          >
            Sync {connectedVendors.length > 0 ? connectedVendors[0].charAt(0).toUpperCase() + connectedVendors[0].slice(1) : ''} Repositories
          </Button>
          
        </div>
        
        <div style={{ 
          fontWeight: 500, 
          marginTop: '32px',
          fontSize: '18px',
          color: 'rgba(0, 0, 0, 0.85)',
          position: 'relative'
        }}>
          <div style={{
            height: '1px',
            backgroundColor: 'rgba(0, 0, 0, 0.1)',
            margin: '0 auto 16px',
            width: '60%'
          }}></div>
          Available Git Providers:
        </div>
      </div>
      
      <div className="integration-grid" style={{ 
        marginTop: '0',
        display: 'flex',
        justifyContent: 'center',
        gap: '20px',
        flexWrap: 'wrap',
        maxWidth: '800px',
        margin: '0 auto'
      }}>
        {/* Check if all vendors are already connected */}
        {connectedVendors.length >= 4 ? (
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '16px',
            padding: '40px 20px',
            backgroundColor: '#f8f9fa',
            borderRadius: '12px',
            border: '2px dashed #e9ecef',
            width: '100%',
            maxWidth: '500px',
            margin: '0 auto'
          }}>
            <div style={{ fontSize: '48px', opacity: 0.6 }}>✅</div>
            <div style={{ 
              fontSize: '18px', 
              fontWeight: 600, 
              color: '#28a745',
              marginBottom: '8px'
            }}>
              All Git Providers Connected!
            </div>
            <div style={{ 
              fontSize: '14px', 
              color: 'rgba(0, 0, 0, 0.65)',
              textAlign: 'center',
              lineHeight: '1.5'
            }}>
              You&apos;ve successfully connected all available Git providers. Use the &quot;Sync Repositories&quot; button above to refresh your repository list.
            </div>
          </div>
        ) : (
          <>
            {/* Only show GitHub if not connected */}
            {!connectedVendors.includes('github') && (
              <div className={`integration-container ${isInstalling ? 'disabled-integration' : ''}`} style={{ flex: 'none' }}>
                <a 
                  href="https://github.com/apps/penify-dev/installations/select_target"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ textDecoration: 'none' }}
                >
                  <div className="integration-icon-container github-bg">
                    <GithubOutlined style={{ fontSize: '48px', color: 'white' }} />
                  </div>
                  <div className="integration-label github-color">
                    GitHub
                  </div>
                </a>
              </div>
            )}
            
            {/* Only show Bitbucket if not connected */}
            {!connectedVendors.includes('bitbucket') && (
              <div 
                className={`integration-container ${isInstalling ? 'disabled-integration' : ''}`}
                style={{ flex: 'none' }}
                onClick={isInstalling ? undefined : handleBitbucketInstall}
              >
                <div className="integration-icon-container bitbucket-bg">
                  <BitBucketOutlined style={{ fontSize: '48px', color: 'white' }} />
                </div>
                <div className="integration-label bitbucket-color">
                  Bitbucket
                </div>
              </div>
            )}
            
            {/* Only show GitLab if not connected */}
            {!connectedVendors.includes('gitlab') && (
              <div 
                className={`integration-container ${isInstalling ? 'disabled-integration' : ''}`}
                style={{ flex: 'none' }}
                onClick={isInstalling ? undefined : handleGitlabInstall}
              >
                <div className="integration-icon-container gitlab-bg">
                  <GitlabOutlined style={{ fontSize: '48px', color: 'white' }} />
                </div>
                <div className="integration-label gitlab-color">
                  GitLab
                </div>
              </div>
            )}
            
            {/* Only show Azure DevOps if not connected */}
            {!connectedVendors.includes('azure') && (
              <div 
                className={`integration-container ${isInstalling ? 'disabled-integration' : ''}`}
                style={{ flex: 'none' }}
                onClick={isInstalling ? undefined : handleAzureDevopsInstall}
              >
                <div className="integration-icon-container azure-bg">
                  <AzureOutlined style={{ fontSize: '48px', color: 'white' }} />
                </div>
                <div className="integration-label azure-color">
                  Azure DevOps
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Show help text only if there are providers to connect */}
      {connectedVendors.length < 4 && (
        <div style={{
          marginTop: '32px',
          fontSize: '14px',
          color: 'rgba(0, 0, 0, 0.45)',
          fontStyle: 'italic'
        }}>
          Click on any provider above to connect your repositories
        </div>
      )}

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

      {/* Sync Modal */}
      <Modal
        title="Sync All Vendors"
        visible={isSyncModalVisible}
        onCancel={handleCloseSyncModal}
        footer={[
          <Button key="close" onClick={handleCloseSyncModal}>
            {isSyncComplete ? 'Close' : 'Cancel'}
          </Button>
        ]}
        width={800}
        centered
        destroyOnClose
      >
        <CustomTerminal
          messages={syncTerminalMessages}
          title="Vendor Sync Progress"
          height="400px"
          onClear={() => setSyncTerminalMessages([])}
          isModal={false}
          visible={true}
          onClose={handleCloseSyncModal}
          onTerminate={handleSyncTerminate}
          terminalKey="vendor-sync"
          jobId=""
          orgName=""
          repoName=""
          vendor=""
          statusCheckFn={dummySyncStatusCheck}
        />
      </Modal>
    </div>
  );
};

// PropTypes for EmptyReposMessage - disabled in favor of TypeScript interfaces
// eslint-disable-next-line react/no-unused-prop-types
EmptyReposMessage.propTypes = {
  connectedVendors: PropTypes.array.isRequired,
  handleSyncAllVendors: PropTypes.func.isRequired,
  isSyncModalVisible: PropTypes.bool.isRequired,
  syncTerminalMessages: PropTypes.array.isRequired,
  isSyncing: PropTypes.bool,
  isSyncComplete: PropTypes.bool.isRequired,
  handleCloseSyncModal: PropTypes.func.isRequired,
  handleSyncTerminate: PropTypes.func.isRequired,
  dummySyncStatusCheck: PropTypes.func.isRequired,
  setSyncTerminalMessages: PropTypes.func.isRequired,
};

/**
 * A React component that displays a list of Git repositories grouped by organization and provides functionalities to search, sync, and view usage details of each repository.
 *
 * @component
 * @name RepositoryList
 * @param {Object} props - Component properties.
 * @param {Function} fetchRepos - Function to fetch the list of repositories.
 * @param {Array} repos - Array of repository objects.
 * @param {boolean} isLoading - Boolean indicating whether data is being loaded.
 * @param {Array} connectedVendors - Array of vendors that are already connected.
 * @param {string} selectedVendor - Currently selected vendor for filtering repositories.
 * @param {Function} setSelectedVendor - Function to set the selected vendor.
 * @param {Object} navigate - Object used for navigation (likely from React Router).
 *
 * @returns {JSX.Element} The component's JSX structure.
 */
export const ListAllRepos: React.FC = () => {
  const navigate = useNavigate();
  const user = useAppSelector((state) => state.user.user);

  const [repos, setRepos] = useState<GitAppUsageType[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const [selectedVendor, setSelectedVendor] = useState('all');
  const [vendorOptions, setVendorOptions] = useState<string[]>([]);

  // Get connected vendors from user data and normalize them
  const connectedVendors = useMemo(() => {
    if (!user?.connectedVendors) return [];
    
    // Convert from user format (GITHUB, GITLAB, etc.) to lowercase format used by API
    return user.connectedVendors.map(vendor => {
      switch (vendor.toUpperCase()) {
        case 'GITHUB': return 'github';
        case 'GITLAB': return 'gitlab';
        case 'BITBUCKET': return 'bitbucket';
        case 'AZUREDEVOPS': return 'azure';
        default: return vendor.toLowerCase();
      }
    });
  }, [user?.connectedVendors]);

  // Sync functionality state
  const [isSyncModalVisible, setIsSyncModalVisible] = useState<boolean>(false);
  const [syncTerminalMessages, setSyncTerminalMessages] = useState<TerminalMessage[]>([]);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [isSyncComplete, setIsSyncComplete] = useState<boolean>(false);
  const syncEventSourcesRef = useRef<EventSourceWithAuth[]>([]);

  const fetchRepos = useCallback(() => {
    getGitAppUsage()
      .then((resp) => {
        setRepos(resp);

        const uniqueVendors = Array.from(new Set(resp.map((item) => item.vendor)));
        setVendorOptions(['All', ...uniqueVendors]);
        
        // If there's only one vendor, automatically select it
        if (uniqueVendors.length === 1) {
          setSelectedVendor(uniqueVendors[0].toLowerCase());
        }
      })
      .catch((err) => {
        console.error(err);
      })
      .finally(() => setIsLoading(false));
  }, []);

  // Helper function to add a message to the sync terminal
  const addSyncMessage = useCallback((content: string, type: MessageType = MessageType.INFO) => {
    const newMessage: TerminalMessage = {
      content,
      type,
      timestamp: new Date(),
      id: uuidv4()
    };
    
    setSyncTerminalMessages(prev => [...prev, newMessage]);
  }, []);

  // Function to sync all connected vendors (modified for empty state)
  const handleSyncAllVendorsEmptyState = useCallback(() => {
    console.log('handleSyncAllVendorsEmptyState called');
    console.log('isSyncing:', isSyncing);
    console.log('connectedVendors:', connectedVendors);
    
    if (isSyncing) {
      console.log('Already syncing, returning early');
      return; // Prevent multiple calls
    }
    
    // Use connectedVendors from user data instead of vendorOptions
    const vendorsToSync = connectedVendors.length > 0 ? connectedVendors : [];
    console.log('vendorsToSync:', vendorsToSync);
    
    if (vendorsToSync.length === 0) {
      console.log('No connected vendors to sync');
      return;
    }

    console.log('Starting sync process...');
    setIsSyncing(true);
    setIsSyncModalVisible(true);
    setSyncTerminalMessages([]);
    setIsSyncComplete(false);
    
    addSyncMessage('Starting sync for all connected vendors...', MessageType.SYSTEM);
    addSyncMessage(`Found ${vendorsToSync.length} connected vendor(s): ${vendorsToSync.join(', ')}`, MessageType.INFO);
    
    const baseUrl = import.meta.env.VITE_BASE_URL || 'https://production-gateway.snorkell.ai/api';
    const token = readToken();
    
    let completedSyncs = 0;
    const totalSyncs = vendorsToSync.length;

    // Clear existing event sources
    syncEventSourcesRef.current.forEach(source => source.close());
    syncEventSourcesRef.current = [];

    vendorsToSync.forEach((vendor) => {
      const vendorLower = vendor.toLowerCase();
      addSyncMessage(`Initiating sync for ${vendor}...`, MessageType.INFO);
      
      let url = `${baseUrl}/v2/${vendorLower}/reinstall`;
      if (vendorLower === 'gitlab') {
        url = `${baseUrl}/v1/${vendorLower}/reinstall`;
      } else if (vendorLower === 'azure') {
        url = `${baseUrl}/v1/${vendorLower}/reinstall`;
      }

      try {
        const eventSource = new EventSourceWithAuth(url, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        syncEventSourcesRef.current.push(eventSource);

        eventSource.onopen = () => {
          addSyncMessage(`✓ Connected to ${vendor} sync stream`, MessageType.SUCCESS);
        };

        eventSource.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data);
            if (data.message) {
              addSyncMessage(`[${vendor}] ${data.message}`, MessageType.INFO);
            }

            if (data.message === 'COMPLETE') {
              completedSyncs++;
              addSyncMessage(`✓ ${vendor} sync completed!`, MessageType.COMPLETE);
              eventSource.close();
              
              if (completedSyncs === totalSyncs) {
                addSyncMessage('🎉 All vendor syncs completed successfully!', MessageType.COMPLETE);
                setIsSyncComplete(true);
                // Refresh repos after successful sync
                fetchRepos();
              }
            }
          } catch {
            if (event.data === 'COMPLETE') {
              completedSyncs++;
              addSyncMessage(`✓ ${vendor} sync completed!`, MessageType.COMPLETE);
              eventSource.close();
              
              if (completedSyncs === totalSyncs) {
                addSyncMessage('🎉 All vendor syncs completed successfully!', MessageType.COMPLETE);
                setIsSyncComplete(true);
                // Refresh repos after successful sync
                fetchRepos();
              }
            } else {
              addSyncMessage(`[${vendor}] ${event.data}`, MessageType.INFO);
            }
          }
        };

        eventSource.onerror = (error) => {
          addSyncMessage(`❌ Error syncing ${vendor}: Connection failed or was interrupted`, MessageType.ERROR);
          console.error(`EventSource error for ${vendor}:`, error);
          completedSyncs++;
          
          if (completedSyncs === totalSyncs) {
            setIsSyncing(false);
          }
        };
      } catch (error) {
        console.error(`Failed to start sync for ${vendor}:`, error);
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        addSyncMessage(`❌ Failed to start ${vendor} sync: ${errorMessage}`, MessageType.ERROR);
        completedSyncs++;
        
        if (completedSyncs === totalSyncs) {
          setIsSyncing(false);
        }
      }
    });
  }, [connectedVendors, isSyncing, fetchRepos, addSyncMessage]);

  // Function to sync all connected vendors
  const handleSyncAllVendors = useCallback(() => {
    if (isSyncing) return; // Prevent multiple calls
    
    const connectedVendors = vendorOptions.filter(v => v !== 'All');
    if (connectedVendors.length === 0) {
      return;
    }

    setIsSyncing(true);
    setIsSyncModalVisible(true);
    setSyncTerminalMessages([]);
    setIsSyncComplete(false);
    
    addSyncMessage('Starting sync for all connected vendors...', MessageType.SYSTEM);
    addSyncMessage(`Found ${connectedVendors.length} connected vendor(s): ${connectedVendors.join(', ')}`, MessageType.INFO);
    
    const baseUrl = import.meta.env.VITE_BASE_URL || 'https://production-gateway.snorkell.ai/api';
    const token = readToken();
    
    let completedSyncs = 0;
    const totalSyncs = connectedVendors.length;

    // Clear existing event sources
    syncEventSourcesRef.current.forEach(source => source.close());
    syncEventSourcesRef.current = [];

    connectedVendors.forEach((vendor) => {
      const vendorLower = vendor.toLowerCase();
      addSyncMessage(`Initiating sync for ${vendor}...`, MessageType.INFO);
      
      let url = `${baseUrl}/v2/${vendorLower}/reinstall`;
      if (vendorLower === 'gitlab') {
        url = `${baseUrl}/v1/${vendorLower}/reinstall`;
      } else if (vendorLower === 'azure') {
        url = `${baseUrl}/v1/${vendorLower}/reinstall`;
      }

      try {
        const eventSource = new EventSourceWithAuth(url, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });

        syncEventSourcesRef.current.push(eventSource);

        eventSource.onopen = () => {
          addSyncMessage(`✓ Connected to ${vendor} sync stream`, MessageType.SUCCESS);
        };

        eventSource.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data);
            if (data.message) {
              addSyncMessage(`[${vendor}] ${data.message}`, MessageType.INFO);
            }

            if (data.message === 'COMPLETE') {
              completedSyncs++;
              addSyncMessage(`✓ ${vendor} sync completed!`, MessageType.COMPLETE);
              eventSource.close();
              
              if (completedSyncs === totalSyncs) {
                addSyncMessage('🎉 All vendor syncs completed successfully!', MessageType.COMPLETE);
                setIsSyncComplete(true);
                // Refresh repos after successful sync
                fetchRepos();
              }
            }
          } catch {
            if (event.data === 'COMPLETE') {
              completedSyncs++;
              addSyncMessage(`✓ ${vendor} sync completed!`, MessageType.COMPLETE);
              eventSource.close();
              
              if (completedSyncs === totalSyncs) {
                addSyncMessage('🎉 All vendor syncs completed successfully!', MessageType.COMPLETE);
                setIsSyncComplete(true);
                // Refresh repos after successful sync
                fetchRepos();
              }
            } else {
              addSyncMessage(`[${vendor}] ${event.data}`, MessageType.INFO);
            }
          }
        };

        eventSource.onerror = (error) => {
          addSyncMessage(`❌ Error syncing ${vendor}: Connection failed or was interrupted`, MessageType.ERROR);
          console.error(`EventSource error for ${vendor}:`, error);
          completedSyncs++;
          
          if (completedSyncs === totalSyncs) {
            setIsSyncing(false);
          }
        };
      } catch (error) {
        console.error(`Failed to start sync for ${vendor}:`, error);
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        addSyncMessage(`❌ Failed to start ${vendor} sync: ${errorMessage}`, MessageType.ERROR);
        completedSyncs++;
        
        if (completedSyncs === totalSyncs) {
          setIsSyncing(false);
        }
      }
    });
  }, [vendorOptions, isSyncing, fetchRepos, addSyncMessage]);

  // Close the sync modal
  const handleCloseSyncModal = () => {
    setIsSyncModalVisible(false);
    setIsSyncing(false);
    syncEventSourcesRef.current.forEach(source => source.close());
    syncEventSourcesRef.current = [];
  };

  // Function to handle termination (required by CustomTerminal)
  const handleSyncTerminate = async () => {
    addSyncMessage('Sync process terminated by user.', MessageType.TERMINATED);
    syncEventSourcesRef.current.forEach(source => source.close());
    return { message: 'terminated' };
  };

  // Dummy function for status check (required by CustomTerminal)
  const dummySyncStatusCheck = async () => {
    return { percentage: 0, messages: [] };
  };

  // Component to handle installation status checking when repos are empty
  interface EmptyReposHandlerProps {
    connectedVendors: string[];
    handleSyncAllVendors: () => void;
    // Add sync modal props
    isSyncModalVisible: boolean;
    syncTerminalMessages: TerminalMessage[];
    isSyncing: boolean;
    isSyncComplete: boolean;
    handleCloseSyncModal: () => void;
    handleSyncTerminate: () => Promise<{ message: string }>;
    dummySyncStatusCheck: () => Promise<{ percentage: number; messages: string[] }>;
    setSyncTerminalMessages: (messages: TerminalMessage[]) => void;
  }

  /**
   * Handles the display and management of empty repositories by checking installation statuses for connected vendors.
   *
   * This component manages the state of installation statuses for connected vendors, polls these statuses every 5 seconds,
   * and displays an in-progress message if any installations are ongoing. If no active installations are detected or polling
   * is stopped due to specific conditions, it renders a regular "Connect Your Repositories" screen.
   *
   * @param props - An object containing various properties such as connected vendors, sync handlers, modal visibility status,
   *                terminal messages, and more.
   * @returns A React component that either displays an in-progress message or the regular empty repositories screen based
   *          on the current installation statuses and polling state.
   */
  const EmptyReposHandler: React.FC<EmptyReposHandlerProps> = ({ 
    connectedVendors, 
    handleSyncAllVendors,
    isSyncModalVisible,
    syncTerminalMessages,
    isSyncing,
    isSyncComplete,
    handleCloseSyncModal,
    handleSyncTerminate,
    dummySyncStatusCheck,
    setSyncTerminalMessages
  }) => {
    const [installationStatuses, setInstallationStatuses] = useState<Record<string, InstallationStatus>>({});
    const [hasActiveInstallation, setHasActiveInstallation] = useState<boolean>(false);
    const [shouldStopPolling, setShouldStopPolling] = useState<boolean>(false);

    // Function to check installation status for connected vendors only
    const checkInstallationStatuses = useCallback(async () => {
      // If polling should be stopped, don't make any API calls
      if (shouldStopPolling) {
        return;
      }

      // If no connected vendors specified, check all possible vendors to detect ongoing installations
      const vendorsToCheck = connectedVendors.length > 0 ? connectedVendors : ['gitlab', 'bitbucket', 'azure'];

      try {
        const statusPromises = vendorsToCheck.map(async (vendor) => {
          const vendorKey = vendor.toLowerCase();
          // Map vendor names to API endpoint names
          let apiVendor: 'gitlab' | 'bitbucket' | 'azuredevops';
          
          if (vendorKey === 'gitlab') {
            apiVendor = 'gitlab';
          } else if (vendorKey === 'bitbucket') {
            apiVendor = 'bitbucket';
          } else if (vendorKey === 'azure' || vendorKey === 'azuredevops') {
            apiVendor = 'azuredevops';
          } else {
            return { vendor: vendorKey, status: null };
          }
          
          try {
            const status = await getInstallationStatus(apiVendor);
            return { vendor: vendorKey, status };
          } catch {
            return { vendor: vendorKey, status: null };
          }
        });

        const results = await Promise.all(statusPromises);
        const statusMap: Record<string, InstallationStatus> = {};
        
        results.forEach(({ vendor, status }) => {
          statusMap[vendor] = status;
        });

        setInstallationStatuses(statusMap);

        // Check if any status returned "no_status" - if so, stop polling immediately
        const hasNoStatus = results.some(({ status }) => status && status.status === 'no_status');
        if (hasNoStatus) {
          setShouldStopPolling(true);
          setHasActiveInstallation(false);
          return;
        }

        // Check if any installation is in progress (status is not null and not "no_status")
        const hasActive = results.some(({ status }) => status !== null && status.status !== 'no_status');
        setHasActiveInstallation(hasActive);
      } catch (error) {
        console.error('Error checking installation statuses:', error);
      }
    }, [connectedVendors, shouldStopPolling]);

    // Effect to check installation status on mount and every 5 seconds
    useEffect(() => {
      checkInstallationStatuses();
      
      const interval = setInterval(() => {
        checkInstallationStatuses();
      }, 5000);

      return () => clearInterval(interval);
    }, [checkInstallationStatuses]);

    // Show installation status if any installation is in progress and polling hasn't been stopped
    if (hasActiveInstallation && !shouldStopPolling) {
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
            ⚙️
          </div>
          
          <Typography.Title level={2} style={{ marginBottom: '16px', fontSize: '32px', fontWeight: 600 }}>
            Installation in Progress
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
            <div>We&apos;re setting up your repository connections. This may take a few moments.</div>
            
            {/* Show active installation messages for connected vendors (excluding no_status) */}
            {Object.entries(installationStatuses).map(([vendor, status]) => {
              if (!status || status.status === 'no_status') return null;
              
              const getVendorDisplayName = (vendorKey: string) => {
                switch (vendorKey.toLowerCase()) {
                  case 'gitlab': return 'GitLab';
                  case 'bitbucket': return 'Bitbucket';
                  case 'azure':
                  case 'azuredevops': return 'Azure DevOps';
                  default: return vendorKey;
                }
              };
              
              return (
                <div key={vendor} style={{ 
                  padding: '12px 16px', 
                  backgroundColor: '#f0f9ff', 
                  border: '1px solid #0ea5e9', 
                  borderRadius: '8px',
                  color: '#0c4a6e'
                }}>
                  <strong>{getVendorDisplayName(vendor)}:</strong> {status.message}
                </div>
              );
            })}
            
            <div style={{ 
              fontSize: '14px', 
              color: 'rgba(0, 0, 0, 0.45)',
              fontStyle: 'italic'
            }}>
              Status updates every 5 seconds automatically...
            </div>
          </div>
        </div>
      );
    }

    // If polling was stopped due to "no_status" or no active installation, show the regular "Connect Your Repositories" screen
    return (
      <EmptyReposMessage 
        connectedVendors={connectedVendors} 
        handleSyncAllVendors={handleSyncAllVendorsEmptyState}
        isSyncModalVisible={isSyncModalVisible}
        syncTerminalMessages={syncTerminalMessages}
        isSyncing={isSyncing}
        isSyncComplete={isSyncComplete}
        handleCloseSyncModal={handleCloseSyncModal}
        handleSyncTerminate={handleSyncTerminate}
        dummySyncStatusCheck={dummySyncStatusCheck}
        setSyncTerminalMessages={setSyncTerminalMessages}
      />
    );
  };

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
    return (
      <EmptyReposHandler 
        connectedVendors={connectedVendors} 
        handleSyncAllVendors={handleSyncAllVendorsEmptyState}
        isSyncModalVisible={isSyncModalVisible}
        syncTerminalMessages={syncTerminalMessages}
        isSyncing={isSyncing}
        isSyncComplete={isSyncComplete}
        handleCloseSyncModal={handleCloseSyncModal}
        handleSyncTerminate={handleSyncTerminate}
        dummySyncStatusCheck={dummySyncStatusCheck}
        setSyncTerminalMessages={setSyncTerminalMessages}
      />
    );
  }

  return (
    <>
      <Flex align="center" justify="space-between" wrap="wrap" gap="14px">
        {repos.length > 0 && (
          <Flex align="center" gap="small" style={{ flex: 'auto' }}>
            <div style={{ flex: 'auto' }}>
              <SearchDropdown repos={repos} />
            </div>
            {vendorOptions.filter(v => v !== 'All').length > 0 && (
              <Tooltip title="Sync all Git Repositories">
                <Button 
                  type="default"
                  icon={<SyncOutlined />}
                  onClick={handleSyncAllVendors}
                  loading={isSyncing}
                  disabled={isSyncing}
                >
                  Sync All
                </Button>
              </Tooltip>
            )}
          </Flex>
        )}

        <Flex align="center" gap="small">
          <ConnectMoreVendors 
            existingVendors={vendorOptions.filter(v => v !== 'All')} 
            onVendorConnected={fetchRepos} 
          />
          {vendorOptions.filter(v => v !== 'All').length > 1 && (
            <VendorDropdown
              setSelectedVendor={setSelectedVendor}
              selectedVendor={selectedVendor}
              vendorOptions={vendorOptions}
            />
          )}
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

      {/* Sync Modal */}
      <Modal
        title="Sync All Vendors"
        visible={isSyncModalVisible}
        onCancel={handleCloseSyncModal}
        footer={[
          <Button key="close" onClick={handleCloseSyncModal}>
            {isSyncComplete ? 'Close' : 'Cancel'}
          </Button>
        ]}
        width={800}
        centered
        destroyOnClose
      >
        <CustomTerminal
          messages={syncTerminalMessages}
          title="Vendor Sync Progress"
          height="400px"
          onClear={() => setSyncTerminalMessages([])}
          isModal={false}
          visible={true}
          onClose={handleCloseSyncModal}
          onTerminate={handleSyncTerminate}
          terminalKey="vendor-sync"
          jobId=""
          orgName=""
          repoName=""
          vendor=""
          statusCheckFn={dummySyncStatusCheck}
        />
      </Modal>

    </>
  );
};
