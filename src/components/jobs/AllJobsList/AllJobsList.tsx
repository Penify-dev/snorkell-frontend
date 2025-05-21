import React, { useEffect, useState } from 'react';
import { Card, Table, Tag, Button, Tooltip, Space, Typography, Row, Col, Input, Select, DatePicker } from 'antd';
import { PlayCircleOutlined, LoadingOutlined, SearchOutlined } from '@ant-design/icons';
import styled from 'styled-components';
import { LroJob, LroJobState, getLroJobLogs, getMultipleLroJobStatus, getLroJobStatus, getLroJobs } from '@app/api/lro.api';
import httpApi from '@app/api/http.api';
import CustomTerminal, { MessageType, TerminalMessage } from '@app/components/dashboard/DashboardTerminal/CustomTerminal';
import { v4 as uuidv4 } from 'uuid';
import { terminateJob } from '@app/api/docgen.api';
import { SortOrder } from 'antd/lib/table/interface';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { JOBS_DASHBOARD_PATH } from '@app/components/router/AppRouter';

const { Title, Text } = Typography;
const { Option } = Select;
const { RangePicker } = DatePicker;

// Extended LroJob interface with progress property for job completion percentage
interface ExtendedLroJob extends LroJob {
  progress?: number;
}

const StyledCard = styled(Card)`
  border-radius: 0.625rem;
  box-shadow: 0 0.125rem 0.25rem rgba(0, 0, 0, 0.05);
  margin-bottom: 1.5rem;
`;

const FilterContainer = styled.div`
  margin-bottom: 1.5rem;
  padding: 1rem;
  background-color: #fafafa;
  border-radius: 0.625rem;
  border: 1px solid #f0f0f0;
`;

/**
 * React component for displaying and managing all long-running operations (LROs) across repositories.
 *
 * @component JobsTable
 * @description This component fetches, filters, sorts, and displays a list of LROs with various details such as ID,
 *              job type, repository, status, creation time, and total time. It also provides functionality to view logs,
 *              filter jobs based on different criteria, and terminate running jobs.
 *
 * @props {Object} props - The component's properties
 * @prop {string} props.token - Authentication token required for API requests
 * @prop {boolean} props.loading - Indicates whether the data is currently being loaded
 * @prop {function} props.history - History object for navigation (from react-router)
 *
 * @returns {JSX.Element} - The rendered component
 */
export const AllJobsList: React.FC = () => {
  const [jobs, setJobs] = useState<ExtendedLroJob[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState<ExtendedLroJob | null>(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  
  // State for terminal
  const [terminalMessages, setTerminalMessages] = useState<TerminalMessage[]>([]);
  const [isProcessing] = useState<boolean>(false);
  const [percentageCompleted, setPercentageCompleted] = useState<number>(0);
  
  // State for filters
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string[]>([]);
  const [typeFilter, setTypeFilter] = useState<string[]>([]);
  const [dateRange, setDateRange] = useState<[Date | null, Date | null]>([null, null]);

  // Polling interval state
  const [pollingIntervalId, setPollingIntervalId] = useState<NodeJS.Timeout | null>(null);
  
  // Router hooks
  const navigate = useNavigate();
  const location = useLocation();
  const { jobId } = useParams<{ jobId: string }>();

  /**
   * Fetches and processes job data from an API.
   *
   * This function retrieves jobs using the `getLroJobs` API, sorts them by their creation time in descending order,
   * and updates the state with the sorted job list. If a specific job ID is present in the URL parameters,
   * it attempts to open that job's terminal.
   */
  const fetchJobs = async () => {
    try {
      setLoading(true);
      // Fetch all jobs (this API will need to be modified to fetch jobs without repo/org requirement)
      const data = await getLroJobs();
      data.sort((a, b) => new Date(b.timeCreated).getTime() - new Date(a.timeCreated).getTime());
      setJobs(data);
      
      // If jobId is in URL params, open that job's terminal
      if (jobId) {
        const foundJob = data.find(job => job.id?.toString() === jobId);
        if (foundJob) {
          handleOpenTerminal(foundJob);
        }
      }
    } catch (error) {
      console.error('Failed to fetch LRO jobs:', error);
    } finally {
      setLoading(false);
    }
  };
  
  // Mock function to get all jobs
  /**
   * Fetches all LRO jobs from the API.
   *
   * This function makes an asynchronous HTTP GET request to retrieve a list of all
   * extended LRO (Long Running Operations) jobs, regardless of organization or repository.
   * It handles potential errors by logging them and returning an empty array if the fetch fails.
   *
   * @returns A promise that resolves to an array of ExtendedLroJob objects.
   */
  const getAllLroJobs = async (): Promise<ExtendedLroJob[]> => {
    try {
      // Call the API to get all jobs irrespective of organization or repository
      // Use the existing APIs but we'll query for all jobs
      const response = await httpApi.get<ExtendedLroJob[]>('/v1/lro/all');
      return response.data;
    } catch (error) {
      console.error('Error fetching all LRO jobs:', error);
      return [];
    }
  };
  
  /**
   * Refreshes the status of running jobs by updating their state from an external API.
   *
   * This function first filters out jobs that are in the RUNNING, QUEUED, VALIDATING, or START states,
   * retrieves their IDs, and then makes an API call to get the updated statuses of these jobs.
   * It updates the local job list with the new statuses received from the API.
   *
   * @returns A promise that resolves when the refresh operation is complete.
   */
  const refreshRunningJobs = async () => {
    try {
      // Find jobs in running state
      const runningJobIds = jobs
        .filter(job => 
          job.state === LroJobState.RUNNING || 
          job.state === LroJobState.QUEUED || 
          job.state === LroJobState.VALIDATING || 
          job.state === LroJobState.START
        )
        .map(job => job.id)
        .filter((id): id is number => id !== null);
      
      // Only make API call if there are running jobs
      if (runningJobIds.length > 0) {
        const updatedJobs = await getMultipleLroJobStatus(runningJobIds) as ExtendedLroJob[];
        
        // Update only the running jobs in the state
        setJobs(prevJobs => prevJobs.map(job => {
          const updatedJob = updatedJobs.find(uj => uj.id === job.id);
          return updatedJob || job;
        }));
      }
    } catch (error) {
      console.error('Failed to refresh running LRO jobs:', error);
    }
  };

  useEffect(() => {
    fetchJobs();

    // Refresh only running jobs every 30 seconds
    const jobsIntervalId = setInterval(() => {
      refreshRunningJobs();
    }, 30000);

    return () => {
      clearInterval(jobsIntervalId);
      stopJobPolling();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [jobId]);

  /**
   * Handles opening a terminal to view logs for a given job.
   *
   * This function sets the selected job and displays a modal. It updates the URL without reloading,
   * initializes the terminal with an initial message, fetches logs for the job, and processes each log entry.
   * If the job is in progress, it starts polling for updates. Errors during log fetching are handled by logging
   * the error and displaying an error message in the terminal.
   *
   * @param job - The extended LRO job object containing job details.
   */
  const handleOpenTerminal = async (job: ExtendedLroJob) => {
    setSelectedJob(job);
    setIsModalVisible(true);
    
    // Update URL without reloading the page
    navigate(`${JOBS_DASHBOARD_PATH}/${job.id}`, { replace: true });
    
    // Initialize terminal with job information
    const initialMessage: TerminalMessage = {
      content: `Viewing logs for ${job.jobType} job #${job.id}`,
      type: MessageType.SYSTEM,
      timestamp: new Date(),
      id: uuidv4(),
      lroJobId: job.id?.toString(),
      percentageCompleted: job.progress || 0
    };
    
    setTerminalMessages([initialMessage]);

    try {
      const { logs } = await getLroJobLogs(job.id || -1);
      for (const log of logs.split('\n')) {
        if (!log.trim()) continue;
        
        const [logType, ts, msg] = log.split('::');
        const message: TerminalMessage = {
          content: msg,
          type: logType as MessageType,
          timestamp: new Date(ts),
          id: uuidv4(),
          lroJobId: job.id?.toString()
        };
        setTerminalMessages(prev => [...prev, message]);
      }
      
      // Start polling if job is in progress
      if (
        job.state === LroJobState.RUNNING || 
        job.state === LroJobState.QUEUED || 
        job.state === LroJobState.VALIDATING || 
        job.state === LroJobState.START
      ) {
        startJobPolling(job.id);
      }
    } catch (error) {
      console.error('Failed to fetch job logs:', error);
      const errorMessage: TerminalMessage = {
        content: `Failed to fetch logs: ${error}`,
        type: MessageType.ERROR,
        timestamp: new Date(),
        id: uuidv4(),
        lroJobId: job.id?.toString()
      };
      setTerminalMessages(prev => [...prev, errorMessage]);
    }
  };

  // Start polling for job status updates
  /**
   * Starts a polling interval to monitor the status of a job and updates the UI accordingly.
   *
   * This function initiates a polling process that checks the job's status every 5 seconds using the `getLroJobStatus` method.
   * It updates the selected job with the latest data, including progress, and fetches new logs using `getLroJobLogs`.
   * Logs are processed into terminal messages, avoiding duplicates, and displayed in the UI. If the job reaches a final state
   * (COMPLETE, FAILED, CANCELLED, or TIMEOUT), polling stops, and a final status message is added to the terminal.
   *
   * @param jobId - The ID of the job to monitor. If null, polling does not start.
   */
  const startJobPolling = (jobId: number | null) => {
    if (!jobId) return;
    
    // Clear any existing polling interval
    stopJobPolling();
    
    // Start a new polling interval
    const intervalId = setInterval(async () => {
      try {
        // Get the latest job status
        const updatedJob = await getLroJobStatus(jobId) as ExtendedLroJob;
        
        // Update the selected job with latest data
        setSelectedJob(prevJob => {
          if (prevJob && prevJob.id === jobId) {
            return { ...prevJob, ...updatedJob, progress: updatedJob.progress || 0 };
          }
          return prevJob;
        });
        
        // Update progress percentage
        setPercentageCompleted(updatedJob.progress || 0);
        
        // Get the latest logs
        const { logs } = await getLroJobLogs(jobId);
        
        // Split logs into messages for the terminal
        const latestMessages: TerminalMessage[] = [];
        logs.split('\n').forEach(log => {
          if (!log.trim()) return;
          
          const [logType, ts, msg] = log.split('::');
          const message: TerminalMessage = {
            content: msg,
            type: logType as MessageType,
            timestamp: new Date(ts),
            id: uuidv4(),
            lroJobId: jobId.toString()
          };
          latestMessages.push(message);
        });
        
        // Update terminal messages, ensuring we don't duplicate messages
        setTerminalMessages(prev => {
          const prevIds = new Set(prev.map(message => message.content));
          const newMessages = latestMessages.filter(message => !prevIds.has(message.content));
          return [...prev, ...newMessages];
        });
        
        // If job is completed or failed, stop polling
        if (
          updatedJob.state === LroJobState.COMPLETE || 
          updatedJob.state === LroJobState.FAILED || 
          updatedJob.state === LroJobState.CANCELLED || 
          updatedJob.state === LroJobState.TIMEOUT
        ) {
          stopJobPolling();
          
          // Add a final status message
          const finalMessage: TerminalMessage = {
            content: `Job ${updatedJob.state.toLowerCase()}: ${updatedJob.message || ''}`,
            type: updatedJob.state === LroJobState.COMPLETE ? MessageType.SUCCESS : MessageType.ERROR,
            timestamp: new Date(),
            id: uuidv4(),
            lroJobId: jobId.toString()
          };
          setTerminalMessages(prev => [...prev, finalMessage]);
        }
      } catch (error) {
        console.error('Failed to poll job status:', error);
      }
    }, 5000); // Poll every 5 seconds
    
    setPollingIntervalId(intervalId);
  };
  
  // Stop polling for job status updates
  /**
   * Stops the job polling by clearing the interval and resetting the ID to null.
   */
  const stopJobPolling = () => {
    if (pollingIntervalId) {
      clearInterval(pollingIntervalId);
      setPollingIntervalId(null);
    }
  };

  // Close terminal modal
  /**
   * Handles closing the terminal and resetting related states.
   */
  const handleCloseTerminal = () => {
    setIsModalVisible(false);
    setSelectedJob(null);
    setTerminalMessages([]);
    stopJobPolling();
    
    // Reset URL to jobs page without the job ID
    navigate(JOBS_DASHBOARD_PATH, { replace: true });
  };
  
  // Clear terminal messages
  /**
   * Clears terminal messages by setting them to an empty array.
   */
  const handleClearTerminal = () => {
    setTerminalMessages([]);
  };
  
  // Handle job termination
  /**
   * Handles the termination of a job by attempting to cancel it and updating terminal messages accordingly.
   *
   * This function first adds a warning message indicating that job termination is being attempted.
   * It then calls `terminateJob` to request job cancellation. Upon success, it logs a success message
   * and fetches updated jobs. In case of an error, it handles specific error messages and logs an error
   * message with the details.
   *
   * @param lro_job_id - The ID of the long-running operation (LRO) job to be terminated.
   */
  const handleTerminateJob = async (
    lro_job_id: string
  ): Promise<Record<string, string>> => {
    // Add a message to the terminal
    const terminateMessage: TerminalMessage = {
      content: `Attempting to terminate job...`,
      type: MessageType.WARNING,
      timestamp: new Date(),
      id: uuidv4(),
      lroJobId: lro_job_id
    };
    
    setTerminalMessages(prev => [...prev, terminateMessage]);
    
    try {
      const response = await terminateJob(lro_job_id);
      const successMessage: TerminalMessage = {
        content: `Job termination requested. It may take a moment to complete.`,
        type: MessageType.SUCCESS,
        timestamp: new Date(),
        id: uuidv4(),
        lroJobId: lro_job_id
      };
      setTerminalMessages(prev => [...prev, successMessage]);
      fetchJobs();
      return response;
    }
    catch (error) {
      console.log('Error terminating job:', error);
      let errorMsg = error ? String(error) : 'Unknown error';
      if (errorMsg === 'LRO job is not in a cancellable state') {
        errorMsg = 'This job cannot be cancelled because it is not in a cancellable state.';
      }
      const errorMessage: TerminalMessage = {
        content: `Failed to terminate job: ${errorMsg}`,
        type: MessageType.ERROR,
        timestamp: new Date(),
        id: uuidv4(),
        lroJobId: lro_job_id
      };
      setTerminalMessages(prev => [...prev, errorMessage]);
      return {
        message: 'Failed to terminate job'
      };
    }    
  };

  /**
   * Retrieves a Tag component based on the given LroJobState.
   *
   * The function maps an LroJobState to its corresponding configuration,
   * which includes a color and label, and returns a Tag component with these properties.
   */
  const getStateTag = (state: LroJobState) => {
    const stateConfig = {
      [LroJobState.START]: { color: 'blue', label: 'Start' },
      [LroJobState.VALIDATING]: { color: 'processing', label: 'Validating' },
      [LroJobState.QUEUED]: { color: 'purple', label: 'Queued' },
      [LroJobState.RUNNING]: { color: 'geekblue', label: 'Running' },
      [LroJobState.COMPLETE]: { color: 'success', label: 'Complete' },
      [LroJobState.FAILED]: { color: 'error', label: 'Failed' },
      [LroJobState.CANCELLED]: { color: 'warning', label: 'Cancelled' },
      [LroJobState.TIMEOUT]: { color: 'orange', label: 'Timeout' },
    };

    const config = stateConfig[state];
    return <Tag color={config.color}>{config.label}</Tag>;
  };

  // Function to filter jobs based on search term, status, type, and date range
  /**
   * Filters a list of jobs based on various criteria including search term, status, type, and date range.
   *
   * The function filters jobs by checking if they match the search term in jobType, organizationName,
   * repoName, or id. It also checks if the job's state matches the selected status filter, if the
   * job type matches the selected type filter, and if the job's creation time falls within the specified date range.
   *
   * @returns An array of filtered jobs that meet all the specified criteria.
   */
  const getFilteredJobs = () => {
    return jobs.filter(job => {
      // Filter by search term
      const matchesSearch = searchTerm 
        ? job.jobType.toLowerCase().includes(searchTerm.toLowerCase()) ||
          job.organizationName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          job.repoName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          (job.id?.toString() || '').includes(searchTerm)
        : true;
      
      // Filter by status
      const matchesStatus = statusFilter.length > 0 
        ? statusFilter.includes(job.state)
        : true;
      
      // Filter by type
      const matchesType = typeFilter.length > 0
        ? typeFilter.includes(job.jobType)
        : true;
      
      // Filter by date range
      let matchesDateRange = true;
      if (dateRange[0] && dateRange[1]) {
        const jobDate = new Date(job.timeCreated);
        matchesDateRange = jobDate >= dateRange[0] && jobDate <= dateRange[1];
      }
      
      return matchesSearch && matchesStatus && matchesType && matchesDateRange;
    });
  };

  // Get unique job types for filter dropdown
  const jobTypes = Array.from(new Set(jobs.map(job => job.jobType)));

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 80,
      sorter: (a: ExtendedLroJob, b: ExtendedLroJob) => {
        if (a.id === null || b.id === null) return 0;
        return a.id - b.id;
      },
    },
    {
      title: 'Job Type',
      dataIndex: 'jobType',
      key: 'jobType',
      width: 180,
      sorter: (a: ExtendedLroJob, b: ExtendedLroJob) => a.jobType.localeCompare(b.jobType),
    },
    {
      title: 'Repository',
      key: 'repository',
      width: 200,
      render: (_: unknown, record: ExtendedLroJob) => (
        <span>{record.organizationName}/{record.repoName}</span>
      ),
      sorter: (a: ExtendedLroJob, b: ExtendedLroJob) => 
        `${a.organizationName}/${a.repoName}`.localeCompare(`${b.organizationName}/${b.repoName}`),
    },
    {
      title: 'Status',
      dataIndex: 'state',
      key: 'state',
      width: 120,
      render: (state: LroJobState, record: ExtendedLroJob) => (
        <Tooltip title={record.message || 'No additional information'}>
          {getStateTag(state)}
        </Tooltip>
      ),
      sorter: (a: ExtendedLroJob, b: ExtendedLroJob) => a.state.localeCompare(b.state),
    },
    {
      title: 'Created At',
      dataIndex: 'timeCreated',
      key: 'timeCreated',
      width: 180,
      render: (date: string) => new Date(date).toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      }),
      sorter: (a: ExtendedLroJob, b: ExtendedLroJob) => new Date(a.timeCreated).getTime() - new Date(b.timeCreated).getTime(),
      defaultSortOrder: 'descend' as SortOrder,
    },
    {
      title: 'Total Time',
      dataIndex: 'totalTime',
      key: 'totalTime',
      width: 80,
      render: (time: number, record: ExtendedLroJob) => {
        // Check if time is greater than or equal to 24 hours (86400 seconds)
        if (time && time >= 86400) {
          // Update job state to TIMEOUT if it's not already FAILED, CANCELLED or TIMEOUT
          if (record.state === LroJobState.RUNNING || record.state === LroJobState.QUEUED || record.state === LroJobState.VALIDATING) {
            // This doesn't change the job in the backend, just updates the UI
            record.state = LroJobState.TIMEOUT;
            record.message = "Job automatically cancelled after 24 hours";
          }
          return (
            <Tooltip title="Job timed out after 24 hours">
              <Tag color="orange">{`>${Math.floor(time / 3600)} hrs (Timed out)`}</Tag>
            </Tooltip>
          );
        }
        return time ? `${time} s` : 'N/A';
      },
      sorter: (a: ExtendedLroJob, b: ExtendedLroJob) => (a.totalTime || 0) - (b.totalTime || 0),
    },
    {
      title: 'Actions',
      key: 'actions',
      width: 100,
      render: (_: unknown, record: ExtendedLroJob) => (
        <Space>
          <Tooltip title="View Logs">
            <Button
              type="primary"
              shape="circle"
              icon={
                record.state === LroJobState.RUNNING ? <LoadingOutlined /> : <PlayCircleOutlined />
              }
              size="small"
              onClick={() => handleOpenTerminal(record)}
            />
          </Tooltip>
        </Space>
      ),
    },
  ];

  return (
    <>
      <Row gutter={[16, 16]}>
        <Col span={24}>
          <Title level={4}>All Jobs</Title>
          <Text type="secondary">
            View and manage all your long-running operations across repositories
          </Text>
        </Col>
      </Row>
      
      <FilterContainer>
        <Row gutter={[16, 16]}>
          <Col xs={24} sm={24} md={8} lg={8}>
            <Input
              placeholder="Search by ID, job type, or repository"
              prefix={<SearchOutlined />}
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              allowClear
            />
          </Col>
          <Col xs={24} sm={12} md={6} lg={6}>
            <Select
              mode="multiple"
              placeholder="Filter by status"
              style={{ width: '100%' }}
              value={statusFilter}
              onChange={setStatusFilter}
              allowClear
            >
              {Object.values(LroJobState).map(state => (
                <Option key={state} value={state}>
                  {state}
                </Option>
              ))}
            </Select>
          </Col>
          <Col xs={24} sm={12} md={6} lg={6}>
            <Select
              mode="multiple"
              placeholder="Filter by job type"
              style={{ width: '100%' }}
              value={typeFilter}
              onChange={setTypeFilter}
              allowClear
            >
              {jobTypes.map(type => (
                <Option key={type} value={type}>
                  {type}
                </Option>
              ))}
            </Select>
          </Col>
          <Col xs={24} sm={24} md={4} lg={4}>
            <RangePicker 
              style={{ width: '100%' }}
              onChange={(_, dateStrings) => {
                const start = dateStrings[0] ? new Date(dateStrings[0]) : null;
                const end = dateStrings[1] ? new Date(dateStrings[1]) : null;
                setDateRange([start, end]);
              }}
            />
          </Col>
        </Row>
      </FilterContainer>

      <StyledCard>
        <Table
          dataSource={getFilteredJobs()}
          columns={columns}
          rowKey="id"
          loading={loading}
          pagination={{ pageSize: 10 }}
          scroll={{ x: 1000 }}
          sortDirections={['ascend', 'descend']}
          onRow={(record) => ({
            onClick: () => handleOpenTerminal(record),
            style: { cursor: 'pointer' }
          })}
        />
      </StyledCard>

      {selectedJob && (
        <CustomTerminal
          messages={terminalMessages}
          title={`Job #${selectedJob.id}: ${selectedJob.jobType}`}
          onClear={handleClearTerminal}
          isModal={true}
          visible={isModalVisible}
          onClose={handleCloseTerminal}
          onTerminate={handleTerminateJob}
          isProcessing={isProcessing}
          percentageCompleted={percentageCompleted}
          terminalKey={selectedJob.jobType}
          jobId={selectedJob.id?.toString() || ''}
          orgName={selectedJob.organizationName}
          repoName={selectedJob.repoName}
          vendor={selectedJob.vendor}
          statusCheckFn={(_orgName: string, _repoName: string, _docType: string, lro_job_id: string) => {
            // Mock status check function
            return Promise.resolve({
              percentage: selectedJob.progress || 0,
              messages: [],
              lroJobId: lro_job_id
            });
          }}
          onStatusUpdate={(percentage) => {
            setPercentageCompleted(percentage);
          }}
        />
      )}
    </>
  );
};
