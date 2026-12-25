const closers = [];

export const onEscape = (closeIfOpen) => closers.push(closeIfOpen);

export const closeTopOverlay = () => closers.some((closeIfOpen) => closeIfOpen());
