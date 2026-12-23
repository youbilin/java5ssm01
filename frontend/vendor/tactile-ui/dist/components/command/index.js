import { defineElement as m } from "../../utils/define.js";
import { TCommandGroup as o } from "./command-group.js";
import { TCommandItem as r } from "./command-item.js";
import { TCommand as t } from "./command.js";
m("t-command-item", r);
m("t-command-group", o);
m("t-command", t);
export {
  t as TCommand,
  o as TCommandGroup,
  r as TCommandItem
};
