import { Stack } from '@mui/material';
import {
  DoubleFieldContainer,
  PrimaryFieldContainer,
  SecondaryFieldContainer,
} from '../../../shared_styles';
import { AssignmentCode } from '@definition/assignment';
import { PartRowProps } from './index.types';
import { useAppTranslation, useBreakpoints } from '@hooks/index';
import usePartRow from './usePartRow';
import Divider from '@components/divider';
import MeetingPart from '@features/meetings/meeting_part';
import PersonComponent from '@features/meetings/weekly_schedules/person_component';
import Typography from '@components/typography';
import PartTiming from '../../../part_timing';

const PartRow = (props: PartRowProps) => {
  const { t } = useAppTranslation();

  const { laptopUp } = useBreakpoints();

  const { showAuxClass, studentField, ayfType, isChairmanPart, showAssistant } =
    usePartRow(props);

  let mainHallLabel = t('tr_student');
  if (ayfType === AssignmentCode.MM_Discussion) mainHallLabel = t('tr_brother');
  if (isChairmanPart) mainHallLabel = t('tr_chairman');

  return (
    <DoubleFieldContainer sx={{ flexDirection: laptopUp ? 'row' : 'column' }}>
      <PrimaryFieldContainer>
        {props.timings?.[props.type.toString()] && (
          <PartTiming time={props.timings[props.type.toString()]} />
        )}

        <MeetingPart
          week={props.week}
          type={props.type}
          color="var(--apply-yourself-to-the-field-ministry)"
          dataView={props.dataView}
        />
      </PrimaryFieldContainer>
      <SecondaryFieldContainer sx={{ maxWidth: laptopUp ? '360px' : '100%' }}>
        <Stack spacing="8px" divider={<Divider color="var(--grey-200)" />}>
          <Stack spacing="4px">
            {showAuxClass && ayfType !== AssignmentCode.MM_Discussion && (
              <Typography
                className="body-small-semibold"
                sx={{
                  color: 'var(--grey-350)',
                }}
              >
                {t('tr_mainHall')}
              </Typography>
            )}

            <Stack>
              <PersonComponent
                label={`${mainHallLabel}:`}
                week={props.week}
                assignment={studentField.main_hall.student}
                dataView={props.dataView}
              />

              {showAssistant && (
                <PersonComponent
                  label={`${t('tr_assistant')}:`}
                  week={props.week}
                  assignment={studentField.main_hall.assistant}
                  dataView={props.dataView}
                />
              )}
            </Stack>
          </Stack>

          {showAuxClass && (
            <Stack spacing="4px">
              {ayfType !== AssignmentCode.MM_Discussion && (
                <Typography
                  className="body-small-semibold"
                  sx={{
                    color: 'var(--grey-350)',
                  }}
                >
                  {t('tr_auxClassroom')}
                </Typography>
              )}

              <Stack>
                <PersonComponent
                  label={`${isChairmanPart ? t('tr_auxClassCounselor') : t('tr_student')}:`}
                  week={props.week}
                  assignment={studentField.aux_class.student}
                  dataView={props.dataView}
                />

                {showAssistant && (
                  <PersonComponent
                    label={`${t('tr_assistant')}:`}
                    week={props.week}
                    assignment={studentField.aux_class.assistant}
                    dataView={props.dataView}
                  />
                )}
              </Stack>
            </Stack>
          )}
        </Stack>
      </SecondaryFieldContainer>
    </DoubleFieldContainer>
  );
};

export default PartRow;
