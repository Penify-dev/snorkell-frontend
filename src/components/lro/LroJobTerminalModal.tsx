import React, { useEffect, useState } from 'react';
import { LroJob, LroJobState, getLroJobStatus } from '@app/api/lro.api';
import CustomTerminal, { MessageType, TerminalMessage } from '../dashboard/DashboardTerminal/CustomTerminal';
import { v4 as uuidv4 } from 'uuid';

interface LroJobTerminalModalProps {
  job: LroJob;
  visible: boolean;
  onClose: () => void;
}

export const LroJobTerminalModal: React.FC<LroJobTerminalModalProps> = ({ job, visible, onClose }) => {
  const [messages, setMessages] = useState<TerminalMessage[]>([]);
  const [currentJob, setCurrentJob] = useState<LroJob>(job);
  const [isProcessing, setIsProcessing] = useState(false);
  const [percentageCompleted, setPercentageCompleted] = useState(0);

  useEffect(() => {
    if (!visible) return;

    // Add initial job information to terminal
    const initialMessages: TerminalMessage[] = [
      {
        content: `Loading LRO job #${job.id} - ${job.jobType}`,
        type: MessageType.SYSTEM,
        timestamp: new Date(),
        id: uuidv4()
      },
      {
        content: `Organization: ${job.organizationName}`,
        type: MessageType.INFO,
        timestamp: new Date(),
        id: uuidv4()
      },
      {
        content: `Repository: ${job.repoName}`,
        type: MessageType.INFO,
        timestamp: new Date(),
        id: uuidv4()
      },
      {
        content: `Current state: ${job.state}`,
        type: MessageType.INFO,
        timestamp: new Date(),
        id: uuidv4()
      }
    ];

    if (job.message) {
      initialMessages.push({
        content: `Message: ${job.message}`,
        type: job.state === LroJobState.FAILED || job.state === LroJobState.TIMEOUT 
          ? MessageType.ERROR 
          : MessageType.INFO,
        timestamp: new Date(),
        id: uuidv4()
      });
    }

    setMessages(initialMessages);
    
    /**
     * Reopens a job if necessary and updates the UI accordingly.
     *
     * This function attempts to reopen a job and handles any errors that occur during the process. It updates the state to reflect the processing status and appends messages to the message list with details about the operation's success or failure.
     *
     * @async
     * @function
     * @returns {Promise<void>}
     */
    const reopenJobIfNeeded = async () => {
      try {
        setIsProcessing(true);
        
        // const response = await reopenLroJob(job.id!);
        
        setMessages(prev => [
          ...prev,
          {
            content: `Reopening job: ${response.message || 'Job reopened successfully'}`,
            type: MessageType.SYSTEM,
            timestamp: new Date(),
            id: uuidv4()
          }
        ]);
        
        // Start polling for job status
        pollJobStatus();
      } catch (error) {
        console.error('Failed to reopen job:', error);
        
        setMessages(prev => [
          ...prev,
          {
            content: `Failed to reopen job: ${(error as Error).message || 'Unknown error'}`,
            type: MessageType.ERROR,
            timestamp: new Date(),
            id: uuidv4()
          }
        ]);
        
        setIsProcessing(false);
      }
    };

    reopenJobIfNeeded();
    
    return () => {
      setIsProcessing(false);
      setPercentageCompleted(0);
    };
  }, [job, visible]);

  const pollJobStatus = async () => {
    if (!job.id) return;
    
    try {
      const updatedJob = await getLroJobStatus(job.id);
      setCurrentJob(updatedJob);
      
      const progressMap: Record<LroJobState, number> = {
        [LroJobState.START]: 5,
        [LroJobState.VALIDATING]: 20,
        [LroJobState.QUEUED]: 30,
        [LroJobState.RUNNING]: 50,
        [LroJobState.COMPLETE]: 100,
        [LroJobState.FAILED]: 0,
        [LroJobState.CANCELLED]: 0,
        [LroJobState.TIMEOUT]: 0,
      };
      
      setPercentageCompleted(progressMap[updatedJob.state] || 0);
      
      if (updatedJob.state !== job.state) {
        setMessages(prev => [
          ...prev,
          {
            content: `Job state changed to: ${updatedJob.state}`,
            type: updatedJob.state === LroJobState.FAILED || updatedJob.state === LroJobState.TIMEOUT 
              ? MessageType.ERROR 
              : updatedJob.state === LroJobState.COMPLETE 
                ? MessageType.SUCCESS 
                : MessageType.INFO,
            timestamp: new Date(),
            id: uuidv4()
          }
        ]);
      }
      
      if (updatedJob.message && updatedJob.message !== job.message) {
        setMessages(prev => [
          ...prev,
          {
            content: updatedJob.message!,
            type: updatedJob.state === LroJobState.FAILED || updatedJob.state === LroJobState.TIMEOUT 
              ? MessageType.ERROR 
              : updatedJob.state === LroJobState.COMPLETE 
                ? MessageType.SUCCESS 
                : MessageType.INFO,
            timestamp: new Date(),
            id: uuidv4()
          }
        ]);
      }
      
      if ([LroJobState.RUNNING, LroJobState.QUEUED, LroJobState.VALIDATING].includes(updatedJob.state)) {
        // For running states, add animated dots message
        setMessages(prev => [
          ...prev.filter(msg => !msg.content.match(/^\.+$/)), // Remove previous dots
          {
            content: '.',
            type: MessageType.SYSTEM,
            timestamp: new Date(),
            id: uuidv4()
          }
        ]);
        
        // Continue polling
        setTimeout(pollJobStatus, 3000);
      } else {
        // Job finished
        if (updatedJob.state === LroJobState.COMPLETE) {
          setMessages(prev => [
            ...prev,
            {
              content: 'Job completed successfully',
              type: MessageType.SUCCESS,
              timestamp: new Date(),
              id: uuidv4()
            }
          ]);
        }
        
        setIsProcessing(false);
      }
    } catch (error) {
      console.error('Failed to poll job status:', error);
      setMessages(prev => [
        ...prev,
        {
          content: `Error polling job status: ${(error as Error).message || 'Unknown error'}`,
          type: MessageType.ERROR,
          timestamp: new Date(),
          id: uuidv4()
        }
      ]);
      setIsProcessing(false);
    }
  };

  const handleTerminate = async () => {
    try {
      setMessages(prev => [
        ...prev,
        {
          content: 'Attempting to terminate job...',
          type: MessageType.WARNING,
          timestamp: new Date(),
          id: uuidv4()
        }
      ]);
      
      // Call an API to cancel the job (you need to implement this)
      // const response = await cancelLroJob(job.id!);
      
      setMessages(prev => [
        ...prev,
        {
          content: 'Job termination requested. It may take a moment to complete.',
          type: MessageType.SYSTEM,
          timestamp: new Date(),
          id: uuidv4()
        }
      ]);
      
      setIsProcessing(false);
    } catch (error) {
      setMessages(prev => [
        ...prev,
        {
          content: `Failed to terminate job: ${(error as Error).message || 'Unknown error'}`,
          type: MessageType.ERROR,
          timestamp: new Date(),
          id: uuidv4()
        }
      ]);
    }
  };

  return (
    <CustomTerminal
      messages={messages}
      title={`Job #${job.id}: ${job.jobType}`}
      onClear={() => setMessages([])}
      isModal={true}
      visible={visible}
      onClose={onClose}
      onTerminate={handleTerminate}
      isProcessing={isProcessing}
      percentageCompleted={percentageCompleted}
    />
  );
};
