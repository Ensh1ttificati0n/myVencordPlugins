/*
 * Vencord, a Discord client mod
 * Copyright (c) 2026 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import "./style.css";

import { Logger } from "@utils/Logger";
import definePlugin from "@utils/types";

import { FakeMuteIcon } from "./components/FakeDeafenIcons";
import { FakeDeafenTrayButtons } from "./components/TrayButtons";
import {
    installInterceptor,
    refreshVoiceState,
    toggleFakeDeaf,
    toggleFakeMute,
    uninstallInterceptor,
} from "./modules/VoiceStateSpoof";
import { settings } from "./settings";

const logger = new Logger("FakeDeafen");

export default definePlugin({
    name: "FakeDeafen",
    description: "Aparece como mutado/ensurdecido para os outros, mas continua falando/ouvindo.",
    tags: ["Voice", "Utility"],
    authors: [{ name: "self destruction", id: 0n }],
    settings,

    userAreaButton: {
        icon: FakeMuteIcon,
        render: FakeDeafenTrayButtons,
    },

    toolboxActions: {
        "FakeDeafen: Toggle mute"() { toggleFakeMute(); },
        "FakeDeafen: Toggle deaf"() { toggleFakeDeaf(); },
        "FakeDeafen: Re-broadcast"() { refreshVoiceState(); },
    },

    start() {
        installInterceptor();
        logger.info("Plugin started");
    },

    stop() {
        uninstallInterceptor();
        setTimeout(() => refreshVoiceState(), 80);
    },
});
