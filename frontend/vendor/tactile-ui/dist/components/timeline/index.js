import { defineElement as e } from "../../utils/define.js";
import { TTimelineItem as i } from "./timeline-item.js";
import { TTimeline as m } from "./timeline.js";
e("t-timeline-item", i);
e("t-timeline", m);
export {
  m as TTimeline,
  i as TTimelineItem
};
