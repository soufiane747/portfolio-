/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ModeType = "Branding" | "Print" | "Digital";

export interface ModeContent {
  id: ModeType;
  badgeTag: string;
  badgeText: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
}
