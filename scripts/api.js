import { euclideanDistance, getMacroVariables } from "./utils.js";
import LloydsAlgorithm from "./lloydsAlgorithm.js";
import { SETTING_IS_IGNORE_FOG_OF_WAR, SETTING_IS_IGNORE_LIGHTING_COLORATION, SETTING_VOLUME } from "./settings.js";
import { MODULE_ID } from "./consts.js";

/**
 * Functions exposed by the module for use in macros.
 */
class ModuleApi {
    static getEffectVolume(volume) {
        return volume * game.settings.get(MODULE_ID, SETTING_VOLUME);
    }

    static isEffectIgnoreLightingColoration() {
        return !!game.settings.get(MODULE_ID, SETTING_IS_IGNORE_LIGHTING_COLORATION);
    }

    static isEffectIgnoreFogOfWar() {
        return !!game.settings.get(MODULE_ID, SETTING_IS_IGNORE_FOG_OF_WAR);
    }

    static getTargetLocationsFromTokenGroup(targetTokens, numGroups) {
        const targetPoints = (targetTokens || [])
            .map(token => {
                if (token?.center?.x != null && token?.center?.y != null) {
                    return { x: token.center.x, y: token.center.y };
                }
                if (token?.x != null && token?.y != null) {
                    return { x: token.x, y: token.y };
                }
                return null;
            })
            .filter(Boolean);

        if (!targetPoints.length) return [];

        return LloydsAlgorithm.getCentroids(targetPoints, numGroups);
    }

    static getSequencerPathVariant(partialSequencerPath) {
        const pathsUnder = Sequencer.Database.getPathsUnder(partialSequencerPath);
        return [partialSequencerPath, pathsUnder[Math.round((pathsUnder.length - 1) * Math.random())]].join(".");
    }

    static getMacroVariables = getMacroVariables;
    static euclideanDistance = euclideanDistance;
}

export const bindHooks = () => {
    Hooks.on("init", () => (game.modules.get(MODULE_ID).api = ModuleApi));
};
