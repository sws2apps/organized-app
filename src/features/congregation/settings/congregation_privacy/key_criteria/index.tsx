import { Stack } from '@mui/material';
import { useAppTranslation } from '@hooks/index';
import { KeyCriteriaProps } from './index.types';
import Criteria from '@features/app_start/vip/congregation_create/congregation_master_key/criteria';

const KeyCriteria = ({ criteria, lengthLabel }: KeyCriteriaProps) => {
  const { t } = useAppTranslation();

  return (
    <Stack spacing="4px" sx={{ padding: '8px 0px 0px 16px' }}>
      <Criteria criteria={lengthLabel} passed={criteria.length} />
      <Criteria
        criteria={t('tr_encryptionCodeNoticeNumber')}
        passed={criteria.number}
      />
      <Criteria
        criteria={t('tr_encryptionCodeNoticeLowerCase')}
        passed={criteria.lowerCase}
      />
      <Criteria
        criteria={t('tr_encryptionCodeNoticeUpperCase')}
        passed={criteria.upperCase}
      />
      <Criteria
        criteria={t('tr_encryptionCodeNoticeSpecialSymbol')}
        passed={criteria.specialSymbol}
      />
      <Criteria
        criteria={t('tr_encryptionCodeNoticeMatch')}
        passed={criteria.match}
      />
    </Stack>
  );
};

export default KeyCriteria;
