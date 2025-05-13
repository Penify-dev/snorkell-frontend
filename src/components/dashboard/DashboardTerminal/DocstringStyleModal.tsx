import React, { useEffect } from 'react';
import { Modal, Form, Select, InputNumber, Button, Divider, Typography, Alert, Tooltip, Space } from 'antd';
import { CodeOutlined, InfoCircleOutlined, FileTextOutlined } from '@ant-design/icons';
import styled from 'styled-components';
import { DocStyleGuide, LanguageStyleGuide } from '@app/api/docgen.api';

const { Title, Text } = Typography;
const { Option } = Select;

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

const ModalIcon = styled(FileTextOutlined)`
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

const LanguageSection = styled.div`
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

const LanguageHeader = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 8px;
  gap: 8px;
`;

const LanguageIcon = styled(CodeOutlined)`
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

interface DocstringStyleModalProps {
  visible: boolean;
  onCancel: () => void;
  onConfirm: (styleGuide: DocStyleGuide) => void;
  repoLanguages: LanguageStyleGuide[];
  loading?: boolean;
}

/**
 * Props for the DocstringStyleModal component.
 * @typedef {Object} DocstringStyleModalProps
 * @property {boolean} visible - Indicates whether the modal is visible.
 * @property {function} onCancel - Callback function to handle cancel action.
 * @property {function} onConfirm - Callback function to handle confirm action with updated language style guides.
 * @property {Array<Language>} repoLanguages - Array of repository languages.
 * @property {boolean} [loading=false] - Indicates whether the modal is in loading state.
 */
const DocstringStyleModal: React.FC<DocstringStyleModalProps> = ({
  visible,
  onCancel,
  onConfirm,
  repoLanguages,
  loading = false,
}) => {
  const [form] = Form.useForm();

  useEffect(() => {
      const formValues: Record<string, string | number> = {};
      repoLanguages.forEach(langObj => {
        // Generate a safe identifier for the language
        const langId = langObj.displayName;
        
        // Use backend data directly, with sensible defaults if needed
        formValues[`${langId}_style`] = langObj.supportedStyles?.[0] || langObj.docstringStyle || 'Default';
        formValues[`${langId}_length`] = langObj.maxDocStringLength || 80;
      });
      form.setFieldsValue(formValues);
  }, [repoLanguages, form]);

  /**
   * Handles the finish event by processing the values to update language style guides and confirming the changes.
   *
   * @param {Record<string, string | number>} values - An object containing configuration values for different languages.
   */
  const handleFinish = (values: Record<string, string | number>) => {
    const updatedLanguages: Record<string, LanguageStyleGuide> = {};
    
    repoLanguages.forEach(lang => {
      const langId = lang.displayName;
      updatedLanguages[lang.name.toLowerCase()] = {
        docstringStyle: values[`${langId}_style`] as string,
        maxDocStringLength: values[`${langId}_length`] as number,
        fileExtension: lang.fileExtension,
        displayName: lang.displayName,
        supportedStyles: lang.supportedStyles || [],
        name: lang.name,
      };
    });
    
    const finalStyleGuide: DocStyleGuide = {
      language: updatedLanguages
    };
    onConfirm(finalStyleGuide);
  };

  return (
    <Modal
      title={null}
      open={visible}
      onCancel={onCancel}
      footer={null}
      width={420}
      bodyStyle={{ padding: 0, background: 'transparent' }}
      style={{ top: 32 }}
      destroyOnClose
    >
      <ModalContent>
        <ModalHeader>
          <ModalIcon />
          <div>
            <Title level={4} style={{ margin: 0, color: '#1677ff', fontWeight: 600, fontSize: 19 }}>Configure Docstring Styles</Title>
            <ModalSubtitle>
              Personalize how your docstring is generated.
            </ModalSubtitle>
          </div>
        </ModalHeader>
        <InfoAlert style={{ margin: 5 }}
          message={
            <span>
              <BlogLink
                href="https://blogs.penify.dev/docs/common-docstring-format-in-python.html"
                target="_blank"
                rel="noopener noreferrer"
                onClick={e => e.stopPropagation()}
              >
                Learn more
              </BlogLink>
            </span>
          }
          description="Configure the docstring style and max line length."
          type="info"
          showIcon
        />
        <Form
          form={form}
          layout="vertical"
          onFinish={handleFinish}
          initialValues={{}}
          style={{ margin: 5 }}
        >
          <Space direction="vertical" size={16} style={{ width: '100%' }}>
            {repoLanguages.map(language => {
              const langId = language.displayName;
              
              return (
                <LanguageSection key={langId}>
                  <LanguageHeader>
                    <LanguageIcon />
                    <Title level={5} style={{ margin: 0, color: '#222', fontSize: 15, fontWeight: 500 }}>
                      {language.displayName}
                    </Title>
                  </LanguageHeader>
                  <Space size={18} style={{ width: '100%' }}>
                    <StyledFormItem
                      name={`${langId}_style`}
                      label={
                        <span style={{ fontSize: 13 }}>
                          Docstring Style&nbsp;
                          <Tooltip title="Select the preferred docstring/comment style for this language.">
                            <InfoCircleOutlined style={{ color: '#1677ff', fontSize: 13 }} />
                          </Tooltip>
                        </span>
                      }
                      initialValue={language.supportedStyles?.[0] || language.docstringStyle || 'Default'}
                    >
                      <Select 
                        size="small" 
                        style={{ minWidth: 150, fontSize: 12 }}
                        dropdownStyle={{ fontSize: 12 }}
                      >
                        {language.supportedStyles.map(style => (
                          <Option key={style} value={style} style={{ fontSize: 12 }}>{style}</Option>
                        ))}
                      </Select>
                    </StyledFormItem>
                    <StyledFormItem
                      name={`${langId}_length`}
                      label={
                        <span style={{ fontSize: 13 }}>
                          Max Line Length&nbsp;
                          <Tooltip title="Set the maximum line length for generated docstrings.">
                            <InfoCircleOutlined style={{ color: '#1677ff', fontSize: 13 }} />
                          </Tooltip>
                        </span>
                      }
                      initialValue={language.maxDocStringLength || 80}
                    >
                      <InputNumber min={40} max={120} style={{ width: 70 }} size="small" />
                    </StyledFormItem>
                  </Space>
                </LanguageSection>
              );
            })}
          </Space>
          <Divider style={{ margin: '18px 0 10px 0' }} />
          <FooterSpace>
            <Button onClick={onCancel} style={{ marginRight: 6, borderRadius: 5, fontSize: 13, height: 28, padding: '0 14px' }}>
              Cancel
            </Button>
            <Button 
              type="primary" 
              htmlType="submit"
              loading={loading}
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

export default DocstringStyleModal;