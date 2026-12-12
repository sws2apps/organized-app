import { IconLock } from '@components/icons';
import { AssignmentCode } from '@definition/assignment';
import { useAppTranslation } from '@hooks/index';
import { AYFChairmanSelectorProps } from './index.types';
import PersonSelector from '@features/meetings/person_selector';

const AYFChairmanSelector = ({
  week,
  auxClass,
  showIcon,
  flex,
}: AYFChairmanSelectorProps) => {
  const { t } = useAppTranslation();

  return (
    <PersonSelector
      week={week}
      label={auxClass ? t('tr_auxClassCounselor') : t('tr_chairman')}
      type={
        auxClass
          ? AssignmentCode.MM_AuxiliaryCounselor
          : AssignmentCode.MM_Chairman
      }
      assignment={auxClass ? 'MM_Chairman_B' : 'MM_Chairman_A'}
      showIcon={showIcon}
      flex={flex}
      readOnly
      showAssignmentsHistory={false}
      endIcon={<IconLock color="var(--accent-main)" />}
    />
  );
};

export default AYFChairmanSelector;
