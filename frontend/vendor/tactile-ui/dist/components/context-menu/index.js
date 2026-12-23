import { defineElement as e } from "../../utils/define.js";
import { TMenuItem as t } from "../menu/menu-item.js";
import { TMenuSeparator as m } from "../menu/menu-separator.js";
import { TContextMenu as o } from "./context-menu.js";
e("t-menu-item", t);
e("t-menu-separator", m);
e("t-context-menu", o);
export {
  o as TContextMenu,
  t as TMenuItem,
  m as TMenuSeparator
};
