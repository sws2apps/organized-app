import { useEffect, useMemo, useState } from 'react';
import { useAtomValue } from 'jotai';
import { UpdateSpec } from 'dexie';
import { useAppTranslation } from '@hooks/index';
import { monthNamesState } from '@states/app';
import { schedulesState } from '@states/schedules';
import {
  hour24FormatState,
  midweekMeetingTimeState,
  settingsState,
  userDataViewState,
  weekendMeetingTimeState,
} from '@states/settings';
import {
  MeetingDayTimeOverrideType,
  SchedWeekType,
} from '@definition/schedules';
import {
  schedulesGetDayTimeOverride,
  schedulesResolveMeetingDate,
} from '@services/app/schedules';
import { dbSchedUpdate } from '@services/dexie/schedules';
import { generateWeekday } from '@services/i18n/translation';
import { addDays, formatDate, generateDateFromTime } from '@utils/date';
import { DayTimeOverrideProps } from './index.types';

const useDayTimeOverride = ({
  open,
  onClose,
  meeting,
  week,
}: DayTimeOverrideProps) => {
  const { t } = useAppTranslation();

  const settings = useAtomValue(settingsState);
  const dataView = useAtomValue(userDataViewState);
  const schedules = useAtomValue(schedulesState);
  const hour24 = useAtomValue(hour24FormatState);
  const monthNames = useAtomValue(monthNamesState);
  const midweekTime = useAtomValue(midweekMeetingTimeState);
  const weekendTime = useAtomValue(weekendMeetingTimeState);

  const schedule = useMemo(() => {
    return schedules.find((record) => record.weekOf === week);
  }, [schedules, week]);

  const override = useMemo(() => {
    if (!schedule) return;

    return schedulesGetDayTimeOverride({ schedule, meeting, dataView });
  }, [schedule, meeting, dataView]);

  const usualWeekday = useMemo(() => {
    if (!schedule) return 0;

    const withoutOverride: SchedWeekType = structuredClone(schedule);
    withoutOverride[`${meeting}_meeting`].day_time_override = [];

    const date = schedulesResolveMeetingDate({
      settings,
      schedule: withoutOverride,
      meeting,
      dataView,
    });

    return (date.getDay() + 6) % 7;
  }, [schedule, settings, meeting, dataView]);

  const usualTime = meeting === 'midweek' ? midweekTime : weekendTime;

  const days = useMemo(() => {
    const weekdays = generateWeekday();

    return weekdays.map((weekday, index) => {
      const date = addDays(week, index);

      return {
        value: index,
        label: `${weekday}, ${t('tr_longDateNoYearLocale', {
          date: date.getDate(),
          month: monthNames[date.getMonth()],
        })}`,
      };
    });
  }, [week, monthNames, t]);

  const usualLabel = useMemo(() => {
    const time = formatDate(
      generateDateFromTime(usualTime),
      hour24 ? 'HH:mm' : 'h:mm a'
    );

    return t('tr_usualDayTime', {
      day: days[usualWeekday]?.label ?? '',
      time,
    });
  }, [usualTime, hour24, days, usualWeekday, t]);

  const [weekday, setWeekday] = useState(usualWeekday);
  const [time, setTime] = useState<Date | null>(null);

  const saveOverride = async (value: number | null, timeValue: string) => {
    const records: MeetingDayTimeOverrideType[] = structuredClone(
      schedule?.[`${meeting}_meeting`].day_time_override ?? []
    );

    const current = records.find((record) => record.type === dataView);
    const updatedAt = new Date().toISOString();

    if (current) {
      current.weekday = value;
      current.time = timeValue;
      current.updatedAt = updatedAt;
    } else {
      records.push({
        type: dataView,
        weekday: value,
        time: timeValue,
        updatedAt,
      });
    }

    await dbSchedUpdate(week, {
      [`${meeting}_meeting.day_time_override`]: records,
    } as unknown as UpdateSpec<SchedWeekType>);
  };

  const handleTimeChange = (value: Date | null) => {
    // a partly cleared picker emits an invalid date: keep the last valid time
    if (!value || Number.isNaN(value.getTime())) return;

    setTime(value);
  };

  const handleSave = async () => {
    const timeValue = time ? formatDate(time, 'HH:mm') : usualTime;
    const isUsual = weekday === usualWeekday && timeValue === usualTime;

    await saveOverride(isUsual ? null : weekday, isUsual ? '' : timeValue);

    onClose();
  };

  const handleReset = async () => {
    await saveOverride(null, '');

    onClose();
  };

  const overrideWeekday = override?.weekday;
  const overrideTime = override?.time;

  useEffect(() => {
    if (!open) return;

    setWeekday(overrideWeekday ?? usualWeekday);
    setTime(generateDateFromTime(overrideTime ?? usualTime));
  }, [open, overrideWeekday, overrideTime, usualWeekday, usualTime]);

  return {
    days,
    weekday,
    setWeekday,
    time,
    handleTimeChange,
    hour24,
    usualLabel,
    isOverridden: !!override,
    handleSave,
    handleReset,
  };
};

export default useDayTimeOverride;
