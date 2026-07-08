/*
 * Vencord, a modification for Discord's desktop app
 * Copyright (c) 2022 Vendicated and contributors
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with this program.  If not, see <https://www.gnu.org/licenses/>.
*/

import { definePluginSettings } from "@api/Settings";
import { managedStyleRootNode } from "@api/Styles";
import { createAndAppendStyle } from "@utils/css";
import definePlugin, { OptionType } from "@utils/types";

let style: HTMLStyleElement;

const settings = definePluginSettings({
    position: {
        type: OptionType.SELECT,
        description: "Where to display the native role icon relative to the username",
        options: [
            { label: "Before username", value: "before", default: true },
            { label: "After username", value: "after" },
        ],
        onChange: setCss,
    },
    spacing: {
        type: OptionType.SLIDER,
        description: "Spacing between role icon and username (px)",
        markers: [0, 2, 4, 6, 8],
        default: 4,
        stickToMarkers: true,
        onChange: setCss,
    },
});

function setCss() {
    if (!style) return;

    const before = settings.store.position === "before";
    const { spacing } = settings.store;
    
    style.textContent = `
        /* Only flex headers that actually contain a role icon.
           NOTE: :has() must NOT be nested inside another :has() — that is
           invalid CSS and the whole rule gets dropped. Keep this a single :has. */
        [class*="headerText_"]:has(img[src*="/role-icons/"]) {
            display: inline-flex !important;
            align-items: center;
            flex-wrap: wrap;
        }

        /* Reposition the *native* role icon in place — no clone */
        [class*="headerText_"] > :has(img[src*="/role-icons/"]) {
            order: ${before ? -1 : 0};
            display: inline-flex;
            align-items: center;
            margin-${before ? "right" : "left"}: ${spacing}px;
            margin-${before ? "left" : "right"}: 0;
        }
    `;
}

export default definePlugin({
    name: "RoleIconPrefix",
    description: "Moves the native role icon before (or after) usernames in chat",
    authors: [
        {
            name: "yanderuOverdose",
            id: 1265095030440329268n,
        },
    ],

    settings,

    start() {
        style = createAndAppendStyle("VcRoleIconPrefix", managedStyleRootNode);
        setCss();
    },

    stop() {
        style?.remove();
    },
});
