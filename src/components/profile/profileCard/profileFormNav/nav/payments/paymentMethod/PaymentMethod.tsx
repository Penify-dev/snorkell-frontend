import { getPaymentCards } from '@app/api/paymentCards.api';
import { BaseRow } from '@app/components/common/BaseRow/BaseRow';
import { BaseCol } from '@app/components/common/BaseCol/BaseCol';
import { BaseForm } from '@app/components/common/forms/BaseForm/BaseForm';
import { useAppSelector } from '@app/hooks/reduxHooks';
import { useResponsive } from '@app/hooks/useResponsive';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { BaseSpin } from '@app/components/common/BaseSpin/BaseSpin';
import { BaseCard } from '@app/components/common/BaseCard/BaseCard';
import Title from 'antd/lib/typography/Title';
import { BaseButton } from '@app/components/common/BaseButton/BaseButton';

export const PaymentMethod = () => {
  const { t } = useTranslation();
  const id = useAppSelector((state) => state.user?.user?.id);
  const { isTablet } = useResponsive();

  const [loading, setLoading] = useState(false);

  // if plan is subscribed, change the active state
  const [subscribedPlan, setSubscribedPlan] = useState('');

  const paymentBtnRef = useRef<HTMLButtonElement>(null);
  const [btnMargin, setBtnMargin] = useState('auto');

  useEffect(() => {
    if (id) {
      setLoading(true);
      getPaymentCards(id).finally(() => setLoading(false));

      // set the selected plan after successful subscribing to an active plan
      setSubscribedPlan('freemium');
    }
  }, [id]);

  useEffect(() => {
    // if paymentBtn moves to next line, center it
    // else adjust it at the end of the row
    const updateMargin = () => {
      if (paymentBtnRef.current) {
        setBtnMargin(paymentBtnRef.current.offsetTop > 90 ? 'auto' : '0px');
      }
    };

    // update margin for first time
    updateMargin();

    // update margin at every window resize
    window.addEventListener('resize', updateMargin);

    return () => window.removeEventListener('resize', updateMargin);
  }, []);

  // constant function declared for changing the price id for stripe payment
  const selectPlanBtnAction = (priceID: string) => {
    if (id) {
      window.open(
        ` https://production-gateway.snorkell.ai/api/create-checkout-session?product_price_id=${priceID}&auth=${id}`,
        '_blank',
        'noopener,noreferrer',
      );
    }
  };

  const content = (
    <BaseRow gutter={[32, 32]}>
      <BaseCol span={24}>
        <BaseForm.Title>{t('Subscriptions')}</BaseForm.Title>
      </BaseCol>

      <BaseCol span={24}>
        <BaseSpin spinning={loading}>
          <BaseRow gutter={[24, 24]} className="payment">
            <BaseCol span={24} md={12} xxl={8}>
              <BaseCard className="freemium-plan">
                <div className="">
                  <Title level={5}>Freemium</Title>
                  <div className="flex-center">
                    <div className="">
                      <Title level={2}>$0</Title>
                      <p>pay per month</p>
                    </div>

                    <BaseButton
                      ref={paymentBtnRef}
                      style={{ margin: `0px ${btnMargin}` }}
                      // sets the active plan color and border
                      className={subscribedPlan === 'freemium' ? 'active-plan' : ''}
                    >
                      {subscribedPlan === 'freemium' ? 'Active Plan' : 'Select Plan'}
                    </BaseButton>
                  </div>
                </div>

                <hr />

                <Title level={3}>Private Repository</Title>

                <ul>
                  <li>✔ 20 commits per account</li>
                </ul>

                <hr />

                <Title level={3}>Public Repository</Title>

                <ul>
                  <li>✔ unlimited commits</li>
                </ul>

                <hr />

                <ul>
                  <li>✔ 20 questions in vscode plugin/day</li>
                </ul>
              </BaseCard>
            </BaseCol>

            <BaseCol span={24} md={12} xxl={8}>
              <BaseCard className="basic-plan">
                <div className="">
                  <Title level={5}>Basic</Title>
                  <div className="flex-center">
                    <div className="">
                      <Title level={2}>$30</Title>
                      <p>pay per month</p>
                    </div>

                    <BaseButton
                      ref={paymentBtnRef}
                      style={{ margin: `0px ${btnMargin}` }}
                      // sets the active plan color and border
                      className={subscribedPlan === 'basic' ? 'active-plan' : ''}
                      // set the custom made price id for basic plan
                      onClick={() => selectPlanBtnAction('price_1OAEccSIC8vla0A6D6ni1AkM')}
                    >
                      {subscribedPlan === 'basic' ? 'Active' : 'Select Plan'}
                    </BaseButton>
                  </div>
                </div>

                <hr />

                <Title level={3}>Private Repository</Title>

                <ul>
                  <li>✔ unlimited commits per repository</li>
                  <li>✔ unlimited questions in vscode/day</li>
                </ul>

                <hr />

                <Title level={3}>Public Repository</Title>

                <ul>
                  <li>✔ unlimited commits</li>
                </ul>

                <hr />

                <ul>
                  <li>✔ 20 questions in vscode plugin/day</li>
                </ul>
              </BaseCard>
            </BaseCol>

            <BaseCol span={24} md={12} xxl={8}>
              <BaseCard className="pro-plan">
                <div className="">
                  <Title level={5}>PRO</Title>
                  <div className="flex-center">
                    <div className="">
                      <Title level={2}>$125</Title>
                      <p>pay per month</p>
                    </div>

                    <BaseButton
                      ref={paymentBtnRef}
                      style={{ margin: `0px ${btnMargin}` }}
                      // sets the active plan color and border
                      className={subscribedPlan === 'pro' ? 'active-plan' : ''}
                      // set the custom made price id for pro plan
                      onClick={() => selectPlanBtnAction('price_1OAEccSIC8vla0A6D6ni1AkM')}
                    >
                      {subscribedPlan === 'pro' ? 'Active' : 'Select Plan'}
                    </BaseButton>
                  </div>
                </div>

                <hr />

                <Title level={3}>Private Repository</Title>

                <ul>
                  <li>✔ unlimited commits per 5 repositories</li>
                  <li>✔ unlimited questions in vscode/day</li>
                </ul>

                <hr />

                <Title level={3}>Public Repository</Title>

                <ul>
                  <li>✔ unlimited commits</li>
                </ul>

                <hr />

                <ul>
                  <li>✔ 20 questions in vscode plugin/day</li>
                </ul>
              </BaseCard>
            </BaseCol>

            <BaseCol span={24} md={12} xxl={8}>
              <BaseCard className="enterprise-plan">
                <Title level={5}>Enterprise</Title>
                <p>Contact us for details</p>
              </BaseCard>
            </BaseCol>
          </BaseRow>
        </BaseSpin>
      </BaseCol>
    </BaseRow>
  );

  return isTablet ? content : <BaseCard>{content}</BaseCard>;
};
