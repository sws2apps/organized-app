import { useState } from 'react';
import { useAtom, useAtomValue } from 'jotai';
import { MasterKeyChangeType } from './index.types';
import { displaySnackNotification } from '@services/states/app';
import { getMessageByCode } from '@services/i18n/translation';
import {
  apiGetCongregationMasterKey,
  apiSetCongregationMasterKey,
} from '@services/api/congregation';
import {
  congMasterKeyPendingState,
  congMasterKeyState,
} from '@states/settings';
import { decryptData, encryptData } from '@services/encryption';
import { dbAppSettingsUpdate } from '@services/dexie/settings';
import { MASTER_KEY_MIN_LENGTH } from '@constants/index';
import {
  encryptionKeyCriteria,
  encryptionKeyIsValid,
} from '@utils/encryption_key';

const useMasterKeyChange = (onClose: MasterKeyChangeType['onClose']) => {
  const localMasterKey = useAtomValue(congMasterKeyState);
  const [pending, setPending] = useAtom(congMasterKeyPendingState);

  const [isProcessing, setIsProcessing] = useState(false);
  const [currentMasterKey, setCurrentMasterKey] = useState('');
  const [newMasterKey, setNewMasterKey] = useState('');
  const [confirmMasterKey, setConfirmMasterKey] = useState('');

  const [isCurrentInvalid, setIsCurrentInvalid] = useState(false);

  const criteria = encryptionKeyCriteria(
    newMasterKey,
    confirmMasterKey,
    MASTER_KEY_MIN_LENGTH
  );

  const isSaveDisabled =
    isProcessing ||
    currentMasterKey.length === 0 ||
    !encryptionKeyIsValid(criteria);

  const handleCurrentMasterKeyChange = (value: string) => {
    setCurrentMasterKey(value);
    setIsCurrentInvalid(false);
  };

  const handleNewMasterKeyChange = (value: string) => setNewMasterKey(value);

  const handleConfirmMasterKeyChange = (value: string) =>
    setConfirmMasterKey(value);

  const handleChangeMasterKey = async () => {
    if (isSaveDisabled) return;

    if (currentMasterKey !== localMasterKey) {
      setIsCurrentInvalid(true);
      return;
    }

    try {
      setIsProcessing(true);

      const { status, message } = await apiGetCongregationMasterKey();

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
        pending.local === localMasterKey ? pending.remote : localMasterKey,
        'master_key'
      );

      const encryptedKey = encryptData(decryptionKey, confirmMasterKey);

      const setKeyFetch = await apiSetCongregationMasterKey(encryptedKey);

      if (setKeyFetch.status !== 200) {
        displaySnackNotification({
          header: getMessageByCode('error_app_generic-title'),
          message: getMessageByCode(setKeyFetch.data.message),
          severity: 'error',
        });

        return;
      }

      const saved = { local: localMasterKey, remote: confirmMasterKey };
      setPending(saved);

      await dbAppSettingsUpdate({
        'cong_settings.cong_master_key': confirmMasterKey,
      });

      setPending((prev) => (prev === saved ? { local: '', remote: '' } : prev));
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
    handleChangeMasterKey,
    currentMasterKey,
    handleCurrentMasterKeyChange,
    newMasterKey,
    handleNewMasterKeyChange,
    confirmMasterKey,
    handleConfirmMasterKeyChange,
  };
};

export default useMasterKeyChange;
