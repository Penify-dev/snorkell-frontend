import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { BaseCard } from '@app/components/common/BaseCard/BaseCard';
import { BaseChart } from '@app/components/common/charts/BaseChart';
import { useAppSelector } from '@app/hooks/reduxHooks';
import { themeObject } from '@app/styles/themes/themeVariables';
import { getUsage } from '@app/api/anayltics.api';

export const BarAnimationDelayChart: React.FC = () => {
  const { t } = useTranslation();
  const theme = useAppSelector((state) => state.theme.theme);

  const [data, setData] = useState<{ data1: number[]; data2: number[]; xAxisData: string[] }>({
    data1: [],
    data2: [],
    xAxisData: [],
  });

  useEffect(() => {
    const xAxisData: string[] = [];
    const data2: number[] = [];

    setTimeout(async () => {
      // for (let i = 0; i < 100; i++) {
      //   xAxisData.push(`A${i}`);
      //   data1.push((Math.sin(i / 5) * (i / 5 - 10) + i / 6) * 5);
      //   // data2.push((Math.cos(i / 5) * (i / 5 - 10) + i / 6) * 5);
      // }
      const data = await getUsage();
      const xAxisData = Object.keys(data);
      const data1 = Object.values(data).map((item) => parseInt(item));

      setData({ data2, data1, xAxisData });
    }, 200);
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
      name: t('charts.count'),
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
    <BaseCard padding="0 0 1.875rem" title={t('charts.barLabel')}>
      <BaseChart option={option} />
    </BaseCard>
  );
};
