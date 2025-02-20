import styled from 'styled-components';
import { Table as AntTable } from 'antd';

/**
 * A dark-themed, neumorphic-styled table. 
 * We remove (or override) extra borders from AntD's "bordered" prop to prevent
 * double edges, and we lighten the highlight shadows so the table isn't glaring.
 */
export const Table = styled(AntTable)`
  /* If you don't want the border from "bordered" prop, disable it forcibly */

  /* Rounded corners + dark gradient background for a subtle effect */
  border-radius: 16px;
  background: linear-gradient(145deg, #343434, #3a3a3a);

  /* Soft outward shadows for a lightly raised feel on a dark background */
  box-shadow:
    6px 6px 12px rgba(0, 0, 0, 0.3),
    -6px -6px 12px rgba(255, 255, 255, 0.05);

  transition: transform 0.3s ease, box-shadow 0.3s ease;

  &:hover {
    transform: translateY(-3px);
    box-shadow:
      12px 12px 25px rgba(0, 0, 0, 0.5),
      -12px -12px 25px rgba(255, 255, 255, 0.05);
  }
    

  /* 
    ------------------------------------------------------
    ANT TABLE NESTED WRAPPER RULES
    ------------------------------------------------------
  */

  /* Remove default AntD container border for "bordered" tables */
  .ant-table-container {
    border-radius: 16px; /* Ensures corners are consistently rounded */
    background: transparent; /* Let the parent's gradient show through */
    overflow: hidden;
  }
  
  .ant-table-bordered {
    border: 2px solid #2e2e2e; /* Remove the default border */
    border-radius: 15px; /* Ensure corners are consistently rounded */
    }

  /* 
    ------------------------------------------------------
    TABLE HEADER (thead)
    ------------------------------------------------------
  */
  .ant-table-thead > tr > th {
    background-color: #232322; /* distinct dark shade for header cells */
    color: #ccc; /* lighter text color for contrast */
    text-transform: uppercase;
    font-weight: 600;
    text-align: center;
  }
  /* 
    ------------------------------------------------------
    TABLE BODY (tbody)
    ------------------------------------------------------
  */
  .ant-table-tbody > tr > td {
    background-color: transparent; 
    border: none; /* remove bottom border lines */
    color: #ccc; 
  }
  
  /* 
    ------------------------------------------------------
    for the last column only in body
    ------------------------------------------------------
  */
  .ant-table-tbody > tr > td:last-child {
    /* Remove special background styling */
  }

  /* 
    Row hover: a subtle highlight 
    so there's feedback without strong lines 
  */
  .ant-table-tbody > tr:hover > td {
    background: rgba(255, 255, 255, 0.05);
  }

  
  
`;
