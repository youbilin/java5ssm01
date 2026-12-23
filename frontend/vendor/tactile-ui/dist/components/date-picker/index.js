import { defineElement as e } from "../../utils/define.js";
import { TCalendar as r } from "./calendar.js";
import { TDatePicker as t } from "./date-picker.js";
e("t-calendar", r);
e("t-date-picker", t);
export {
  r as TCalendar,
  t as TDatePicker
};
