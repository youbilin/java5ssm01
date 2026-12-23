import { defineElement as e } from "../../utils/define.js";
import { TMenuItem as m } from "./menu-item.js";
import { TMenuSeparator as r } from "./menu-separator.js";
import { TMenu as t } from "./menu.js";
e("t-menu-item", m);
e("t-menu-separator", r);
e("t-menu", t);
export {
  t as TMenu,
  m as TMenuItem,
  r as TMenuSeparator
};
