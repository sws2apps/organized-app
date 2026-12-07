export type DayTimeOverrideProps = {
  open: boolean;
  onClose: VoidFunction;
  meeting: 'midweek' | 'weekend';
  week: string;
};
