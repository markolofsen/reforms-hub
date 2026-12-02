import { addons } from 'storybook/manager-api';

// The addon panel (Controls, Actions, Interactions) starts closed; open it with A when needed (owner, 2026-12-02).
// A manager change needs a dev-server restart.
addons.setConfig({ showPanel: false });
