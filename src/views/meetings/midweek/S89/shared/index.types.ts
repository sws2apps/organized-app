import { S89DataType } from '@definition/schedules';

export type S89SlipType = {
  data: S89DataType;
  width: number;
  lang: string;
};

export type S89ClassType = {
  name: string;
  checked?: boolean;
  lang: string;
};

export type S89DetailsRowType = {
  field: string;
  value: string;
  clipWidth?: number;
  lang: string;
};

export type S89ToBeGivenType = {
  main_hall: boolean;
  aux_class_1: boolean;
  aux_class_2?: boolean;
  lang: string;
};

export type S89FooterType = {
  lang: string;
};

export type S89HeaderType = {
  lang: string;
};

export type S89NoteProps = {
  text: string;
  lang: string;
};
