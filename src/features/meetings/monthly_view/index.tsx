import { Box } from '@mui/material';
import useAppTranslation from '@hooks/useAppTranslation';
import { Button, MenuItem, Select, Typography } from '@components/index';
import WeekBadge from './week_badge';
import AYFChairmanSelector from '@features/meetings/ayf_chairman_selector';
import PersonSelector from '../person_selector';
import { AssignmentCode } from '@definition/assignment';
import Divider from '@components/divider';
import {
  IconCustom,
  IconLivingPart,
  IconLock,
  IconMinistryPart,
  IconTreasuresPart,
} from '@components/icons';
import MeetingSection from '../meeting_section';
import useMonthlyView from './useMonthlyView';
import WeekHoverBox from './week_hoverbox';
import {
  StyledMonthlyViewColumn,
  StyledMonthlyViewRow,
  StyledMonthlyViewTitleBox,
} from './index.styled';
import EmptyAssignment from './empty_assignment';
import AddCustomModalWindow from './add_custom_modal_window';

const MonthlyView = () => {
  const {
    selectedWeeks,
    getWeekLocale,
    currentYear,
    selectedMonth,
    monthName,
    thisYearMonths,
    setSelectedMonth,
    classCount,
    showDoublePerson,
    openTGW,
    openAYF,
    openLC,
    handleToggleTGW,
    handleToggleAYF,
    handleToggleLC,
    ayfParts1,
    ayfParts2,
    ayfParts3,
    ayfParts4,
    ayfCount,
    showAYFParts1Assistant,
    isChairmanAYFParts1,
    isChairmanAYFParts2,
    isChairmanAYFParts3,
    isChairmanAYFParts4,
    showAYFParts2Assistant,
    showAYFParts3Assistant,
    showAYFParts4Assistant,
    showAYFParts1DoublePerson,
    showAYFParts2DoublePerson,
    showAYFParts3DoublePerson,
    showAYFParts4DoublePerson,
    lcNoAssignParts1,
    lcNoAssignParts2,
    hasCustomPart,
    customPartEnabled,
    lcCount,
    setOpenAddCustomModalWindow,
    openAddCustomModalWindow,
    setAddCustomModalWindowWeek,
    addCustomModalWindowWeek,
    handleAddCustomLCPart,
    openingPrayerLinked,
    closingPrayerLinked,
  } = useMonthlyView();

  const { t } = useAppTranslation();

  return (
    <>
      <Box
        sx={{
          padding: '16px',
          gap: '12px',
          display: 'flex',
          flexDirection: 'column',
          border: '1px solid var(--accent-300)',
          borderRadius: 'var(--radius-xl)',
          backgroundColor: 'var(--white)',
        }}
      >
        {/* --------------------------- MonhlyView Header -------------------------- */}
        <StyledMonthlyViewRow
          sx={{
            alignItems: 'center',
          }}
        >
          <Select
            label={t('tr_month')}
            sx={{
              maxWidth: '196px',
            }}
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value as string)}
          >
            {thisYearMonths?.map((month) => {
              return (
                <MenuItem value={month.value} key={month.value}>
                  {`${month.label} ${currentYear}`}
                </MenuItem>
              );
            })}
          </Select>
          {selectedWeeks.map((value, index) => {
            return (
              <WeekBadge
                key={index}
                week={value}
                text={getWeekLocale(new Date(value).getDate(), monthName)}
              />
            );
          })}
        </StyledMonthlyViewRow>
        {/* -------------------------------- Chairman -------------------------------- */}
        <StyledMonthlyViewRow>
          <StyledMonthlyViewTitleBox>
            <Typography
              className="h4"
              sx={{
                color: 'var(--black)',
                width: `${196}px`,
              }}
            >
              {t('tr_chairman')}
            </Typography>
          </StyledMonthlyViewTitleBox>
          {selectedWeeks.map((value, index) => {
            return (
              <PersonSelector
                key={`main-hall-chairman-${index}`}
                week={value}
                showIcon={false}
                flex={false}
                label={t('tr_chairman')}
                type={AssignmentCode.MM_Chairman}
                assignment="MM_Chairman_A"
                readOnly={false}
              />
            );
          })}
        </StyledMonthlyViewRow>
        <Divider color="var(--grey-200)" />
        {classCount === 2 && (
          <>
            <StyledMonthlyViewRow>
              <StyledMonthlyViewTitleBox>
                <Typography
                  className="h4"
                  sx={{
                    color: 'var(--black)',
                    width: `${196}px`,
                  }}
                >
                  {t('tr_auxClassCounselor')}
                </Typography>
              </StyledMonthlyViewTitleBox>
              {selectedWeeks.map((value, index) => {
                return showDoublePerson[index] ? (
                  <PersonSelector
                    key={`aux-classroom-counselor-${index}`}
                    week={value}
                    showIcon={false}
                    flex={false}
                    label={t('tr_chairman')}
                    type={AssignmentCode.MM_AuxiliaryCounselor}
                    assignment="MM_Chairman_B"
                    readOnly={false}
                  />
                ) : (
                  <Box
                    key={index}
                    sx={{
                      flex: 1,
                    }}
                  ></Box>
                );
              })}
            </StyledMonthlyViewRow>
            <Divider color="var(--grey-200)" />
          </>
        )}
        {/* ----------------------------- Opening prayer ----------------------------- */}
        <StyledMonthlyViewRow>
          <StyledMonthlyViewTitleBox>
            <Typography
              className="h4"
              sx={{
                color: 'var(--black)',
                width: `${196}px`,
              }}
            >
              {t('tr_openingPrayer')}
            </Typography>
          </StyledMonthlyViewTitleBox>
          {selectedWeeks.map((value, index) => {
            return (
              <PersonSelector
                key={`opening-prayer-${index}`}
                week={value}
                showIcon={false}
                flex={false}
                label={t('tr_prayer')}
                type={AssignmentCode.MM_Prayer}
                assignment={
                  openingPrayerLinked === ''
                    ? 'MM_OpeningPrayer'
                    : openingPrayerLinked
                }
                readOnly={openingPrayerLinked !== ''}
                showAssignmentsHistory={openingPrayerLinked === ''}
                endIcon={
                  openingPrayerLinked !== '' && (
                    <IconLock color="var(--accent-350)" />
                  )
                }
                selectorBoxSx={{
                  pointerEvents: openingPrayerLinked !== '' && 'none',
                }}
              />
            );
          })}
        </StyledMonthlyViewRow>

        {/* ------------------------ Treasures from God’s Word ----------------------- */}
        <MeetingSection
          part={t('tr_treasuresPart')}
          color="var(--treasures-from-gods-word)"
          icon={<IconTreasuresPart color="var(--always-white)" />}
          expanded={openTGW}
          onToggle={handleToggleTGW}
        >
          {/* --- tgw_talk --- */}
          <>
            <StyledMonthlyViewRow>
              <StyledMonthlyViewTitleBox>
                <Typography
                  className="h4"
                  sx={{
                    color: 'var(--text-treasures-from-gods-word)',
                    width: `${196}px`,
                  }}
                >
                  {t('tr_tgwTalk')}
                </Typography>
              </StyledMonthlyViewTitleBox>
              {selectedWeeks.map((value, index) => {
                return (
                  <WeekHoverBox
                    type={'tgw_talk'}
                    week={value}
                    key={`tgw-talk-${index}`}
                  >
                    <PersonSelector
                      week={value}
                      showIcon={false}
                      flex={false}
                      label={t('tr_conductor')}
                      type={AssignmentCode.MM_TGWTalk}
                      assignment="MM_TGWTalk"
                      readOnly={false}
                    />
                  </WeekHoverBox>
                );
              })}
            </StyledMonthlyViewRow>
            <Divider color="var(--grey-200)" />
          </>
          {/* --- tgw_gems --- */}
          <>
            <StyledMonthlyViewRow>
              <StyledMonthlyViewTitleBox>
                <Typography
                  className="h4"
                  sx={{
                    color: 'var(--text-treasures-from-gods-word)',
                    width: `${196}px`,
                  }}
                >
                  {t('tr_tgwGems')}
                </Typography>
              </StyledMonthlyViewTitleBox>
              {selectedWeeks.map((value, index) => {
                return (
                  <WeekHoverBox
                    type={'tgw_gems'}
                    week={value}
                    key={`tgw-gems-${index}`}
                  >
                    <PersonSelector
                      week={value}
                      showIcon={false}
                      flex={false}
                      label={t('tr_conductor')}
                      type={AssignmentCode.MM_TGWGems}
                      assignment="MM_TGWGems"
                      readOnly={false}
                    />
                  </WeekHoverBox>
                );
              })}
            </StyledMonthlyViewRow>
            <Divider color="var(--grey-200)" />
          </>
          {/* --- tgw_bible_reading --- */}
          <>
            {classCount == 2 && (
              <StyledMonthlyViewRow>
                <Box
                  sx={{
                    width: '196px',
                  }}
                ></Box>
                <Typography
                  className="body-small-semibold"
                  sx={{
                    color: 'var(--grey-350)',
                  }}
                >
                  {t('tr_mainHall')}
                </Typography>
              </StyledMonthlyViewRow>
            )}
            <StyledMonthlyViewRow>
              <StyledMonthlyViewTitleBox>
                <Typography
                  className="h4"
                  sx={{
                    color: 'var(--text-treasures-from-gods-word)',
                    width: `${196}px`,
                  }}
                >
                  {t('tr_bibleReading')}
                </Typography>
              </StyledMonthlyViewTitleBox>
              {selectedWeeks.map((value, index) => {
                return (
                  <WeekHoverBox
                    week={value}
                    type="tgw_bible_reading"
                    key={`main-hall-reader-${index}`}
                  >
                    <PersonSelector
                      week={value}
                      showIcon={false}
                      flex={false}
                      label={t('tr_student')}
                      type={AssignmentCode.MM_BibleReading}
                      assignment="MM_TGWBibleReading_A"
                      readOnly={false}
                    />
                  </WeekHoverBox>
                );
              })}
            </StyledMonthlyViewRow>
            {classCount === 2 && (
              <>
                <StyledMonthlyViewRow>
                  <Box
                    sx={{
                      width: '196px',
                    }}
                  ></Box>
                  <Typography
                    className="body-small-semibold"
                    sx={{
                      color: 'var(--grey-350)',
                    }}
                  >
                    {t('tr_auxClassroom')}
                  </Typography>
                </StyledMonthlyViewRow>
                <StyledMonthlyViewRow>
                  <Box
                    sx={{
                      width: '196px',
                    }}
                  ></Box>
                  {selectedWeeks.map((value, index) => {
                    return showDoublePerson[index] ? (
                      <WeekHoverBox
                        week={value}
                        type="tgw_bible_reading"
                        key={`aux-classroom-reader-${index}`}
                      >
                        <PersonSelector
                          week={value}
                          label={t('tr_student')}
                          showIcon={false}
                          flex={false}
                          type={AssignmentCode.MM_BibleReading}
                          assignment="MM_TGWBibleReading_B"
                          readOnly={false}
                        />
                      </WeekHoverBox>
                    ) : (
                      <Box
                        key={index}
                        sx={{
                          flex: 1,
                        }}
                      />
                    );
                  })}
                </StyledMonthlyViewRow>
              </>
            )}
          </>
        </MeetingSection>
        {/* ------------------ Apply yourself to the field ministry ------------------ */}
        <MeetingSection
          part={t('tr_applyFieldMinistryPart')}
          color="var(--apply-yourself-to-the-field-ministry)"
          icon={<IconMinistryPart color="var(--always-white)" />}
          expanded={openAYF}
          onToggle={handleToggleAYF}
        >
          {/* --- ayf_part1 --- */}
          <>
            {classCount == 2 && (
              <StyledMonthlyViewRow>
                <Box
                  sx={{
                    width: '196px',
                  }}
                ></Box>
                <Typography
                  className="body-small-semibold"
                  sx={{
                    color: 'var(--grey-350)',
                  }}
                >
                  {t('tr_mainHall')}
                </Typography>
              </StyledMonthlyViewRow>
            )}
            <StyledMonthlyViewRow>
              <StyledMonthlyViewTitleBox>
                <Typography
                  className="h4"
                  sx={{
                    color: 'var(--apply-yourself-to-the-field-ministry)',
                    width: '196px',
                  }}
                >
                  {t('tr_ayfAssignment', { assignmentNumber: '1' })}
                </Typography>
              </StyledMonthlyViewTitleBox>
              {selectedWeeks.map((value, index) => {
                return (
                  <WeekHoverBox
                    week={value}
                    type="ayf_part1"
                    key={`ayf-part1-${index}`}
                  >
                    <StyledMonthlyViewColumn sx={{ flex: 1 }}>
                      {isChairmanAYFParts1[index] ? (
                        <AYFChairmanSelector
                          week={value}
                          showIcon={false}
                          flex={false}
                        />
                      ) : (
                        <PersonSelector
                          week={value}
                          showIcon={false}
                          flex={false}
                          label={
                            ayfParts1[index] === AssignmentCode.MM_Discussion
                              ? t('tr_brother')
                              : t('tr_student')
                          }
                          type={ayfParts1[index]}
                          assignment="MM_AYFPart1_Student_A"
                          readOnly={false}
                        />
                      )}
                      {showAYFParts1Assistant[index] ? (
                        <PersonSelector
                          week={value}
                          showIcon={false}
                          flex={false}
                          label={t('tr_assistant')}
                          type={ayfParts1[index]}
                          assignment="MM_AYFPart1_Assistant_A"
                          readOnly={false}
                        />
                      ) : (
                        <Box
                          sx={{
                            height: 44,
                          }}
                        />
                      )}
                    </StyledMonthlyViewColumn>
                  </WeekHoverBox>
                );
              })}
            </StyledMonthlyViewRow>
            {classCount === 2 && (
              <>
                <StyledMonthlyViewRow>
                  <Box
                    sx={{
                      width: '196px',
                    }}
                  ></Box>
                  <Typography
                    className="body-small-semibold"
                    sx={{
                      color: 'var(--grey-350)',
                    }}
                  >
                    {t('tr_auxClassroom')}
                  </Typography>
                </StyledMonthlyViewRow>
                <StyledMonthlyViewRow>
                  <Box
                    sx={{
                      width: '196px',
                    }}
                  />
                  {selectedWeeks.map((value, index) => {
                    return (
                      showAYFParts1DoublePerson && (
                        <StyledMonthlyViewColumn
                          sx={{ flex: 1 }}
                          key={`ayf-part1-aux-classroom-${index}`}
                        >
                          {isChairmanAYFParts1[index] ? (
                            <AYFChairmanSelector
                              week={value}
                              showIcon={false}
                              flex={false}
                              auxClass
                            />
                          ) : (
                            <PersonSelector
                              week={value}
                              label={t('tr_student')}
                              type={ayfParts1[index]}
                              showIcon={false}
                              flex={false}
                              assignment="MM_AYFPart1_Student_B"
                              readOnly={false}
                            />
                          )}
                          {showAYFParts1Assistant[index] ? (
                            <PersonSelector
                              week={value}
                              label={t('tr_assistant')}
                              type={ayfParts1[index]}
                              showIcon={false}
                              flex={false}
                              assignment="MM_AYFPart1_Assistant_B"
                              readOnly={false}
                            />
                          ) : (
                            <Box
                              sx={{
                                height: 44,
                              }}
                            />
                          )}
                        </StyledMonthlyViewColumn>
                      )
                    );
                  })}
                </StyledMonthlyViewRow>
              </>
            )}
            <Divider color="var(--grey-200)" />
          </>
          {/* --- ayf_part2 --- */}
          <>
            {classCount == 2 && (
              <StyledMonthlyViewRow>
                <Box
                  sx={{
                    width: '196px',
                  }}
                ></Box>
                <Typography
                  className="body-small-semibold"
                  sx={{
                    color: 'var(--grey-350)',
                  }}
                >
                  {t('tr_mainHall')}
                </Typography>
              </StyledMonthlyViewRow>
            )}
            <StyledMonthlyViewRow>
              <StyledMonthlyViewTitleBox>
                <Typography
                  className="h4"
                  sx={{
                    color: 'var(--apply-yourself-to-the-field-ministry)',
                    width: '196px',
                  }}
                >
                  {t('tr_ayfAssignment', { assignmentNumber: '2' })}
                </Typography>
              </StyledMonthlyViewTitleBox>
              {selectedWeeks.map((value, index) => {
                return ayfCount[index] > 1 ? (
                  <WeekHoverBox
                    week={value}
                    type="ayf_part2"
                    key={`ayf-part2-${index}`}
                  >
                    <StyledMonthlyViewColumn sx={{ flex: 1 }}>
                      {isChairmanAYFParts2[index] ? (
                        <AYFChairmanSelector
                          week={value}
                          showIcon={false}
                          flex={false}
                        />
                      ) : (
                        <PersonSelector
                          week={value}
                          label={
                            ayfParts2[index] === AssignmentCode.MM_Discussion
                              ? t('tr_brother')
                              : t('tr_student')
                          }
                          showIcon={false}
                          flex={false}
                          type={ayfParts2[index]}
                          assignment="MM_AYFPart2_Student_A"
                          readOnly={false}
                        />
                      )}
                      {showAYFParts2Assistant[index] ? (
                        <PersonSelector
                          week={value}
                          label={t('tr_assistant')}
                          showIcon={false}
                          flex={false}
                          type={ayfParts2[index]}
                          assignment="MM_AYFPart2_Assistant_A"
                          readOnly={false}
                        />
                      ) : (
                        <Box
                          sx={{
                            height: 44,
                          }}
                        />
                      )}
                    </StyledMonthlyViewColumn>
                  </WeekHoverBox>
                ) : (
                  <Box
                    key={index}
                    sx={{
                      flex: 1,
                    }}
                  />
                );
              })}
            </StyledMonthlyViewRow>
            {classCount === 2 && (
              <>
                <StyledMonthlyViewRow>
                  <Box
                    sx={{
                      width: '196px',
                    }}
                  ></Box>
                  <Typography
                    className="body-small-semibold"
                    sx={{
                      color: 'var(--grey-350)',
                    }}
                  >
                    {t('tr_auxClassroom')}
                  </Typography>
                </StyledMonthlyViewRow>
                <StyledMonthlyViewRow>
                  <Box
                    sx={{
                      width: '196px',
                    }}
                  />
                  {selectedWeeks.map((value, index) => {
                    return ayfCount[index] > 1 && showAYFParts2DoublePerson ? (
                      <StyledMonthlyViewColumn
                        sx={{ flex: 1 }}
                        key={`ayf-part2-aux-classroom-${index}`}
                      >
                        {isChairmanAYFParts2[index] ? (
                          <AYFChairmanSelector
                            week={value}
                            showIcon={false}
                            flex={false}
                            auxClass
                          />
                        ) : (
                          <PersonSelector
                            week={value}
                            label={t('tr_student')}
                            type={ayfParts2[index]}
                            showIcon={false}
                            flex={false}
                            assignment="MM_AYFPart2_Student_B"
                            readOnly={false}
                          />
                        )}
                        {showAYFParts2Assistant[index] ? (
                          <PersonSelector
                            week={value}
                            label={t('tr_assistant')}
                            type={ayfParts2[index]}
                            showIcon={false}
                            flex={false}
                            assignment="MM_AYFPart2_Assistant_B"
                            readOnly={false}
                          />
                        ) : (
                          <Box
                            sx={{
                              height: 44,
                            }}
                          />
                        )}
                      </StyledMonthlyViewColumn>
                    ) : (
                      <Box
                        key={index}
                        sx={{
                          flex: 1,
                        }}
                      />
                    );
                  })}
                </StyledMonthlyViewRow>
              </>
            )}
            <Divider color="var(--grey-200)" />
          </>
          {/* --- ayf_part3 --- */}
          <>
            {classCount == 2 && (
              <StyledMonthlyViewRow>
                <Box
                  sx={{
                    width: '196px',
                  }}
                ></Box>
                <Typography
                  className="body-small-semibold"
                  sx={{
                    color: 'var(--grey-350)',
                  }}
                >
                  {t('tr_mainHall')}
                </Typography>
              </StyledMonthlyViewRow>
            )}
            <StyledMonthlyViewRow>
              <StyledMonthlyViewTitleBox>
                <Typography
                  className="h4"
                  sx={{
                    color: 'var(--apply-yourself-to-the-field-ministry)',
                    width: '196px',
                  }}
                >
                  {t('tr_ayfAssignment', { assignmentNumber: '3' })}
                </Typography>
              </StyledMonthlyViewTitleBox>
              {selectedWeeks.map((value, index) => {
                return ayfCount[index] > 2 ? (
                  <WeekHoverBox
                    week={value}
                    type="ayf_part3"
                    key={`ayf-part3-${index}`}
                  >
                    <StyledMonthlyViewColumn sx={{ flex: 1 }}>
                      {isChairmanAYFParts3[index] ? (
                        <AYFChairmanSelector
                          week={value}
                          showIcon={false}
                          flex={false}
                        />
                      ) : (
                        <PersonSelector
                          week={value}
                          showIcon={false}
                          flex={false}
                          label={
                            ayfParts3[index] === AssignmentCode.MM_Discussion
                              ? t('tr_brother')
                              : t('tr_student')
                          }
                          type={ayfParts3[index]}
                          assignment="MM_AYFPart3_Student_A"
                          readOnly={false}
                        />
                      )}
                      {showAYFParts3Assistant[index] ? (
                        <PersonSelector
                          week={value}
                          showIcon={false}
                          flex={false}
                          label={t('tr_assistant')}
                          type={ayfParts3[index]}
                          assignment="MM_AYFPart3_Assistant_A"
                          readOnly={false}
                        />
                      ) : (
                        <Box
                          sx={{
                            height: 44,
                          }}
                        />
                      )}
                    </StyledMonthlyViewColumn>
                  </WeekHoverBox>
                ) : (
                  <Box
                    key={index}
                    sx={{
                      flex: 1,
                    }}
                  />
                );
              })}
            </StyledMonthlyViewRow>
            {classCount === 2 && (
              <>
                <StyledMonthlyViewRow>
                  <Box
                    sx={{
                      width: '196px',
                    }}
                  ></Box>
                  <Typography
                    className="body-small-semibold"
                    sx={{
                      color: 'var(--grey-350)',
                    }}
                  >
                    {t('tr_auxClassroom')}
                  </Typography>
                </StyledMonthlyViewRow>
                <StyledMonthlyViewRow>
                  <Box
                    sx={{
                      width: '196px',
                    }}
                  />
                  {selectedWeeks.map((value, index) => {
                    return ayfCount[index] > 2 && showAYFParts3DoublePerson ? (
                      <StyledMonthlyViewColumn
                        sx={{ flex: 1 }}
                        key={`ayf-part3-aux-classroom-${index}`}
                      >
                        {isChairmanAYFParts3[index] ? (
                          <AYFChairmanSelector
                            week={value}
                            showIcon={false}
                            flex={false}
                            auxClass
                          />
                        ) : (
                          <PersonSelector
                            week={value}
                            label={t('tr_student')}
                            showIcon={false}
                            flex={false}
                            type={ayfParts3[index]}
                            assignment="MM_AYFPart3_Student_B"
                            readOnly={false}
                          />
                        )}
                        {showAYFParts3Assistant[index] ? (
                          <PersonSelector
                            week={value}
                            showIcon={false}
                            flex={false}
                            label={t('tr_assistant')}
                            type={ayfParts3[index]}
                            assignment="MM_AYFPart3_Assistant_B"
                            readOnly={false}
                          />
                        ) : (
                          <Box
                            sx={{
                              height: 44,
                            }}
                          />
                        )}
                      </StyledMonthlyViewColumn>
                    ) : (
                      <Box
                        key={index}
                        sx={{
                          flex: 1,
                        }}
                      />
                    );
                  })}
                </StyledMonthlyViewRow>
              </>
            )}
            <Divider color="var(--grey-200)" />
          </>
          {/* --- ayf_part4 --- */}
          {ayfCount.some((ayfAssign) => ayfAssign > 3) && (
            <>
              {classCount == 2 && (
                <StyledMonthlyViewRow>
                  <Box
                    sx={{
                      width: '196px',
                    }}
                  ></Box>
                  <Typography
                    className="body-small-semibold"
                    sx={{
                      color: 'var(--grey-350)',
                    }}
                  >
                    {t('tr_mainHall')}
                  </Typography>
                </StyledMonthlyViewRow>
              )}
              <StyledMonthlyViewRow>
                <StyledMonthlyViewTitleBox>
                  <Typography
                    className="h4"
                    sx={{
                      color: 'var(--apply-yourself-to-the-field-ministry)',
                      width: '196px',
                    }}
                  >
                    {t('tr_ayfAssignment', { assignmentNumber: '4' })}
                  </Typography>
                </StyledMonthlyViewTitleBox>
                {selectedWeeks.map((value, index) => {
                  return ayfCount[index] > 3 ? (
                    <WeekHoverBox
                      type="ayf_part4"
                      week={value}
                      key={`ayf-part4-${index}`}
                    >
                      <StyledMonthlyViewColumn sx={{ flex: 1 }}>
                        {isChairmanAYFParts4[index] ? (
                          <AYFChairmanSelector
                            week={value}
                            showIcon={false}
                            flex={false}
                          />
                        ) : (
                          <PersonSelector
                            week={value}
                            showIcon={false}
                            flex={false}
                            label={
                              ayfParts4[index] === AssignmentCode.MM_Discussion
                                ? t('tr_brother')
                                : t('tr_student')
                            }
                            type={ayfParts4[index]}
                            assignment="MM_AYFPart4_Student_A"
                            readOnly={false}
                          />
                        )}
                        {showAYFParts4Assistant[index] ? (
                          <PersonSelector
                            week={value}
                            showIcon={false}
                            flex={false}
                            label={t('tr_assistant')}
                            type={ayfParts4[index]}
                            assignment="MM_AYFPart4_Assistant_A"
                            readOnly={false}
                          />
                        ) : (
                          <Box
                            sx={{
                              height: 44,
                            }}
                          />
                        )}
                      </StyledMonthlyViewColumn>
                    </WeekHoverBox>
                  ) : (
                    <Box
                      key={index}
                      sx={{
                        flex: 1,
                      }}
                    />
                  );
                })}
              </StyledMonthlyViewRow>
              {classCount === 2 && (
                <>
                  <StyledMonthlyViewRow>
                    <Box
                      sx={{
                        width: '196px',
                      }}
                    ></Box>
                    <Typography
                      className="body-small-semibold"
                      sx={{
                        color: 'var(--grey-350)',
                      }}
                    >
                      {t('tr_auxClassroom')}
                    </Typography>
                  </StyledMonthlyViewRow>
                  <StyledMonthlyViewRow>
                    <Box
                      sx={{
                        width: '196px',
                      }}
                    />
                    {selectedWeeks.map((value, index) => {
                      return ayfCount[index] > 3 &&
                        showAYFParts4DoublePerson ? (
                        <StyledMonthlyViewColumn
                          flex={1}
                          key={`ayf-part4-aux-classroom-${index}`}
                        >
                          {isChairmanAYFParts4[index] ? (
                            <AYFChairmanSelector
                              week={value}
                              showIcon={false}
                              flex={false}
                              auxClass
                            />
                          ) : (
                            <PersonSelector
                              week={value}
                              label={t('tr_student')}
                              type={ayfParts4[index]}
                              showIcon={false}
                              flex={false}
                              assignment="MM_AYFPart4_Student_B"
                              readOnly={false}
                            />
                          )}
                          {showAYFParts4Assistant[index] ? (
                            <PersonSelector
                              week={value}
                              label={t('tr_assistant')}
                              type={ayfParts4[index]}
                              showIcon={false}
                              flex={false}
                              assignment="MM_AYFPart4_Assistant_B"
                              readOnly={false}
                            />
                          ) : (
                            <Box
                              sx={{
                                height: 44,
                              }}
                            />
                          )}
                        </StyledMonthlyViewColumn>
                      ) : (
                        <Box
                          key={index}
                          sx={{
                            flex: 1,
                          }}
                        />
                      );
                    })}
                  </StyledMonthlyViewRow>
                </>
              )}
            </>
          )}
        </MeetingSection>
        {/* -------------------------- Living as christians -------------------------- */}
        <MeetingSection
          part={t('tr_livingPart')}
          color="var(--living-as-christians)"
          icon={<IconLivingPart color="var(--always-white)" />}
          expanded={openLC}
          onToggle={handleToggleLC}
        >
          {/* --- lc_part1 --- */}
          <>
            <StyledMonthlyViewRow>
              <StyledMonthlyViewTitleBox>
                <Typography
                  className="h4"
                  sx={{
                    color: 'var(--living-as-christians)',
                    width: `${196}px`,
                  }}
                >
                  {t('tr_lcPartNum', { partNumber: '1' })}
                </Typography>
              </StyledMonthlyViewTitleBox>
              {selectedWeeks.map((value, index) => {
                return !lcNoAssignParts1[index] ? (
                  <WeekHoverBox
                    week={value}
                    type="lc_part1"
                    key={`lc-part1-${index}`}
                  >
                    <PersonSelector
                      week={value}
                      label={t('tr_conductor')}
                      type={AssignmentCode.MM_LCPart}
                      assignment="MM_LCPart1"
                      showIcon={false}
                      flex={false}
                      readOnly={false}
                    />
                  </WeekHoverBox>
                ) : (
                  <WeekHoverBox
                    week={value}
                    type="lc_part1"
                    key={`lc-part1-${index}`}
                  >
                    <PersonSelector
                      week={value}
                      label={t('tr_conductor')}
                      type={AssignmentCode.MM_Chairman}
                      assignment="MM_Chairman_A"
                      showAssignmentsHistory={false}
                      showIcon={false}
                      endIcon={<IconLock color="var(--accent-350)" />}
                      flex={false}
                      readOnly={true}
                      selectorBoxSx={{ pointerEvents: 'none' }}
                    />
                    <Box
                      sx={{
                        width: '100%',
                        padding: '4px 8px 0px 8px',
                      }}
                    >
                      <Typography
                        className="label-small-regular"
                        sx={{
                          color: 'var(--grey-350)',
                        }}
                      >
                        {t('tr_preAssignedToTheChairman')}
                      </Typography>
                    </Box>
                  </WeekHoverBox>
                );
              })}
            </StyledMonthlyViewRow>
            <Divider color="var(--grey-200)" />
          </>
          {/* --- lc_part2 --- */}
          {lcCount.some((lcRecordCount) => lcRecordCount > 1) && (
            <>
              <StyledMonthlyViewRow>
                <StyledMonthlyViewTitleBox>
                  <Typography
                    className="h4"
                    sx={{
                      color: 'var(--living-as-christians)',
                      width: `${196}px`,
                    }}
                  >
                    {t('tr_lcPartNum', { partNumber: '2' })}
                  </Typography>
                </StyledMonthlyViewTitleBox>
                {selectedWeeks.map((value, index) => {
                  return lcCount[index] > 1 && !lcNoAssignParts2[index] ? (
                    <WeekHoverBox
                      week={value}
                      type="lc_part2"
                      key={`lc-part2-${index}`}
                    >
                      <PersonSelector
                        week={value}
                        label={t('tr_conductor')}
                        type={AssignmentCode.MM_LCPart}
                        assignment="MM_LCPart2"
                        showIcon={false}
                        flex={false}
                        readOnly={false}
                      />
                    </WeekHoverBox>
                  ) : (
                    <EmptyAssignment key={index} />
                  );
                })}
              </StyledMonthlyViewRow>
              <Divider color="var(--grey-200)" />
            </>
          )}
          {/* --- lc_part3 (custom part) --- */}
          {
            <>
              <StyledMonthlyViewRow>
                <Box
                  sx={{
                    width: '196px',
                    display: 'flex',
                    justifyContent: 'center',
                    flexDirection: 'column',
                    gap: '2px',
                  }}
                >
                  <Typography
                    className="h4"
                    sx={{
                      color: 'var(--living-as-christians)',
                    }}
                  >
                    {t('tr_customPart')}
                  </Typography>
                  <Typography
                    className="body-small-regular"
                    sx={{
                      color: 'var(--grey-350)',
                    }}
                  >
                    {t('tr_optional')}
                  </Typography>
                </Box>
                {selectedWeeks.map((value, index) => {
                  return hasCustomPart[index] ? (
                    <WeekHoverBox
                      week={value}
                      type="lc_part3"
                      key={`lc-part3-${index}`}
                    >
                      <PersonSelector
                        week={value}
                        label={t('tr_conductor')}
                        type={AssignmentCode.MM_LCPart}
                        assignment="MM_LCPart3"
                        readOnly={false}
                        showIcon={false}
                        onEditClick={() => {
                          setAddCustomModalWindowWeek(value);
                          setOpenAddCustomModalWindow(true);
                        }}
                        showAssignmentsHistory={false}
                        flex={false}
                      />
                    </WeekHoverBox>
                  ) : (
                    <Box sx={{ flex: 1 }} key={`lc-part3-${index}`}>
                      {/* a week whose material has not arrived has nothing to
                          attach a custom part to */}
                      {customPartEnabled[index] && (
                        <Button
                          variant="small"
                          startIcon={<IconCustom />}
                          onClick={() => {
                            setAddCustomModalWindowWeek(value);
                            setOpenAddCustomModalWindow(true);
                            handleAddCustomLCPart(value);
                          }}
                          sx={{ height: '44px', width: '100%' }}
                        >
                          {t('tr_addCustom')}
                        </Button>
                      )}
                    </Box>
                  );
                })}
              </StyledMonthlyViewRow>
              <Divider color="var(--grey-200)" />
            </>
          }
          {/* --- lc_cbs --- */}
          <>
            <StyledMonthlyViewRow>
              <StyledMonthlyViewTitleBox>
                <Typography
                  className="h4"
                  sx={{
                    color: 'var(--living-as-christians)',
                    width: `${196}px`,
                  }}
                >
                  {t('tr_cbs')}
                </Typography>
              </StyledMonthlyViewTitleBox>
              {selectedWeeks.map((value, index) => {
                return showDoublePerson[index] ? (
                  <WeekHoverBox
                    type={'lc_cbs'}
                    week={value}
                    key={`lc-cbs-${index}`}
                  >
                    <StyledMonthlyViewColumn sx={{ flex: 1 }}>
                      <PersonSelector
                        week={value}
                        label={t('tr_cbsConductor')}
                        type={AssignmentCode.MM_CBSConductor}
                        assignment="MM_LCCBSConductor"
                        readOnly={false}
                        showIcon={false}
                        flex={false}
                      />
                      <PersonSelector
                        week={value}
                        label={t('tr_cbsReader')}
                        type={AssignmentCode.MM_CBSReader}
                        assignment="MM_LCCBSReader"
                        readOnly={false}
                        showIcon={false}
                        flex={false}
                      />
                    </StyledMonthlyViewColumn>
                  </WeekHoverBox>
                ) : (
                  <EmptyAssignment key={index} />
                );
              })}
            </StyledMonthlyViewRow>
            <Divider color="var(--grey-200)" />
          </>
          <StyledMonthlyViewRow>
            <StyledMonthlyViewTitleBox>
              <Typography
                className="h4"
                sx={{
                  color: 'var(--living-as-christians)',
                  width: `${196}px`,
                }}
              >
                {t('tr_closingPrayer')}
              </Typography>
            </StyledMonthlyViewTitleBox>
            {selectedWeeks.map((value, index) => {
              return (
                <PersonSelector
                  key={`closing-prayer-${index}`}
                  week={value}
                  showIcon={false}
                  flex={false}
                  label={t('tr_prayer')}
                  type={AssignmentCode.MM_Prayer}
                  assignment={
                    closingPrayerLinked === ''
                      ? 'MM_ClosingPrayer'
                      : closingPrayerLinked
                  }
                  readOnly={closingPrayerLinked !== ''}
                  showAssignmentsHistory={closingPrayerLinked === ''}
                  endIcon={
                    closingPrayerLinked !== '' && (
                      <IconLock color="var(--accent-350)" />
                    )
                  }
                  selectorBoxSx={{
                    pointerEvents: closingPrayerLinked !== '' && 'none',
                  }}
                />
              );
            })}
          </StyledMonthlyViewRow>
        </MeetingSection>
      </Box>
      <AddCustomModalWindow
        open={openAddCustomModalWindow}
        week={addCustomModalWindowWeek}
        closeFunc={() => {
          setOpenAddCustomModalWindow(false);
        }}
      />
    </>
  );
};

export default MonthlyView;
