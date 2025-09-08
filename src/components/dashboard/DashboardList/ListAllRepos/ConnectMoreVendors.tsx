import React, { useState } from 'react';
import { Typography, Popover, Button, Flex } from 'antd';
import { SyncOutlined, GithubOutlined, GitlabOutlined } from '@ant-design/icons';
import { BitBucketOutlined } from '../../common/VendorDropdown/vendorIcons/VendorIcons';
import EventSourceWithAuth from '@app/utils/EventSourceWithAuth';
import { readToken } from '@app/services/localStorage.service';
import { v4 as uuidv4 } from 'uuid';
import CustomTerminal, { MessageType, TerminalMessage } from '../../DashboardTerminal/CustomTerminal';
import './IntegrationButtons.css';
import { AzureOutlined } from '../../common/VendorDropdown/vendorIcons/VendorIcons';

interface ConnectMoreVendorsProps {
  existingVendors: string[];
  onVendorConnected: () => void;
}

/**
 * Connects to various vendor services and manages the synchronization process.
 *
 * This component handles the installation and synchronization of vendors such as BitBucket, GitLab, and Azure DevOps. It manages the state of the synchronization process, including modal visibility, terminal messages, and connection status. The component utilizes an EventSource to handle real-time updates during the sync process and provides user feedback through terminal messages. It also checks for existing vendor connections and renders appropriate UI elements based on the connected vendors.
 *
 * @param existingVendors - An array of currently connected vendor names.
 * @param onVendorConnected - A callback function to be called when a vendor is successfully connected.
 * @returns JSX.Element representing the component.
 */
const ConnectMoreVendors: React.FC<ConnectMoreVendorsProps> = ({ existingVendors, onVendorConnected }) => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [terminalMessages, setTerminalMessages] = useState<TerminalMessage[]>([]);
  const [isSyncComplete, setIsSyncComplete] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [vendorType, setVendorType] = useState<'bitbucket' | 'gitlab' | 'azure'>('bitbucket');
  const [isTerminalFullscreen, setIsTerminalFullscreen] = useState(false);
  let eventSourceWithAuth: EventSourceWithAuth | null = null;

  // Common sync function
  /**
   * Initiates the installation process for a specified vendor.
   *
   * This function sets up the synchronization process by displaying relevant messages,
   * establishing a connection to the server using EventSource, and handling messages
   * received from the server. It also manages authentication tokens and error handling
   * during the connection process. The function adapts the URL and headers based on the
   * vendor type and optional parameters provided.
   *
   * @param vendor - The vendor for which to start the installation ('bitbucket', 'gitlab', or 'azure').
   * @param azureOrgName - Optional organization name for Azure DevOps.
   * @param azurePAT - Optional personal access token for Azure DevOps.
   */
  const startInstallation = (vendor: 'bitbucket' | 'gitlab' | 'azure', azureOrgName?: string, azurePAT?: string) => {
    setIsSyncing(true);
    setIsModalVisible(true);
    setTerminalMessages([]);
    setIsSyncComplete(false);
    
    let vendorName = 'BitBucket';
    if (vendor === 'gitlab') vendorName = 'GitLab';
    if (vendor === 'azure') vendorName = 'Azure DevOps';
    
    addMessage(`Starting ${vendorName} sync process...`, MessageType.SYSTEM);
    addMessage('Connecting to server...', MessageType.INFO);
    
    try {
      // Create EventSource to connect to streaming endpoint with auth headers
      const baseUrl = import.meta.env.VITE_BASE_URL || 'https://production-gateway.penify.dev/api';
      let url = `${baseUrl}/v2/${vendor}/install`;
      if (vendor === 'gitlab') {
        url = `${baseUrl}/v1/${vendor}/reinstall`;
      } else if (vendor === 'azure') {
        url = `${baseUrl}/v1/${vendor}/reinstall`;
        // If organization name is provided, add it as a query parameter
        if (azureOrgName) {
          url += `?organizations=${encodeURIComponent(azureOrgName)}`;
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
        addMessage('Connection established. Starting sync process.', MessageType.SUCCESS);
      };
      
      eventSourceWithAuth.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);          
          if (data.message) {
            addMessage(data.message, MessageType.INFO);
          }
          
          // Check if sync is complete
          if (data.message === 'COMPLETE') {
            addMessage('Sync complete!', MessageType.COMPLETE);
            setIsSyncComplete(true);
            onVendorConnected();
          }
        } catch {
           if (event.data == 'COMPLETE') {
            setIsSyncComplete(true);
            addMessage('Sync complete!', MessageType.COMPLETE);
            onVendorConnected();
           } else {
            addMessage(event.data, MessageType.INFO);
          }
        }
      };
      
      eventSourceWithAuth.onerror = (error) => {
        addMessage(`Error: Connection to server failed or was interrupted. Please check your authentication.`, MessageType.ERROR);
        setIsSyncing(false);
        console.error('EventSource error:', error);
      };
    } catch (error) {
      console.error(`Failed to start ${vendor} sync:`, error);
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      addMessage(`Failed to start sync: ${errorMessage}`, MessageType.ERROR);
      setIsSyncing(false);
    }
  };

  // Function to handle BitBucket sync
  const handleBitbucketInstall = () => {
    if (isSyncing) return;
    setVendorType('bitbucket');
    startInstallation('bitbucket');
  };

  // Function to handle GitLab sync
  const handleGitlabInstall = () => {
    if (isSyncing) return;
    setVendorType('gitlab');
    startInstallation('gitlab');
  };
  
  // Function to handle Azure DevOps sync
  const handleAzureDevopsInstall = () => {
    if (isSyncing) return;
    setVendorType('azure');
    // Directly start sync for Azure (no form)
    startInstallation('azure');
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
    setIsSyncing(false);
    eventSourceWithAuth?.close();
  };
  
  // Function to handle termination
  const handleTerminate = async () => {
    addMessage('Sync process terminated by user.', MessageType.TERMINATED);
    return { message: 'terminated' };
  };
  
  // Dummy function for status check
  const dummyStatusCheck = async () => {
    return { percentage: 0, messages: [] };
  };

  // Determine which vendors are connected
  const hasGithub = existingVendors.some(v => v.toLowerCase() === 'github');
  const hasBitbucket = existingVendors.some(v => v.toLowerCase() === 'bitbucket');
  const hasGitlab = existingVendors.some(v => v.toLowerCase() === 'gitlab');  
  const hasAzure = existingVendors.some(v => v.toLowerCase() === 'azuredevops');

  const anyVendorsConnected = hasGithub || hasBitbucket || hasGitlab || hasAzure;
  
  const content = (
    <Flex vertical gap="md" style={{ padding: '16px 12px' }}>
      <div className="popover-integration-grid">
        {hasGithub && (
          <div className={`popover-integration-container ${isSyncing ? 'disabled-integration' : ''}`}>
            <a 
              href="https://github.com/apps/penify-dev/installations/select_target"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: 'none' }}
            >
              <div className="popover-integration-icon-container github-bg">
                <GithubOutlined style={{ fontSize: '24px', color: 'white' }} />
              </div>
              <div className="popover-integration-label github-color">
                Sync GitHub
              </div>
            </a>
          </div>
        )}
        
        {hasBitbucket && (
          <div className={`popover-integration-container ${isSyncing ? 'disabled-integration' : ''}`}
            onClick={isSyncing ? undefined : handleBitbucketInstall}
          >
            <div className="popover-integration-icon-container bitbucket-bg">
              <BitBucketOutlined style={{ fontSize: '24px', color: 'white' }} />
            </div>
            <div className="popover-integration-label bitbucket-color">
              Sync Bitbucket
            </div>
          </div>
        )}
        
        {hasGitlab && (
          <div className={`popover-integration-container ${isSyncing ? 'disabled-integration' : ''}`}
            onClick={isSyncing ? undefined : handleGitlabInstall}
          >
            <div className="popover-integration-icon-container gitlab-bg">
              <GitlabOutlined style={{ fontSize: '24px', color: 'white' }} />
            </div>
            <div className="popover-integration-label gitlab-color">
              Sync GitLab
            </div>
          </div>
        )}
        
        {hasAzure && (
          <div className={`popover-integration-container ${isSyncing ? 'disabled-integration' : ''}`}
            onClick={isSyncing ? undefined : handleAzureDevopsInstall}
          >
            <div className="popover-integration-icon-container azure-bg">
              <AzureOutlined style={{ fontSize: '24px', color: 'white' }} />
            </div>
            <div className="popover-integration-label azure-color">
              Sync Azure DevOps
            </div>
          </div>
        )}
      </div>
      
      {/* Show when no vendors are connected */}
      {!anyVendorsConnected && (
        <Typography.Text style={{ 
          textAlign: 'center', 
          marginTop: '16px',
          fontSize: '14px',
          color: '#ff4d4f',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <span style={{ marginRight: '5px' }}>⚠️</span> No vendor integrations are connected yet!
        </Typography.Text>
      )}
    </Flex>
  );

  return (
    <>
      {/* <Popover 
        content={content} 
        title="Sync Git Vendors" 
        trigger="click"
        placement="bottomRight"
        overlayStyle={{ width: '400px', textAlign: 'center' }}
      >
        <Button 
          type="dashed" 
          icon={<SyncOutlined />} 
          style={{ 
            borderColor: '#1677ff', 
            color: '#1677ff',
            marginLeft: '16px'
          }}
        >
          Refresh Vendors
        </Button>
      </Popover> */}

      {/* Terminal Modal - moved outside popover with proper modal styling */}
      {isModalVisible && (
        <div 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.45)',
            zIndex: isTerminalFullscreen ? 10000 : 999,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            padding: isTerminalFullscreen ? 0 : undefined
          }}
          onClick={handleCloseModal}
        >
          <div 
            onClick={(e) => e.stopPropagation()} 
            style={{ 
              width: isTerminalFullscreen ? '100%' : '80%', 
              maxWidth: isTerminalFullscreen ? '100%' : '800px',
              height: isTerminalFullscreen ? '100vh' : 'auto'
            }}
          >
            <CustomTerminal
              messages={terminalMessages}
              title={`${
                vendorType === 'bitbucket' 
                  ? 'BitBucket' 
                  : vendorType === 'gitlab' 
                    ? 'GitLab' 
                    : 'Azure DevOps'
              } Sync Process`}
              height={isTerminalFullscreen ? "100vh" : "400px"}
              onClear={() => setTerminalMessages([])}
              isModal={true}
              visible={isModalVisible}
              onClose={handleCloseModal}
              onTerminate={handleTerminate}
              terminalKey={`${vendorType}-connect-more`}
              jobId=""
              orgName=""
              repoName=""
              vendor=""
              statusCheckFn={dummyStatusCheck}
              onFullscreenChange={setIsTerminalFullscreen}
            />
          </div>
        </div>
      )}

      {/* Removed Azure DevOps connection modal and form */}
    </>
  );
};

export default ConnectMoreVendors;
