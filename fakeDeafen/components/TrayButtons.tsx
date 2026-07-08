/*
 * Vencord, a Discord client mod
 * Copyright (c) 2026 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { UserAreaButton, UserAreaRenderProps } from "@api/UserArea";
import { React } from "@webpack/common";

import { toggleFakeDeaf, toggleFakeMute } from "../modules/VoiceStateSpoof";
import { settings } from "../settings";
import { FakeDeafIcon, FakeMuteIcon } from "./FakeDeafenIcons";

export function FakeDeafenTrayButtons({ iconForeground, hideTooltips }: UserAreaRenderProps) {
    const { fakeMute, fakeDeaf } = settings.use(["fakeMute", "fakeDeaf"]);

    return (
        <>
            <UserAreaButton
                tooltipText={hideTooltips ? void 0 : fakeMute ? "Desativar Fake Mute" : "Ativar Fake Mute"}
                icon={<FakeMuteIcon className={iconForeground} />}
                role="switch"
                aria-checked={fakeMute}
                redGlow={fakeMute}
                onClick={toggleFakeMute}
            />
            <UserAreaButton
                tooltipText={hideTooltips ? void 0 : fakeDeaf ? "Desativar Fake Deaf" : "Ativar Fake Deaf"}
                icon={<FakeDeafIcon className={iconForeground} />}
                role="switch"
                aria-checked={fakeDeaf}
                redGlow={fakeDeaf}
                onClick={toggleFakeDeaf}
            />
        </>
    );
}
