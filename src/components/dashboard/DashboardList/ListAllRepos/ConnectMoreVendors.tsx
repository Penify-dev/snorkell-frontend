import React, { useState } from 'react';
import { Typography, Drawer, Popover, Button, Flex } from 'antd';
import { PlusOutlined, GithubOutlined, GitlabOutlined, CloudOutlined } from '@ant-design/icons';
import { BitBucketOutlined } from '../../common/VendorDropdown/vendorIcons/VendorIcons';
import EventSourceWithAuth from '@app/utils/EventSourceWithAuth';
import { readToken } from '@app/services/localStorage.service';
import { v4 as uuidv4 } from 'uuid';
import CustomTerminal, { MessageType, TerminalMessage } from '../../DashboardTerminal/CustomTerminal';
import './IntegrationButtons.css';
import { text } from 'stream/consumers';

interface ConnectMoreVendorsProps {
  existingVendors: string[];
  onVendorConnected: () => void;
}

/**
 * Connects more vendors by providing a UI to start installations and monitoring their progress.
 *
 * This component manages the state of vendor connections, including installation types,
 * message logging, and event handling for successful, failed, or terminated installations.
 * It uses EventSource with authentication headers to connect to streaming endpoints for real-time updates.
 *
 * @param existingVendors - An array of strings representing vendors already connected.
 * @param onVendorConnected - A callback function invoked when a vendor installation is complete.
 */
const ConnectMoreVendors: React.FC<ConnectMoreVendorsProps> = ({ existingVendors, onVendorConnected }) => {
  const [isDrawerVisible, setIsDrawerVisible] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [terminalMessages, setTerminalMessages] = useState<TerminalMessage[]>([]);
  const [isInstallationComplete, setIsInstallationComplete] = useState(false);
  const [isInstalling, setIsInstalling] = useState(false);
  const [installationType, setInstallationType] = useState<'bitbucket' | 'gitlab' | 'azure'>('bitbucket');
  let eventSourceWithAuth: EventSourceWithAuth | null = null;

  // Common installation function
  /**
   * Initiates the installation process for a specified vendor application.
   *
   * This function sets up the necessary state variables, determines the correct API endpoint based on the vendor,
   * and establishes a connection to the server using EventSource with authentication headers. It handles messages
   * received during the installation process, updates the terminal messages accordingly, and manages the completion
   * of the installation. If any errors occur, it logs them and updates the state to reflect the failure.
   *
   * @param vendor - The vendor for which the installation is being initiated. Can be 'bitbucket', 'gitlab', or 'azure'.
   */
  const startInstallation = (vendor: 'bitbucket' | 'gitlab' | 'azure') => {
    setIsInstalling(true);
    setIsModalVisible(true);
    setTerminalMessages([]);
    setIsInstallationComplete(false);
    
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
            setIsInstallationComplete(true);
            onVendorConnected();
          }
        } catch {
           if (event.data == 'COMPLETE') {
            setIsInstallationComplete(true);
            addMessage('Installation complete!', MessageType.COMPLETE);
            onVendorConnected();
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

  // Function to handle BitBucket App installation
  /**
   * Handles Bitbucket installation process.
   */
  const handleBitbucketInstall = () => {
    if (isInstalling) return;
    setInstallationType('bitbucket');
    startInstallation('bitbucket');
  };

  // Function to handle GitLab App installation
  /**
   * Handles the GitLab installation process.
   */
  const handleGitlabInstall = () => {
    if (isInstalling) return;
    setInstallationType('gitlab');
    startInstallation('gitlab');
  };
  
  // Function to handle Azure DevOps App installation
  /**
   * Handles Azure DevOps installation by setting type and starting the process.
   */
  const handleAzureDevopsInstall = () => {
    if (isInstalling) return;
    setInstallationType('azure');
    startInstallation('azure');
  };
  
  // Helper function to add a message to the terminal
  /**
   * Adds a message to the terminal with a specified content and type.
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
  /**
   * Closes the modal and stops installation.
   */
  const handleCloseModal = () => {
    setIsModalVisible(false);
    setIsInstalling(false);
    eventSourceWithAuth?.close();
  };
  
  // Function to handle termination
  /**
   * Handles the termination of the installation process.
   */
  const handleTerminate = async () => {
    addMessage('Installation process terminated by user.', MessageType.TERMINATED);
    return { message: 'terminated' };
  };
  
  // Dummy function for status check
  /**
   * Returns an object with a status percentage of 0 and an empty messages array.
   */
  const dummyStatusCheck = async () => {
    return { percentage: 0, messages: [] };
  };

  // Determine which vendors are not yet connected
  const hasGithub = existingVendors.some(v => v.toLowerCase() === 'github');
  const hasBitbucket = existingVendors.some(v => v.toLowerCase() === 'bitbucket');
  const hasGitlab = existingVendors.some(v => v.toLowerCase() === 'gitlab');  
  const hasAzure = existingVendors.some(v => v.toLowerCase() === 'azure');

  const anyVendorsAvailable = !hasGithub || !hasBitbucket || !hasGitlab || !hasAzure;
  
  const content = (
    <Flex vertical gap="md" style={{ padding: '16px 12px' }}>
      <div className="popover-integration-grid">
        {!hasGithub && (
          <div className={`popover-integration-container ${isInstalling ? 'disabled-integration' : ''}`}>
            <a 
              href="https://github.com/apps/penify-dev/installations/select_target"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: 'none' }}
            >
              <div className="popover-integration-icon-container github-bg">
                <GithubOutlined style={{ fontSize: '32px', color: 'white' }} />
              </div>
              <div className="popover-integration-label github-color">
                GitHub
              </div>
            </a>
          </div>
        )}
        
        {!hasBitbucket && (
          <div className={`popover-integration-container ${isInstalling ? 'disabled-integration' : ''}`}
            onClick={isInstalling ? undefined : handleBitbucketInstall}
          >
            <div className="popover-integration-icon-container bitbucket-bg">
              <BitBucketOutlined style={{ fontSize: '32px', color: 'white' }} />
            </div>
            <div className="popover-integration-label bitbucket-color">
              Bitbucket
            </div>
          </div>
        )}
        
        {!hasGitlab && (
          <div className={`popover-integration-container ${isInstalling ? 'disabled-integration' : ''}`}
            onClick={isInstalling ? undefined : handleGitlabInstall}
          >
            <div className="popover-integration-icon-container gitlab-bg">
              <GitlabOutlined style={{ fontSize: '32px', color: 'white' }} />
            </div>
            <div className="popover-integration-label gitlab-color">
              GitLab
            </div>
          </div>
        )}
        
        {!hasAzure && (
          <div className={`popover-integration-container ${isInstalling ? 'disabled-integration' : ''}`}
            onClick={isInstalling ? undefined : handleAzureDevopsInstall}
          >
            <div className="popover-integration-icon-container azure-bg">
              <CloudOutlined style={{ fontSize: '32px', color: 'white' }} />
            </div>
            <div className="popover-integration-label azure-color">
              Azure DevOps
            </div>
          </div>
        )}
      </div>
      
      {/* Show when all vendors are connected */}
      {!anyVendorsAvailable && (
        <Typography.Text style={{ 
          textAlign: 'center', 
          marginTop: '16px',
          fontSize: '14px',
          color: '#52c41a',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <span style={{ marginRight: '5px' }}>✓</span> All available vendor integrations are connected!
        </Typography.Text>
      )}
      
      {isModalVisible && (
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
          visible={isModalVisible}
          onClose={handleCloseModal}
          onTerminate={handleTerminate}
          terminalKey={`${installationType}-connect-more`}
          jobId=""
          orgName=""
          repoName=""
          vendor=""
          statusCheckFn={dummyStatusCheck}
        />
      )}
    </Flex>
  );

  return (
    <>
      <Popover 
        content={content} 
        title="Connect Git Vendors" 
        trigger="click"
        placement="bottomRight"
        overlayStyle={{ width: '400px', textAlign: 'center' }}
      >
        <Button 
          type="dashed" 
          icon={<PlusOutlined />} 
          style={{ 
            borderColor: '#1677ff', 
            color: '#1677ff',
            marginLeft: '16px'
          }}
        >
          Connect More
        </Button>
      </Popover>
    </>
  );
};

export default ConnectMoreVendors;
