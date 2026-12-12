import { Stack } from '@mui/material';
import { useAppTranslation } from '@hooks/index';
import { DayTimeOverrideProps } from './index.types';
import useDayTimeOverride from './useDayTimeOverride';
import Button from '@components/button';
import Dialog from '@components/dialog';
import DialogActions from '@components/dialog_actions';
import MenuItem from '@components/menuitem';
import Select from '@components/select';
import TimePicker from '@components/time_picker';
import Typography from '@components/typography';

const DayTimeOverride = (props: DayTimeOverrideProps) => {
  const { t } = useAppTranslation();

  const {
    days,
    weekday,
    setWeekday,
    time,
    handleTimeChange,
    hour24,
    usualLabel,
    isOverridden,
    handleSave,
    handleReset,
  } = useDayTimeOverride(props);

  return (
    <Dialog
      open={props.open}
      onClose={props.onClose}
      title={t('tr_changeDayTime')}
      description={t('tr_changeDayTimeDesc')}
    >
      <Stack spacing="16px" sx={{ width: '100%' }}>
        <Select
          label={t('tr_meetingDay')}
          value={weekday}
          onChange={(e) => setWeekday(Number(e.target.value))}
        >
          {days.map((day) => (
            <MenuItem key={day.value} value={day.value}>
              <Typography>{day.label}</Typography>
            </MenuItem>
          ))}
        </Select>

        <TimePicker
          label={t('tr_timerLabelTime')}
          ampm={!hour24}
          value={time}
          onChange={handleTimeChange}
        />

        <Typography className="body-small-regular" color="var(--grey-400)">
          {usualLabel}
        </Typography>
      </Stack>

      <DialogActions>
        {isOverridden && (
          <Button variant="secondary" onClick={handleReset}>
            {t('tr_resetToUsual')}
          </Button>
        )}
        <Button variant="secondary" onClick={props.onClose}>
          {t('tr_cancel')}
        </Button>
        <Button variant="main" onClick={handleSave}>
          {t('tr_save')}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DayTimeOverride;
