import { createSignal } from './signal.js';

const refreshRequested = createSignal();

export const onRefresh = refreshRequested.subscribe;

export const refreshWindows = () => refreshRequested.emit();
