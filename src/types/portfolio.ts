import type { StaticImageData } from "next/image";
import type { IconType } from "react-icons";

export type SkillItem = readonly [name: string, Icon: IconType, color: string];

export interface SkillGroupData {
  title: string;
  icon: IconType;
  description: string;
  items: readonly SkillItem[];
}

export interface ProjectCardData {
  num: string;
  name: string;
  desc: string;
  type: string;
  color: string;
  img: StaticImageData;
  imgAlt: string;
  year?: string;
  path?: string;
  link?: string;
}

export interface SocialLinkData {
  label: string;
  value: string;
  href: string;
  Icon: IconType;
}

export interface ContactData {
  label: string;
  value: string;
  href: string;
  target?: "_blank";
  icon?: string;
  Icon?: IconType;
}
