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
        <p>&copy; {new Date().getFullYear()} Snorkell</p>|
        <a href={termsURL} target="_blank" rel="noopener noreferrer">Terms</a>|
        <a href={privacyURL} target="_blank" rel="noopener noreferrer">Privacy</a>
      </StyledFooter>
    );
  }

  if (placement === 'Payment') {
    return (
      <StyledFooter>
        <p>
          By proceeding, you agree to our{' '}
          <a href={termsURL} target="_blank" rel="noopener noreferrer">Terms</a>,{' '}
          <a href={pricingURL} target="_blank" rel="noopener noreferrer">Pricing</a>,{' '}
          <a href={refundURL} target="_blank" rel="noopener noreferrer">Refunds</a>{' '}
          and{' '}
          <a href={privacyURL} target="_blank" rel="noopener noreferrer">Privacy</a>{' '}
          policies.
        </p>
      </StyledFooter>
    );
  }
};
