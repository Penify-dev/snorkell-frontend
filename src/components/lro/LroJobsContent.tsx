import React, { useEffect, useState } from 'react';
import { Card, Table, Tag, Button, Tooltip, Space } from 'antd';
import { PlayCircleOutlined, LoadingOutlined } from '@ant-design/icons';
import styled from 'styled-components';
import { LroJob, LroJobState, getLroJobs, getMultipleLroJobStatus } from '@app/api/lro.api';
import { LroJobTerminalModal } from './LroJobTerminalModal';
import { useParams } from 'react-router-dom';

const StyledCard = styled(Card)`
  border-radius: 0.625rem;
  box-shadow: 0 0.125rem 0.25rem rgba(0, 0, 0, 0.05);
`;

/**
 * React functional component that renders a page to display Long Running Operation (LRO) jobs.
 *
 * This component fetches LRO jobs from the backend, updates their statuses every 30 seconds,
 * and provides functionality to open job terminals.
 */
export const LroJobsContent: React.FC = () => {
  const { repoName, orgName } = useParams();
  if (!repoName || !orgName) {
    throw new Error('Repository name and organization name are required');
  }
  const [jobs, setJobs] = useState<LroJob[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState<LroJob | null>(null);
  const [isModalVisible, setIsModalVisible] = useState(false);

  const fetchJobs = async () => {
    try {
      const data = await getLroJobs(orgName, repoName);
      setJobs(data);
    } catch (error) {
      console.error('Failed to fetch LRO jobs:', error);
    } finally {
      setLoading(false);
    }
  };
  
  /**
   * Asynchronously refreshes the status of running Language Recognition Orchestration (LRO) jobs.
   *
   * This function filters out LRO jobs that are in a running, queued, validating, or start state.
   * It then makes an API call to get the updated status of these running jobs and updates the job
   * states in the application's state accordingly.
   *
   * @async
   * @function refreshRunningJobs
   * @throws {Error} - Throws an error if the API call fails or if there is an issue updating the job states.
   */
  const refreshRunningJobs = async () => {
    try {
      // Find jobs in running state
      const runningJobIds = jobs
        .filter(job => job.state === LroJobState.RUNNING || job.state === LroJobState.QUEUED || job.state === LroJobState.VALIDATING || job.state === LroJobState.START)
        .map(job => job.id)
        .filter((id): id is number => id !== null);
      
      // Only make API call if there are running jobs
      if (runningJobIds.length > 0) {
        const updatedJobs = await getMultipleLroJobStatus(runningJobIds);
        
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
    const intervalId = setInterval(() => {
      refreshRunningJobs();
    }, 30000);

    return () => clearInterval(intervalId);
  }, []);

  const handleOpenTerminal = (job: LroJob) => {
    setSelectedJob(job);
    setIsModalVisible(true);
  };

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

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 80,
      sorter: (a: LroJob, b: LroJob) => a.id - b.id,
    },
    {
      title: 'Job Type',
      dataIndex: 'jobType',
      key: 'jobType',
      width: 180,
      sorter: (a: LroJob, b: LroJob) => a.jobType.localeCompare(b.jobType),
    },
    {
      title: 'Status',
      dataIndex: 'state',
      key: 'state',
      width: 120,
      render: (state: LroJobState) => getStateTag(state),
      sorter: (a: LroJob, b: LroJob) => a.state.localeCompare(b.state),
    },
    {
      title: 'Created At',
      dataIndex: 'timeCreated',
      key: 'timeCreated',
      width: 180,
      // Format the date to a more readable format in Month/Day/Year Hour:Minute
      render: (date: string) => new Date(date).toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      }),
      sorter: (a: LroJob, b: LroJob) => new Date(a.timeCreated).getTime() - new Date(b.timeCreated).getTime(),
      defaultSortOrder: 'descend',
    },
    {
      title: 'Total Time',
      dataIndex: 'totalTime',
      key: 'totalTime',
      width: 120,
      render: (time: number) => time ? `${time} s` : 'N/A',
      sorter: (a: LroJob, b: LroJob) => (a.totalTime || 0) - (b.totalTime || 0),
    },
    {
      title: 'Actions',
      key: 'actions',
      width: 100,
      render: (_: any, record: LroJob) => (
        <Space>
          <Tooltip title="Open in Terminal">
            <Button
              type="primary"
              shape="circle"
              icon={
                record.state === LroJobState.RUNNING ? <LoadingOutlined /> : <PlayCircleOutlined />
              }
              size="small"
              onClick={() => handleOpenTerminal(record)}
              disabled={record.state === LroJobState.RUNNING}
            />
          </Tooltip>
        </Space>
      ),
    },
  ];

  return (
    <>
      <StyledCard>
        <Table
          dataSource={jobs}
          columns={columns}
          rowKey="id"
          loading={loading}
          pagination={{ pageSize: 10 }}
          scroll={{ x: 1000 }}
          sortDirections={['ascend', 'descend']}
        />
      </StyledCard>

      {selectedJob && (
        <LroJobTerminalModal
          job={selectedJob}
          visible={isModalVisible}
          onClose={() => {
            setIsModalVisible(false);
            setSelectedJob(null);
          }}
        />
      )}
    </>
  );
};
