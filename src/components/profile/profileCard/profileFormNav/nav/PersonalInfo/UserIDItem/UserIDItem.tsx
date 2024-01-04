import { BaseButtonsForm } from '@app/components/common/forms/BaseButtonsForm/BaseButtonsForm';
import { BaseInput } from '@app/components/common/inputs/BaseInput/BaseInput';

export const UserIDItem: React.FC = () => {
  return (
    <BaseButtonsForm.Item name="id" label="User ID">
      <BaseInput disabled={true} />
    </BaseButtonsForm.Item>
  );
};
