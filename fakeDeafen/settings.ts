/*
 * Vencord, a Discord client mod
 * Copyright (c) 2026 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { definePluginSettings } from "@api/Settings";
import { OptionType } from "@utils/types";

export const settings = definePluginSettings({
    fakeMute: {
        type: OptionType.BOOLEAN,
        description: "Aparecer como mutado para os outros (continua falando)",
        default: false,
    },
    fakeDeaf: {
        type: OptionType.BOOLEAN,
        description: "Aparecer como ensurdecido para os outros (continua ouvindo)",
        default: false,
    },
});
