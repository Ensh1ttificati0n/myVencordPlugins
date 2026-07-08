/*
 * Vencord, a Discord client mod
 * Copyright (c) 2026 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { React } from "@webpack/common";

interface IconProps {
    className?: string;
    size?: number;
}

export function FakeMuteIcon({ className, size = 20 }: IconProps) {
    return (
        <svg className={className} viewBox="0 0 24 24" width={size} height={size}>
            <path
                fill="currentColor"
                d="M12 14a3 3 0 0 0 3-3V7a3 3 0 1 0-6 0v4a3 3 0 0 0 3 3Zm5-3a1 1 0 1 0-2 0 3 3 0 1 1-6 0 1 1 0 1 0-2 0 5 5 0 0 0 4 4.9V21a1 1 0 1 0 2 0v-1.1A5 5 0 0 0 17 11Z"
            />
            <line x1="3" y1="3" x2="21" y2="21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
    );
}

export function FakeDeafIcon({ className, size = 20 }: IconProps) {
    return (
        <svg className={className} viewBox="0 0 24 24" width={size} height={size}>
            <path
                fill="currentColor"
                d="M12 3a6 6 0 0 0-6 6v2.2c0 .7-.2 1.3-.7 1.9l-1 1.2A1 1 0 0 0 5 16h14a1 1 0 0 0 .7-1.7l-1-1.2c-.5-.6-.7-1.2-.7-1.9V9a6 6 0 0 0-6-6Zm0 18a3 3 0 0 0 2.8-2H9.2A3 3 0 0 0 12 21Z"
            />
            <line x1="3" y1="3" x2="21" y2="21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
    );
}
