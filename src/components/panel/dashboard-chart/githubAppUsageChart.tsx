import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { PoweroffOutlined, SearchOutlined } from '@ant-design/icons';
import { BaseCard } from '@app/components/common/BaseCard/BaseCard';
import { BaseChart } from '@app/components/common/charts/BaseChart';
import { useAppSelector } from '@app/hooks/reduxHooks';
import { themeObject } from '@app/styles/themes/themeVariables';
import { getGitAppUsageForRepository, triggerDocStringForEntireRepository } from '@app/api/anayltics.api';
import { useLocation, useParams } from 'react-router-dom';
import Terminal, { ColorMode, TerminalOutput } from 'react-terminal-ui';
import * as S from './githubAppUsageChart.styles';

import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import { BaseSpace } from '@app/components/common/BaseSpace/BaseSpace';

type ChartDataType = {
  data1: number[];
  data2: number[];
  xAxisData: string[];
};

export const GithubAppUsageChart: React.FC = () => {
  const { t } = useTranslation();
  const theme = useAppSelector((state) => state.theme.theme);
  const [loadings, setLoadings] = useState<boolean[]>([]);
  const { repoName, orgName } = useParams();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const id: number = parseInt(queryParams.get('id') as string);

  const currentRepo = repoName?.replace(':', '');

  const [data, setData] = useState<ChartDataType>({
    data1: [],
    data2: [],
    xAxisData: [],
  });

  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchData = async () => {
      let repoData = await getGitAppUsageForRepository(id, orgName || '', repoName || '');
      if (!repoData) {
        return;
        repoData = {
          NO_DATA: 1,
        };
      }

      const data2: number[] = [];
      const xAxisData = Object.keys(repoData);
      const data1 = Object.values(repoData);
      setData({ data2, data1, xAxisData });
      setIsLoading(false);
    };

    fetchData();
  }, [currentRepo]);

  const option = {
    legend: {
      data: [t('charts.usage')],
      left: 20,
      top: 0,
      textStyle: {
        color: themeObject[theme].textMain,
      },
    },
    grid: {
      left: 20,
      right: 20,
      bottom: 0,
      top: 70,
      containLabel: true,
    },
    tooltip: {},
    xAxis: {
      data: data.xAxisData,
      splitLine: {
        show: false,
      },
    },
    yAxis: {
      // name: t('charts.count'),
      nameTextStyle: {
        padding: [0, -24],
        align: 'left',
      },
    },
    series: [
      {
        name: t('charts.usage'),
        type: 'bar',
        data: data.data1,
        color: themeObject[theme].chartColor2,
        emphasis: {
          focus: 'series',
        },
        animationDelay: (idx: number) => idx * 10,
      },
    ],
    animationEasing: 'elasticOut',
  };
  let timeout: ReturnType<typeof setTimeout> | null = null;

  const enterLoading = (index: number) => {
    setLoadings((loadings) => {
      const newLoadings = [...loadings];
      newLoadings[index] = true;
      return newLoadings;
    });
    timeout = setInterval(() => {
      setLoadings((loadings) => {
        const newLoadings = [...loadings];
        newLoadings[index] = false;
        return newLoadings;
      });
    }, 6000);
  };

  const triggerDocstringGeneration = async () => {
    await triggerDocStringForEntireRepository(id, orgName || '', repoName || '');
  };

  const [terminalLineData, setTerminalLineData] = useState(['Welcome to Snorkell!']);

  return (
    <>
      <div className="container">
        <S.RepoName>
          <a href={`https://github.com/${orgName}/${repoName}`} target={'_blank'} rel="noreferrer">
            {orgName}/{repoName}
          </a>
        </S.RepoName>
      </div>
      <hr></hr>
      <br></br>
      <BaseSpace>
        <span style={{ fontSize: '1.1rem' }}>Want to generate Documentation for the entire Repository? </span>
        <BaseButton
          type="primary"
          icon={<PoweroffOutlined />}
          loading={loadings[1]}
          onClick={() => triggerDocstringGeneration(1)}
        >
          Click Here!
        </BaseButton>
      </BaseSpace>
      <br></br>
      <br></br>
      <div className="container">
        <Terminal
          name="Documentation Logs"
          height="400px"
          colorMode={ColorMode.Dark}
          onInput={(terminalInput) => console.log(`New terminal input received: '${terminalInput}'`)}
        >
          {terminalLineData.map((line, index) => (
            <TerminalOutput key={index}>{line}</TerminalOutput>
          ))}
        </Terminal>
      </div>
      {data.xAxisData.length > 0 ? (
        <BaseCard padding="0 0 1.875rem" title={`${t('charts.barLabel')} of ${currentRepo}`} loading={isLoading}>
          <BaseChart option={option} />
        </BaseCard>
      ) : null}
    </>
  );
};
