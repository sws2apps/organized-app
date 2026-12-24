import { useState } from 'react';
import { useAtomValue } from 'jotai';
import { AccessCodeChangeType } from './index.types';
import { displaySnackNotification } from '@services/states/app';
import { getMessageByCode } from '@services/i18n/translation';
import {
  apiGetCongregationAccessCode,
  apiSetCongregationAccessCode,
} from '@services/api/congregation';
import { decryptData, encryptData } from '@services/encryption';
import { congAccessCodeState } from '@states/settings';
import { dbAppSettingsUpdate } from '@services/dexie/settings';
import { ACCESS_CODE_MIN_LENGTH } from '@constants/index';
import {
  encryptionKeyCriteria,
  encryptionKeyIsValid,
} from '@utils/encryption_key';

const useAccessCodeChange = (onClose: AccessCodeChangeType['onClose']) => {
  const localAccessCode = useAtomValue(congAccessCodeState);

  const [isProcessing, setIsProcessing] = useState(false);
  const [currentAccessCode, setCurrentAccessCode] = useState('');
  const [newAccessCode, setNewAccessCode] = useState('');
  const [confirmAccessCode, setConfirmAccessCode] = useState('');

  const [pendingAccessCode, setPendingAccessCode] = useState('');
  const [isCurrentInvalid, setIsCurrentInvalid] = useState(false);

  const criteria = encryptionKeyCriteria(
    newAccessCode,
    confirmAccessCode,
    ACCESS_CODE_MIN_LENGTH
  );

  const isSaveDisabled =
    isProcessing ||
    currentAccessCode.length === 0 ||
    !encryptionKeyIsValid(criteria);

  const handleCurrentAccessCodeChange = (value: string) => {
    setCurrentAccessCode(value);
    setIsCurrentInvalid(false);
  };

  const handleNewAccessCodeChange = (value: string) => setNewAccessCode(value);

  const handleConfirmAccessCodeChange = (value: string) =>
    setConfirmAccessCode(value);

  const handleChangeAccessCode = async () => {
    if (isSaveDisabled) return;

    if (currentAccessCode !== localAccessCode) {
      setIsCurrentInvalid(true);
      return;
    }

    try {
      setIsProcessing(true);

      // already set if only the local save failed last time
      if (pendingAccessCode !== confirmAccessCode) {
        const { status, message } = await apiGetCongregationAccessCode();

        if (status !== 200) {
          displaySnackNotification({
            header: getMessageByCode('error_app_generic-title'),
            message: getMessageByCode(message),
            severity: 'error',
          });

          return;
        }

        const decryptionKey = decryptData(
          message,
          pendingAccessCode || localAccessCode,
          'access_code'
        );

        const encryptedKey = encryptData(decryptionKey, confirmAccessCode);

        const setCodeFetch = await apiSetCongregationAccessCode(encryptedKey);

        if (setCodeFetch.status !== 200) {
          displaySnackNotification({
            header: getMessageByCode('error_app_generic-title'),
            message: getMessageByCode(setCodeFetch.data.message),
            severity: 'error',
          });

          return;
        }

        setPendingAccessCode(confirmAccessCode);
      }

      await dbAppSettingsUpdate({
        'cong_settings.cong_access_code': confirmAccessCode,
      });

      onClose?.();
    } catch (error) {
      console.error(error);

      displaySnackNotification({
        header: getMessageByCode('error_app_generic-title'),
        message: getMessageByCode(error.message),
        severity: 'error',
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return {
    isProcessing,
    isSaveDisabled,
    isCurrentInvalid,
    criteria,
    handleChangeAccessCode,
    currentAccessCode,
    handleCurrentAccessCodeChange,
    newAccessCode,
    handleNewAccessCodeChange,
    confirmAccessCode,
    handleConfirmAccessCodeChange,
  };
};

export default useAccessCodeChange;
