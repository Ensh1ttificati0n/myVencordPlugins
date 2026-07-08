/*
 * Vencord, a Discord client mod
 * Copyright (c) 2026 Vendicated and contributors
 * SPDX-License-Identifier: GPL-3.0-or-later
 */

import { Logger } from "@utils/Logger";
import { findByPropsLazy } from "@webpack";
import { ChannelStore, UserStore, VoiceStateStore } from "@webpack/common";

import { settings } from "../settings";

const logger = new Logger("FakeDeafen");

const GatewayModule = findByPropsLazy("getSocket");
const MediaEngineStore = findByPropsLazy("isMute", "isDeaf");
const SelectedChannelStore = findByPropsLazy("getVoiceChannelId");

function getGatewaySocket(): any {
    try {
        return GatewayModule?.getSocket?.();
    } catch (e) {
        logger.error("Failed to get gateway socket", e);
        return null;
    }
}

// ============================================
// OUTGOING op 4 INTERCEPTOR
// ============================================

type SendFn = (op: number, data: any, sync?: boolean) => any;

let _originalSend: SendFn | null = null;
let _wrappedSocket: any = null;

export function installInterceptor(): void {
    const socket = getGatewaySocket();
    if (!socket || typeof socket.send !== "function") {
        logger.warn("Gateway socket unavailable — interceptor not installed yet");
        return;
    }
    if ((socket.send as any).__fakeDeafen) return;

    const original: SendFn = socket.send.bind(socket);
    _originalSend = original;
    _wrappedSocket = socket;

    const wrapped: SendFn = function (this: any, op: number, data: any, sync?: boolean) {
        if (op === 4 && data && typeof data === "object") {
            const { fakeMute, fakeDeaf } = settings.store;
            if (fakeMute || fakeDeaf) data.self_mute = true;
            if (fakeDeaf) data.self_deaf = true;
        }
        return original(op, data, sync);
    };
    (wrapped as any).__fakeDeafen = true;

    socket.send = wrapped;
    logger.info("Gateway op 4 interceptor installed");
}

export function uninstallInterceptor(): void {
    if (_wrappedSocket && _originalSend && (_wrappedSocket.send as any)?.__fakeDeafen) {
        _wrappedSocket.send = _originalSend;
    }
    _originalSend = null;
    _wrappedSocket = null;
}

// ============================================
// RE-BROADCAST
// ============================================

export function refreshVoiceState(): void {
    const socket = getGatewaySocket();
    const channelId = SelectedChannelStore?.getVoiceChannelId?.();
    if (!socket || !channelId) return;

    const channel = ChannelStore.getChannel(channelId);
    const meId = UserStore.getCurrentUser()?.id;
    const selfVideo = meId ? !!VoiceStateStore.getVoiceStateForUser(meId)?.selfVideo : false;

    socket.send(4, {
        guild_id: channel?.guild_id ?? null,
        channel_id: channelId,
        self_mute: !!MediaEngineStore?.isMute?.(),
        self_deaf: !!MediaEngineStore?.isDeaf?.(),
        self_video: selfVideo,
        flags: 0,
    });
}

// ============================================
// TOGGLES
// ============================================

export function toggleFakeMute(): void {
    installInterceptor(); // self-heal if the gateway reconnected
    settings.store.fakeMute = !settings.store.fakeMute;
    logger.info(`Fake mute: ${settings.store.fakeMute}`);
    refreshVoiceState();
}

export function toggleFakeDeaf(): void {
    installInterceptor(); // self-heal if the gateway reconnected
    settings.store.fakeDeaf = !settings.store.fakeDeaf;
    logger.info(`Fake deaf: ${settings.store.fakeDeaf}`);
    refreshVoiceState();
}
