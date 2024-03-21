import { StyledFooter } from './Footer.styles';

const termsURL = `${import.meta.env.VITE_BASE_URL}/toc`;
const privacyURL = `${import.meta.env.VITE_BASE_URL}/privacy-policy`;
const pricingURL = `${import.meta.env.VITE_BASE_URL}/toc#fees-and-pricing`;
const refundURL = `${import.meta.env.VITE_BASE_URL}/refund-policy`;

type DashboardFooterProps = {
  placement: 'Personal Info' | 'Payment';
};

export const DashboardFooter: React.FC<DashboardFooterProps> = ({ placement }) => {
  if (placement === 'Personal Info') {
    return (
      <StyledFooter className="personal" style={{ textAlign: 'center' }}>
        <p>Copyright &copy; {new Date().getFullYear()} Property of Snorkell Associates and Co </p>|
        <a href={termsURL} target="_blank" rel="noopener noreferrer">
          Terms
        </a>
        |
        <a href={privacyURL} target="_blank" rel="noopener noreferrer">
          Privacy
        </a>
      </StyledFooter>
    );
  }

  if (placement === 'Payment') {
    return (
      <StyledFooter>
        <p>
          By proceeding, you agree to our{' '}
          <a href={termsURL} target="_blank" rel="noopener noreferrer">
            Terms of Service
          </a>
          {', '}
          <a href={pricingURL} target="_blank" rel="noopener noreferrer">
            Pricing Policy
          </a>
          {', '}
          <a href={refundURL} target="_blank" rel="noopener noreferrer">
            Refunds Policy
          </a>{' '}
          and acknowledge our{' '}
          <a href={privacyURL} target="_blank" rel="noopener noreferrer">
            Privacy Policy
          </a>
          .
        </p>
      </StyledFooter>
    );
  }
};
