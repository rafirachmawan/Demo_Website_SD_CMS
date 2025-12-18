import { post } from "./post";
import { announcement } from "./announcement";
import { gallery } from "./gallery";
import { homeHero } from "./homeHero";

export const schemaTypes = [post, announcement, gallery, homeHero];

export const schema = {
  types: schemaTypes,
};
