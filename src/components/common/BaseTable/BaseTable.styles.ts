import styled from 'styled-components';
import { Table as AntTable } from 'antd';

/**
 * A dark-themed, neumorphic-styled table. 
 * We remove (or override) extra borders from AntD's "bordered" prop to prevent
 * double edges, and we lighten the highlight shadows so the table isn't glaring.
 */
export const Table = styled(AntTable)`
  /* If you don't want the border from "bordered" prop, disable it forcibly */
  border: none !important;

  /* Rounded corners + dark gradient background for a subtle effect */
  border-radius: 16px;
  background: linear-gradient(145deg, #2a2a2a, #303030);

  /* Soft outward shadows for a lightly raised feel on a dark background */
  box-shadow:
    8px 8px 15px rgba(0, 0, 0, 0.5),
    -8px -8px 15px rgba(255, 255, 255, 0.03);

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
    border: none;
    border-radius: 16px; /* Ensures corners are consistently rounded */
    background: transparent; /* Let the parent's gradient show through */
    overflow: hidden;
  }

  /* 
    The actual table element inside .ant-table-container 
    Overriding borders to avoid double edges 
  */
  table {
    border: none !important;
  }

  .ant-table-content {
    border: none !important;
  }

  /* 
    ------------------------------------------------------
    TABLE HEADER (thead)
    ------------------------------------------------------
  */
  .ant-table-thead > tr > th {
    border: none; /* remove bottom border if using 'bordered' prop */
    background-color: #2e2e2e; /* distinct dark shade for header cells */
    color: #ccc; /* lighter text color for contrast */
    text-transform: uppercase;
    font-weight: 600;
  }

  /* 
    ------------------------------------------------------
    TABLE BODY (tbody)
    ------------------------------------------------------
  */
  .ant-table-tbody > tr > td {
    background-color: transparent; 
    border: none; /* remove bottom border lines */
    color: black; 
  }

  /* 
    Row hover: a subtle highlight 
    so there's feedback without strong lines 
  */
  .ant-table-tbody > tr:hover > td {
    background: rgba(255, 255, 255, 0.05);
  }

  /* 
    ------------------------------------------------------
    PAGINATION / FOOTER / ETC.
    ------------------------------------------------------
    You can style the pagination if you want it dark too:
  
    .ant-table-pagination {
      .ant-pagination-item {
        background-color: #2e2e2e;
        border: none;

        a {
          color: #ccc;
        }
        &:hover a {
          color: #fff;
        }
      }
      .ant-pagination-item-active {
        background-color: #444;
      }
      // etc...
    }
  */

  /* If you still see any double borders in specific scenarios, 
     forcibly remove them with !important. 
     For instance: 
     .ant-table-bordered & {
       .ant-table-tbody > tr > td,
       .ant-table-thead > tr > th {
         border: none !important;
       }
     }
  */
`;
