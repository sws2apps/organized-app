import { Box } from '@mui/material';
import { IconTimeChange } from '@components/icons';
import Badge from '@components/badge';
import { useAppTranslation } from '@hooks/index';
import { WeekTypeSelectorType } from './index.types';
import useWeekTypeSelector from './useWeekTypeSelector';
import DayTimeOverride from './day_time_override';
import MenuItem from '@components/menuitem';
import MenuSubHeader from '@components/menu_sub_header';
import Select from '@components/select';
import Typography from '@components/typography';

const DAY_TIME_ACTION = 'day_time';

const WeekTypeSelector = (props: WeekTypeSelectorType) => {
  const { t } = useAppTranslation();

  const {
    weekType,
    options,
    handleWeekTypeChange,
    options_partial,
    dayTimeLabel,
    dayTimeOpen,
    handleOpenDayTime,
    handleCloseDayTime,
  } = useWeekTypeSelector(props);

  const weekTypeName = [...options, ...options_partial].find(
    (record) => record.id === weekType
  )?.week_type_name;

  return (
    <>
      <Select
        label={t('tr_weekType')}
        fullWidth={false}
        sx={{ width: '100%', flex: 1 }}
        menuMaxHeight="calc(100% - 96px)"
        value={weekType}
        renderValue={() => (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Typography>{weekTypeName}</Typography>
            {dayTimeLabel && (
              <Badge
                text={dayTimeLabel}
                color="accent"
                size="small"
                filled={false}
                className="label-small-regular"
                icon={<IconTimeChange />}
              />
            )}
          </Box>
        )}
        onChange={(e) => {
          if (e.target.value === DAY_TIME_ACTION) {
            handleOpenDayTime();
            return;
          }

          void handleWeekTypeChange(Number(e.target.value));
        }}
      >
        {options.map((weekType) => (
          <MenuItem key={weekType.id} value={weekType.id}>
            <Typography>{weekType.week_type_name}</Typography>
          </MenuItem>
        ))}

        {options_partial.length > 0 && (
          <MenuSubHeader>{t('tr_meetingPortion')}</MenuSubHeader>
        )}

        {options_partial.length > 0 &&
          options_partial.map((weekType) => (
            <MenuItem key={weekType.id} value={weekType.id}>
              <Typography>{weekType.week_type_name}</Typography>
            </MenuItem>
          ))}

        <MenuItem value={DAY_TIME_ACTION}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <IconTimeChange color="var(--accent-main)" width={20} height={20} />
            <Typography color="var(--accent-main)">
              {t('tr_changeDayTime')}
            </Typography>
          </Box>
        </MenuItem>
      </Select>

      {dayTimeOpen && (
        <DayTimeOverride
          open={dayTimeOpen}
          onClose={handleCloseDayTime}
          meeting={props.meeting}
          week={props.week}
        />
      )}
    </>
  );
};

export default WeekTypeSelector;
