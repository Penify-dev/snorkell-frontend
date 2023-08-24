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
              Snorkell.ai: The Ultimate AI-Powered Coding Assistant
            </a>{' '}
            <BaseButton
              type="primary"
              size="small"
              href="vscode:extension/snorkell.snorkell"
              style={{ display: 'inline-block' }}
            >
              Install
            </BaseButton>
          </h1>
          <p>
            A VS Code extension that helps transforming complex code into plain English explanations. Enhance
            productivity, reduce debugging time, and improve collaboration. Effortlessly grasp code workflows and
            smoothly onboard new team members.
          </p>
          <h2 id="what-s-snorkell-ai-">What&#39;s Snorkell.ai?</h2>
          <p>
            Step into the future of coding with Snorkell.ai, your free AI-backed coding companion. Designed with
            state-of-the-art AI, Snorkell.ai offers real-time code explanation across 70+ languages, ensuring
            unparalleled efficiency and unmatched quality in your suggestions.
          </p>
          <p>
            Today&#39;s coding processes involve reading lot of complex code with overly tedious steps that takes hours
            to understand debug and endlessly browsing through StackOverflow, it can be draining. Thanks to the leaps in
            AI technology, Snorkell.ai is here to erase those pain points, bridging the gap between your vision and the
            actual code. With smooth integration into Visual Studio Code and a swift setup time of under 30 seconds,
            Snorkell.ai ensures you’re spending time innovating, not just coding.
          </p>
          <h2 id="snorkell-ai-s-offerings">Snorkell.ai&#39;s Offerings</h2>
          <ol>
            <li>
              Comprehensive language support: From Javascript, Python, and Typescript to C, C++, Ruby, and beyond.
            </li>
            <li>Lifetime access to endless single and multi-line code understanding.</li>
            <li>Continuous assistance.</li>
          </ol>
          <p>
            Be a part of the growing community of developers who have unlocked the potential of Snorkell.ai to
            streamline their coding process, uplift their code quality, reduce back-and-forths in code reviews, speed up
            new developer transitions, and maintain an uninterrupted coding rhythm. Keen on diving deeper? Navigate to
            our{' '}
            <a
              target="_blank"
              href="https://marketplace.visualstudio.com/items?itemName=Snorkell.snorkell"
              rel="noreferrer"
            >
              Vscode Extension
            </a>{' '}
            for more insights.
          </p>
        </div>
      )}
    </>
  );
};
