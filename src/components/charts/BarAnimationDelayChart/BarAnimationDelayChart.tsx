import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { BaseCard } from '@app/components/common/BaseCard/BaseCard';
import { BaseChart } from '@app/components/common/charts/BaseChart';
import { useAppSelector } from '@app/hooks/reduxHooks';
import { themeObject } from '@app/styles/themes/themeVariables';
import { getUsage } from '@app/api/anayltics.api';
import { BaseButton } from '@app/components/common/BaseButton/BaseButton';

export const BarAnimationDelayChart: React.FC = () => {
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
  return (
    <>
      {data.xAxisData.length > 0 ? (
        <BaseCard padding="0 0 1.875rem" title={t('charts.barLabel')}>
          <BaseChart option={option} />
        </BaseCard>
      ) : (
        <div>
          <h1 id="snorkell-ai-the-ultimate-ai-powered-coding-assistant">
            <a
              target="_blank"
              href="https://marketplace.visualstudio.com/items?itemName=Snorkell.snorkell"
              rel="noreferrer"
            >
              Snorkell.ai: Automatic Documentation Generator
            </a>{' '}
          </h1>
          <p>Thank you for installing Snorkell.ai! We are excited to have you on board.</p>
          <h2 id="what-s-snorkell-ai-">What are the next steps?</h2>
          <p>
            a. In your Project Repository, you will find a pull request titled “[Snorkell.ai]: Setting up Automated
            AI-Driven Documentation for GitHub! ”.
          </p>
          <p>b. This pull request contains necessary changes to your repository to enable Snorkell.ai.</p>
          <p>c. Merge that Pull Request.</p>
          <p>
            d. Next time your code changes are merged to &quot;main/master&quot; branch, Snorkell will generate
            Documentation for your changes.
          </p>
          <h2 id="snorkell-ai-s-offerings">Snorkell.ai&#39;s Offerings</h2>
          <p>Comprehensive language support: From Javascript, Python, Typescript, Java and Kotlin.</p>
        </div>
      )}
    </>
  );
};
