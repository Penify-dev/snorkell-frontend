import React, { useEffect } from 'react';
import { Modal, Form, Switch, Input, Button, Divider, Typography, Alert, Tooltip, Space, Checkbox } from 'antd';
import { BookOutlined, InfoCircleOutlined, FileTextOutlined, BranchesOutlined } from '@ant-design/icons';
import styled from 'styled-components';
import { ArchDocConfig, CommitOutput } from '@app/api/docgen.api';

const { Title, Text } = Typography;

const ModalContent = styled.div`
  background: linear-gradient(120deg, #f8fafc 0%, #e9f5ff 100%);
  border-radius: 12px;
  padding: 0 4px 4px 4px;
  max-height: 60vh;
  overflow-y: auto;
`;

const ModalHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 16px 0 4px 0;
`;

const ModalIcon = styled(BookOutlined)`
  font-size: 26px;
  color: #1677ff;
  background: #e6f4ff;
  border-radius: 50%;
  padding: 6px;
  box-shadow: none;
`;

const ModalSubtitle = styled(Text)`
  color: #6c757d;
  font-size: 13px;
`;

const ConfigSection = styled.div`
  margin-bottom: 16px;
  padding: 12px 14px;
  border-radius: 8px;
  background: #fff;
  border: 1px solid #f0f0f0;
  box-shadow: none;
  transition: border-color 0.2s;
  &:hover {
    border-color: #b6e0ff;
  }
`;

const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 8px;
  gap: 8px;
`;

const SectionIcon = styled(FileTextOutlined)`
  margin-right: 0;
  font-size: 16px;
  color: #1890ff;
`;

const InfoAlert = styled(Alert)`
  margin-bottom: 14px;
  border-radius: 6px;
  font-size: 13px;
  padding: 8px 12px;
  background: #f6fbff !important;
  border: 1px solid #e6f4ff !important;
`;

const StyledFormItem = styled(Form.Item)`
  margin-bottom: 0;
`;

const FooterSpace = styled(Space)`
  width: 100%;
  justify-content: flex-end;
  display: flex;
`;

const BlogLink = styled.a`
  color: #1677ff;
  font-weight: 500;
  font-size: 13px;
  margin-left: 6px;
  &:hover {
    text-decoration: underline;
  }
`;

interface ArchConfigModalProps {
  visible: boolean;
  onCancel: () => void;
  onConfirm: (archConfig: ArchDocConfig) => void;
  loading?: boolean;
  isPrivate?: boolean;
}

/**
 * A modal component for configuring architecture documentation settings.
 * 
 * @component
 * @param {object} props - Component props
 * @param {boolean} props.visible - Whether the modal is visible
 * @param {function} props.onCancel - Callback function when modal is cancelled
 * @param {function} props.onConfirm - Callback function when configuration is confirmed
 * @param {boolean} [props.loading=false] - Loading state of the modal
 */
const ArchConfigModal: React.FC<ArchConfigModalProps> = ({
  visible,
  onCancel,
  onConfirm,
  loading = false,
  isPrivate = false,
}) => {
  const [form] = Form.useForm();

  useEffect(() => {
    // Set default values when modal becomes visible
    if (visible) {
      form.setFieldsValue({
        // For private repositories, hostDocumentation should be false by default
        hostDocumentation: !isPrivate,
        generatePdf: true,
        generateMd: true,
        generateHtml: true,
        generateRst: false,
        generateXml: false,
        commitToGit: false,
        branch: 'main',
        path: 'docs'
      });
    }
  }, [visible, form, isPrivate]);

  /**
   * Handle form submission and pass the config to the parent component
   */
  const handleFinish = (values: {
    hostDocumentation: boolean;
    generatePdf: boolean;
    generateMd: boolean;
    generateHtml: boolean;
    generateRst: boolean;
    generateRtf: boolean;
    generateXml: boolean;
    commitToGit: boolean;
    branch: string;
    path: string;
  }) => {
    const { commitToGit, branch, path, ...rest } = values;
    
    const archConfig: ArchDocConfig = {
      ...rest,
      commitOutput: commitToGit ? {
        commitToGit,
        branch,
        path
      } : undefined
    };
    
    onConfirm(archConfig);
  };

  return (
    <Modal
      title={null}
      open={visible}
      onCancel={onCancel}
      footer={null}
      width={480}
      bodyStyle={{ padding: 0, background: 'transparent' }}
      style={{ top: 32 }}
      destroyOnClose
    >
      <ModalContent>
        <ModalHeader>
          <ModalIcon />
          <div>
            <Title level={4} style={{ margin: 0, color: '#1677ff', fontWeight: 600, fontSize: 19 }}>
              Configure Documentation Options
            </Title>
            <ModalSubtitle>
              Choose how your architectural documentation should be generated and stored.
            </ModalSubtitle>
          </div>
        </ModalHeader>
        <InfoAlert
            style={{ margin: 5 }}
          message={
            <span>
              Configure output formats and storage options for your documentation.
              <BlogLink
                href="https://blogs.penify.dev/docs/architecture-documentation-guide.html"
                target="_blank"
                rel="noopener noreferrer"
                onClick={e => e.stopPropagation()}
              >
                Learn more
              </BlogLink>
            </span>
          }
          type="info"
          showIcon
        />
        <Form
            style={{ margin: 5 }}
          form={form}
          layout="vertical"
          onFinish={handleFinish}
          initialValues={{
            hostDocumentation: true,
            generatePdf: true,
            generateMd: true,
            generateHtml: true,
            generateRst: false,
            generateXml: false,
            commitToGit: false,
            branch: 'main',
            path: 'docs'
          }}
        >
          <ConfigSection>
            <SectionHeader>
              <SectionIcon />
              <Title level={5} style={{ margin: 0, color: '#222', fontSize: 15, fontWeight: 500 }}>
                Output Formats
              </Title>
            </SectionHeader>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: '12px', rowGap: '12px', width: '100%' }}>
              <StyledFormItem
                name="generateMd"
                valuePropName="checked"
              >
                <Checkbox>
                  <span style={{ marginLeft: 8 }}>
                    Markdown (.md)
                    <Tooltip title="Generate documentation in Markdown format">
                      <InfoCircleOutlined style={{ marginLeft: 6, color: '#1677ff', fontSize: 13 }} />
                    </Tooltip>
                  </span>
                </Checkbox>
              </StyledFormItem>
              <StyledFormItem
                name="generateHtml"
                valuePropName="checked"
              >
                <Checkbox onChange={(e) => {
                  // Force commitToGit to be true when HTML is unchecked
                  if (!e.target.checked) {
                    form.setFieldsValue({ commitToGit: true });
                  }
                }}>
                  <span style={{ marginLeft: 8 }}>
                    HTML (.html)
                    <Tooltip title="Generate documentation in HTML format for web viewing. When disabled, repository commit becomes mandatory.">
                      <InfoCircleOutlined style={{ marginLeft: 6, color: '#1677ff', fontSize: 13 }} />
                    </Tooltip>
                  </span>
                </Checkbox>
              </StyledFormItem>
              <StyledFormItem
                name="generatePdf"
                valuePropName="checked"
              >
                <Checkbox>
                  <span style={{ marginLeft: 8 }}>
                    PDF (.pdf)
                    <Tooltip title="Generate documentation in PDF format for easy sharing">
                      <InfoCircleOutlined style={{ marginLeft: 6, color: '#1677ff', fontSize: 13 }} />
                    </Tooltip>
                  </span>
                </Checkbox>
              </StyledFormItem>
              <StyledFormItem
                name="generateRtf"
                valuePropName="checked"
              >
                <Checkbox>
                  <span style={{ marginLeft: 8 }}>
                    Word (.rtf)
                    <Tooltip title="Generate documentation in reStructuredText format used in Sphinx docs">
                      <InfoCircleOutlined style={{ marginLeft: 6, color: '#1677ff', fontSize: 13 }} />
                    </Tooltip>
                  </span>
                </Checkbox>
              </StyledFormItem>
              <StyledFormItem
                name="generateXml"
                valuePropName="checked"
              >
                <Checkbox>
                  <span style={{ marginLeft: 8 }}>
                    XML (.xml)
                    <Tooltip title="Generate documentation in XML format for machine readability">
                      <InfoCircleOutlined style={{ marginLeft: 6, color: '#1677ff', fontSize: 13 }} />
                    </Tooltip>
                  </span>
                </Checkbox>
              </StyledFormItem>
            </div>
          </ConfigSection>

          <ConfigSection>
            <SectionHeader>
              <SectionIcon as={BranchesOutlined} />
              <Title level={5} style={{ margin: 0, color: '#222', fontSize: 15, fontWeight: 500 }}>
                Storage Options
              </Title>
            </SectionHeader>
            <Space direction="vertical" size={12} style={{ width: '100%' }}>
              <Form.Item
                noStyle
                shouldUpdate={(prevValues, currentValues) => 
                  prevValues.generateHtml !== currentValues.generateHtml
                }
              >
                {({ getFieldValue, setFieldsValue }) => {
                  const generateHtml = getFieldValue('generateHtml');
                  
                  // If HTML is unchecked or it's a private repository, also uncheck the host documentation option
                  if ((!generateHtml || isPrivate) && getFieldValue('hostDocumentation')) {
                    setFieldsValue({ hostDocumentation: false });
                  }
                  
                  return (
                    <StyledFormItem
                      name="hostDocumentation"
                      valuePropName="checked"
                    >
                      <Checkbox disabled={!generateHtml || isPrivate}>
                        <span style={{ marginLeft: 8, color: (!generateHtml || isPrivate) ? '#00000040' : undefined }}>
                          Host Documentation Online
                          <Tooltip title={
                            isPrivate ? 
                            "Hosting is disabled for Private Repositories" :
                            generateHtml ? 
                            "Host the generated documentation HTML on our servers for easy access" : 
                            "HTML format must be selected to enable online hosting"
                          }>
                            <InfoCircleOutlined style={{ marginLeft: 6, color: (generateHtml && !isPrivate) ? '#1677ff' : '#00000040', fontSize: 13 }} />
                          </Tooltip>
                        </span>
                      </Checkbox>
                    </StyledFormItem>
                  );
                }}
              </Form.Item>
              <Form.Item
                noStyle
                shouldUpdate={(prevValues, currentValues) => 
                  prevValues.generateHtml !== currentValues.generateHtml
                }
              >
                {({ getFieldValue, setFieldsValue }) => {
                  const generateHtml = getFieldValue('generateHtml');
                  
                  // If HTML is unselected and commitToGit is unchecked, make it checked
                  if (!generateHtml && !getFieldValue('commitToGit')) {
                    setFieldsValue({ commitToGit: true });
                  }
                  
                  return (
                    <StyledFormItem
                      name="commitToGit"
                      valuePropName="checked"
                      rules={!generateHtml ? [{ required: true, validator: (_, value) => {
                        return value ? Promise.resolve() : Promise.reject('Repository commit is required when HTML is not selected');
                      }}] : []}
                    >
                      <Checkbox disabled={!generateHtml ? true : false} onChange={(e) => {
                        // If unchecking and HTML is not selected, prevent unchecking
                        if (!e.target.checked && !generateHtml) {
                          setFieldsValue({ commitToGit: true });
                        }
                      }}>
                        <span style={{ marginLeft: 8 }}>
                          Commit to Repository
                          <Tooltip title={generateHtml ? 
                            "Automatically commit the generated documentation to your Git repository (optional with HTML)" : 
                            "Repository commit is required when HTML is not selected"}>
                            <InfoCircleOutlined style={{ marginLeft: 6, color: '#1677ff', fontSize: 13 }} />
                          </Tooltip>
                        </span>
                      </Checkbox>
                    </StyledFormItem>
                  );
                }}
              </Form.Item>

              <Form.Item
                noStyle
                shouldUpdate={(prevValues, currentValues) => 
                  prevValues.commitToGit !== currentValues.commitToGit
                }
              >
                {({ getFieldValue }) => {
                  const commitToGit = getFieldValue('commitToGit');
                  return commitToGit ? (
                    <Space direction="vertical" style={{ width: '100%', paddingLeft: 24 }}>
                      <StyledFormItem
                        name="path"
                        label={
                          <span style={{ fontSize: 13 }}>
                            Directory Path
                            <Tooltip title="The directory path in your repository where documentation will be saved">
                              <InfoCircleOutlined style={{ marginLeft: 6, color: '#1677ff', fontSize: 13 }} />
                            </Tooltip>
                          </span>
                        }
                        rules={[{ required: true, message: 'Please specify a directory path' }]}
                      >
                        <Input size="small" placeholder="docs" style={{ width: '100%' }} />
                      </StyledFormItem>
                    </Space>
                  ) : null;
                }}
              </Form.Item>
            </Space>
          </ConfigSection>

          <Divider style={{ margin: '18px 0 10px 0' }} />
          <FooterSpace>
            <Button 
              onClick={onCancel} 
              style={{ marginRight: 6, borderRadius: 5, fontSize: 13, height: 28, padding: '0 14px' }}
            >
              Cancel
            </Button>
            <Button 
              type="primary" 
              htmlType="submit"
              style={{ borderRadius: 5, minWidth: 120, fontWeight: 500, fontSize: 14, height: 28 }}
            >
              Generate
            </Button>
          </FooterSpace>
        </Form>
      </ModalContent>
    </Modal>
  );
};

export default ArchConfigModal;
