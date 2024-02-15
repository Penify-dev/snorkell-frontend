import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { BaseCard } from '@app/components/common/BaseCard/BaseCard';
import { BaseChart } from '@app/components/common/charts/BaseChart';
import { useAppSelector } from '@app/hooks/reduxHooks';
import { themeObject } from '@app/styles/themes/themeVariables';
import { getGitAppUsageForRepository } from '@app/api/anayltics.api';
import { useLocation, useParams } from 'react-router-dom';

type ChartDataType = {
  data1: number[];
  data2: number[];
  xAxisData: string[];
};

export const GithubAppUsageChart: React.FC = () => {
  const { t } = useTranslation();
  const theme = useAppSelector((state) => state.theme.theme);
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
  }, [currentRepo, id, orgName, repoName]);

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

  return (
    <BaseCard padding="0 0 1.875rem" title={`${t('charts.barLabel')} of ${currentRepo}`} loading={isLoading}>
      <BaseChart option={option} />
    </BaseCard>
  );
};
