import { formatInTimeZone } from "date-fns-tz";

export const formatDate = (date: string) =>
  formatInTimeZone(new Date(date), "Asia/Tokyo", "yyyy.MM.dd");

/** 日本語の文章を 1 分 500 文字として読了時間を計算する */
export const readingMinutes = (text: string) =>
  Math.max(1, Math.round(text.replace(/\s+/g, "").length / 500));
