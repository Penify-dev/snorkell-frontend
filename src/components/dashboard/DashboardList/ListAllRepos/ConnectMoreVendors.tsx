import React, { useState } from 'react';
import { Typography, Popover, Button, Flex, Form, Input, Select, Modal } from 'antd';
import { PlusOutlined, GithubOutlined, GitlabOutlined } from '@ant-design/icons';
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

const ConnectMoreVendors: React.FC<ConnectMoreVendorsProps> = ({ existingVendors, onVendorConnected }) => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [terminalMessages, setTerminalMessages] = useState<TerminalMessage[]>([]);
  const [isInstallationComplete, setIsInstallationComplete] = useState(false);
  const [isInstalling, setIsInstalling] = useState(false);
  const [installationType, setInstallationType] = useState<'bitbucket' | 'gitlab' | 'azure'>('bitbucket');
  const [isAzureModalVisible, setIsAzureModalVisible] = useState(false);
  const [azureForm] = Form.useForm();
  const [isTerminalFullscreen, setIsTerminalFullscreen] = useState(false);
  let eventSourceWithAuth: EventSourceWithAuth | null = null;
  
  // Function to show the Azure connection modal
  const showAzureConnectionModal = () => {
    setIsAzureModalVisible(true);
  };
  
  // Function to handle the Azure form submission
  const handleAzureFormSubmit = () => {
    azureForm.validateFields().then(values => {
      setIsAzureModalVisible(false);
      // Convert array of org names to comma-separated string if needed
      const orgNamesString = Array.isArray(values.organizationName) 
        ? values.organizationName.join(',') 
        : values.organizationName;
      // Ensure terminal modal opens for Azure installation
      setInstallationType('azure');
      startInstallation('azure', orgNamesString, values.pat);
    }).catch(info => {
      console.log('Validate Failed:', info);
    });
  };

  // Common installation function
  const startInstallation = (vendor: 'bitbucket' | 'gitlab' | 'azure', azureOrgName?: string, azurePAT?: string) => {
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
  const handleBitbucketInstall = () => {
    if (isInstalling) return;
    setInstallationType('bitbucket');
    startInstallation('bitbucket');
  };

  // Function to handle GitLab App installation
  const handleGitlabInstall = () => {
    if (isInstalling) return;
    setInstallationType('gitlab');
    startInstallation('gitlab');
  };
  
  // Function to handle Azure DevOps App installation
  const handleAzureDevopsInstall = () => {
    if (isInstalling) return;
    setInstallationType('azure');
    // Show Azure form modal instead of starting installation directly
    showAzureConnectionModal();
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
    eventSourceWithAuth?.close();
  };
  
  // Function to handle termination
  const handleTerminate = async () => {
    addMessage('Installation process terminated by user.', MessageType.TERMINATED);
    return { message: 'terminated' };
  };
  
  // Dummy function for status check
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
              <AzureOutlined style={{ fontSize: '32px', color: 'white' }} />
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
                installationType === 'bitbucket' 
                  ? 'BitBucket' 
                  : installationType === 'gitlab' 
                    ? 'GitLab' 
                    : 'Azure DevOps'
              } App Installation`}
              height={isTerminalFullscreen ? "100vh" : "400px"}
              onClear={() => setTerminalMessages([])}
              isModal={true}
              visible={isModalVisible}
              onClose={handleCloseModal}
              onTerminate={handleTerminate}
              terminalKey={`${installationType}-connect-more`}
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

      {/* Azure DevOps connection modal */}
      <Modal
        title="Connect Azure DevOps"
        visible={isAzureModalVisible}
        onCancel={() => setIsAzureModalVisible(false)}
        footer={[
          <Button key="back" onClick={() => setIsAzureModalVisible(false)}>
            Cancel
          </Button>,
          <Button 
            key="submit" 
            type="primary" 
            onClick={handleAzureFormSubmit}
          >
            Connect
          </Button>
        ]}
        width={600}
        centered
        destroyOnClose
      >
        <Form
          form={azureForm}
          layout="vertical"
          name="azure_connection_form"
          initialValues={{ remember: true }}
        >
          <Form.Item
            name="organizationName"
            label="Organization Names"
            rules={[{ required: true, message: 'Please enter at least one Azure DevOps organization name' }]}
            help="Enter organization names separated by commas (e.g., org1, org2)"
          >
            <Select
              mode="tags"
              style={{ width: '100%' }}
              placeholder="Enter organization names"
              tokenSeparators={[',']}
            />
          </Form.Item>
          <Form.Item
            name="pat"
            label="Personal Access Token (PAT)"
            rules={[{ required: true, message: 'Please enter your Azure DevOps PAT' }]}
            help="Create a PAT with 'Code (read)' scope at: https://dev.azure.com/your-organization/_usersSettings/tokens"
          >
            <Input.Password placeholder="Enter your PAT" />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default ConnectMoreVendors;
