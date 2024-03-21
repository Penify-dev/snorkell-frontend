import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { BaseChart } from '@app/components/common/charts/BaseChart';
import { useLocation, useParams } from 'react-router-dom';
import { getGitAppUsageForRepository } from '@app/api/analytics.api';
import { useTheme } from 'styled-components';
import { ChartCard } from './DashboardChart.Styles';

export const DashboardChart: React.FC = () => {
  const { t } = useTranslation();
  const theme = useTheme();

  const { repoName, orgName } = useParams();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const id: number = parseInt(queryParams.get('id') as string);

  const currentRepo = repoName?.replace(':', '');

  const [data, setData] = useState<{ data1: number[]; data2: number[]; xAxisData: string[] }>({
    data1: [],
    data2: [],
    xAxisData: [],
  });

  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    getGitAppUsageForRepository(id, orgName || '', repoName || '')
      .then((resp) => {
        if (!resp) {
          setData({ data1: Object.values({ NO_DATA: 1 }), data2: [], xAxisData: Object.keys({ NO_DATA: 1 }) });
        } else {
          setData({ data1: Object.values(resp), data2: [], xAxisData: Object.keys(resp) });
        }
      })
      .catch((err) => {
        console.error('Failed to get chart details: ', err);
        setData({ xAxisData: Object.keys({ NO_DATA: 1 }), data1: Object.values({ NO_DATA: 1 }), data2: [] });
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [id, orgName, repoName]);

  const option = {
    legend: {
      data: [t('common.chartUsage')],
      left: 20,
      top: 0,
      textStyle: {
        color: theme.textMain,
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
      nameTextStyle: {
        padding: [0, -24],
        align: 'left',
      },
    },
    series: [
      {
        name: t('common.chartUsage'),
        type: 'bar',
        data: data.data1,
        color: theme.chartColor2,
        emphasis: {
          focus: 'series',
        },
        animationDelay: (idx: number) => idx * 10,
      },
    ],
    animationEasing: 'elasticOut',
  };
  return (
    <ChartCard title={`${t('common.docGenChartTitle')} of ${currentRepo}`} loading={isLoading}>
      <BaseChart option={option} />
    </ChartCard>
  );
};
