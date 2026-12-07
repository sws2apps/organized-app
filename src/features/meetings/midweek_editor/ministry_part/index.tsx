import { useAppTranslation, useBreakpoints } from '@hooks/index';
import { AssignmentCode } from '@definition/assignment';
import {
  DoubleFieldContainer,
  PrimaryFieldContainer,
  SecondaryFieldContainer,
} from '@features/meetings/shared_styles';
import {
  ClassAssignmentContainer,
  PersonDoubleContainer,
} from '../index.styles';
import { MinistryPartProps } from './index.types';
import useMinistryPart from './useMinistryPart';
import MeetingPart from '@features/meetings/meeting_part';
import Tooltip from '@components/tooltip';
import Typography from '@components/typography';
import PersonSelector from '@features/meetings/person_selector';
import AYFChairmanSelector from '@features/meetings/ayf_chairman_selector';

const MinistryPart = (props: MinistryPartProps) => {
  const { t } = useAppTranslation();

  const { laptopUp } = useBreakpoints();

  const { selectedWeek, isEdit } = props;

  const {
    type,
    assignmentType,
    isChairmanPart,
    doublePerson,
    showAssistant,
    assignmentName,
    dataView,
  } = useMinistryPart(props);

  return (
    <DoubleFieldContainer sx={{ flexDirection: laptopUp ? 'row' : 'column' }}>
      <PrimaryFieldContainer>
        <MeetingPart
          week={selectedWeek}
          type={type}
          color="var(--apply-yourself-to-the-field-ministry)"
          dataView={dataView}
        />
      </PrimaryFieldContainer>
      <SecondaryFieldContainer sx={{ maxWidth: laptopUp ? '360px' : '100%' }}>
        <ClassAssignmentContainer>
          {assignmentType !== AssignmentCode.MM_Discussion && doublePerson && (
            <Typography
              className="body-small-semibold"
              sx={{
                color: 'var(--grey-350)',
              }}
            >
              {t('tr_mainHall')}
            </Typography>
          )}

          <PersonDoubleContainer>
            {isChairmanPart ? (
              <AYFChairmanSelector key={selectedWeek} week={selectedWeek} />
            ) : (
              <Tooltip
                title={t('tr_notEditableInEditPartsMode')}
                show={isEdit}
                followCursor
              >
                <PersonSelector
                  key={selectedWeek}
                  week={selectedWeek}
                  label={
                    assignmentType === AssignmentCode.MM_Discussion
                      ? t('tr_brother')
                      : t('tr_student')
                  }
                  type={assignmentType}
                  assignment={assignmentName.main_hall.student}
                  readOnly={isEdit}
                />
              </Tooltip>
            )}

            {showAssistant && (
              <Tooltip
                title={t('tr_notEditableInEditPartsMode')}
                show={isEdit}
                followCursor
              >
                <PersonSelector
                  key={selectedWeek}
                  week={selectedWeek}
                  label={t('tr_assistant')}
                  type={assignmentType}
                  assignment={assignmentName.main_hall.assistant}
                  readOnly={isEdit}
                />
              </Tooltip>
            )}
          </PersonDoubleContainer>
        </ClassAssignmentContainer>

        {doublePerson && (
          <ClassAssignmentContainer>
            <Typography
              className="body-small-semibold"
              sx={{
                color: 'var(--grey-350)',
              }}
            >
              {t('tr_auxClass')}
            </Typography>
            <PersonDoubleContainer>
              {isChairmanPart ? (
                <AYFChairmanSelector
                  key={selectedWeek}
                  week={selectedWeek}
                  auxClass
                />
              ) : (
                <Tooltip
                  title={t('tr_notEditableInEditPartsMode')}
                  show={isEdit}
                  followCursor
                >
                  <PersonSelector
                    key={selectedWeek}
                    week={selectedWeek}
                    label={t('tr_student')}
                    type={assignmentType}
                    assignment={assignmentName.aux_class_1.student}
                    readOnly={isEdit}
                  />
                </Tooltip>
              )}

              {showAssistant && (
                <Tooltip
                  title={t('tr_notEditableInEditPartsMode')}
                  show={isEdit}
                  followCursor
                >
                  <PersonSelector
                    key={selectedWeek}
                    week={selectedWeek}
                    label={t('tr_assistant')}
                    type={assignmentType}
                    assignment={assignmentName.aux_class_1.assistant}
                    readOnly={isEdit}
                  />
                </Tooltip>
              )}
            </PersonDoubleContainer>
          </ClassAssignmentContainer>
        )}
      </SecondaryFieldContainer>
    </DoubleFieldContainer>
  );
};

export default MinistryPart;
