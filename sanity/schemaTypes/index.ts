import { post } from "./post";
import { announcement } from "./announcement";
import { gallery } from "./gallery";
import { homeHero } from "./homeHero";
import { schoolStats } from "./schoolStats";
import { principalGreeting } from "./principalGreeting";

export const schemaTypes = [
  post,
  announcement,
  gallery,
  homeHero,
  schoolStats,
  principalGreeting,
];

export const schema = {
  types: schemaTypes,
};
