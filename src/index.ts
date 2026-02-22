//#region generated-types.d.ts

/**
 * Example of file to generate by assets types plugin
 * @generated
 */
export {};

declare global {
  // Description needed
  namespace Assets {
    // empty on purpose
    interface TypesMap {}

    // Type with ability to override by user
    type TextureType = TypesMap extends { texture: infer T } ? T : unknown;
    type AudioType = TypesMap extends { audio: infer T } ? T : unknown;

    interface Map {
      // Textures
      "intro.a": TextureType;
      "intro.b": TextureType;

      // Audios
      sound: AudioType;
      sound2: AudioType;

      // ...
    }
  }
}

//#endregion generated-types.d.ts

//#region user-types.ts

export class CustomTexture {}
export class CustomAudio {}

/**
 * This part should be added by user to make sure
 * the types wont break
 * @boiler
 */
export {};
declare global {
  namespace Assets {
    interface Map {}
  }
}

/**
 * This part should be added by user to define
 * textures and other default types
 */
declare global {
  namespace Assets {
    interface TypesMap {
      texture: CustomTexture;
      audio: CustomAudio;
    }
  }
}

//#endregion user-types.ts

//#region assets-controller.ts

/**
 * Usage example
 * @boiler
 */
class AssetsController {
  // Strongly typed overload
  static create<K extends keyof Assets.Map>(key: K): Assets.Map[K];
  // Fallback overload
  static create(key: string): unknown;
  // Implementation
  static create(key: string): unknown {
    return 1 as any;
  }
}

/**
 * Asset is CustomTexture
 * Intellisense work
 */
const asset = AssetsController.create("intro.a");

//#endregion assets-controller.ts
