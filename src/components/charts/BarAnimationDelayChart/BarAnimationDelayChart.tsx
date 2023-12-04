import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { BaseCard } from '@app/components/common/BaseCard/BaseCard';
import { BaseChart } from '@app/components/common/charts/BaseChart';
import { useAppSelector } from '@app/hooks/reduxHooks';
import { themeObject } from '@app/styles/themes/themeVariables';
import { getUsage } from '@app/api/anayltics.api';
import { BaseButton } from '@app/components/common/BaseButton/BaseButton';
import { DashboardInfo01 } from '@app/components/dashboard-info/dashboard-info-01';
import { DashboardInfo02 } from '@app/components/dashboard-info/dashboard-info-02';

type BarAnimationDelayChartProps = {
  priority: string;
};

export const BarAnimationDelayChart: React.FC<BarAnimationDelayChartProps> = ({ priority }) => {
  const { t } = useTranslation();
  const theme = useAppSelector((state) => state.theme.theme);

  const [data, setData] = useState<{ data1: number[]; data2: number[]; xAxisData: string[] }>({
    data1: [],
    data2: [],
    xAxisData: [],
  });

  useEffect(() => {
    const fetchData = async () => {
      const data2: number[] = [];
      const data = await getUsage();
      const xAxisData = Object.keys(data);
      const data1 = Object.values(data);

      setData({ data2, data1, xAxisData });
    };

    fetchData();
  }, []);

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

  if (priority === 'doc-gen-dashboard') {
    /* add usage analytics for github doc generator! */
    return <DashboardInfo01 />;
  } else {
    return data.xAxisData.length > 0 ? (
      <BaseCard padding="0 0 1.875rem" title={t('charts.barLabel')}>
        <BaseChart option={option} />
      </BaseCard>
    ) : (
      <DashboardInfo02 />
    );
  }
};
