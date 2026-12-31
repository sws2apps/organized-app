import { Box, FormControlLabel, RadioGroup, Stack } from '@mui/material';
import IconLoading from '@components/icon_loading';
import { useAppTranslation } from '@hooks/index';
import { S89ScopeType } from '@definition/schedules';
import { MidweekExportType } from './index.types';
import useMidweekExport from './useMidweekExport';
import Button from '@components/button';
import Checkbox from '@components/checkbox';
import Dialog from '@components/dialog';
import DialogActions from '@components/dialog_actions';
import Radio from '@components/radio';
import Tabs from '@components/tabs';
import Typography from '@components/typography';
import S89TemplateSelector from './S89TemplateSelector';
import S140TemplateSelector from './S140TemplateSelector';
import WeekRangeSelector from '../week_range_selector';

const MidweekExport = ({ open, onClose }: MidweekExportType) => {
  const { t } = useAppTranslation();

  const {
    isProcessing,
    handleExportSchedule,
    exportS140,
    exportS89,
    handleToggleS140,
    handleToggleS89,
    S89Scope,
    handleSelectS89Scope,
    S89Template,
    S140Template,
    handleSelectS140Template,
    handleSelectS89Template,
    handleSetEndWeek,
    handleSetStartWeek,
  } = useMidweekExport(onClose);

  return (
    <Dialog onClose={onClose} open={open}>
      <Box
        sx={{
          display: 'flex',
          gap: '24px',
          flexDirection: 'column',
          width: '100%',
        }}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <Typography className="h2">{t('tr_exportMidweekMeeting')}</Typography>
          <Typography
            sx={{
              color: 'var(--grey-400)',
            }}
          >
            {t('tr_exportMidweekMeetinDesc')}
          </Typography>
        </Box>

        <WeekRangeSelector
          meeting="midweek"
          onStartChange={handleSetStartWeek}
          onEndChange={handleSetEndWeek}
        />

        <Stack spacing="8px">
          <Checkbox
            label={t('tr_MMScheduleS140')}
            checked={exportS140}
            onChange={handleToggleS140}
          />
          <Checkbox
            label={t('tr_assignmentFormS89')}
            checked={exportS89}
            onChange={handleToggleS89}
          />
          {exportS89 && (
            <RadioGroup
              row
              aria-label={t('tr_assignmentFormS89')}
              value={S89Scope}
              onChange={(e) =>
                handleSelectS89Scope(e.target.value as S89ScopeType)
              }
              sx={{ gap: '8px 16px', paddingLeft: '32px' }}
            >
              <FormControlLabel
                value="students"
                label={<Typography>{t('tr_studentAssignments')}</Typography>}
                control={<Radio />}
              />
              <FormControlLabel
                value="all"
                label={<Typography>{t('tr_allAssignments')}</Typography>}
                control={<Radio />}
              />
            </RadioGroup>
          )}
        </Stack>

        <Tabs
          tabs={[
            {
              label: t('tr_templateS140'),
              Component: (
                <S140TemplateSelector
                  selected={S140Template}
                  onChange={(value) => handleSelectS140Template(value)}
                />
              ),
            },
            {
              label: t('tr_templateS89'),
              Component: (
                <S89TemplateSelector
                  selected={S89Template}
                  onChange={(value) => handleSelectS89Template(value)}
                />
              ),
            },
          ]}
        />
      </Box>

      <DialogActions>
        <Button variant="secondary" onClick={onClose}>
          {t('tr_cancel')}
        </Button>
        <Button
          variant="main"
          endIcon={isProcessing && <IconLoading />}
          onClick={handleExportSchedule}
        >
          {t('tr_export')}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default MidweekExport;
