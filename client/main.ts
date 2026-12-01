/**
 * slay-the-witch : jeu BLUEPRINT. Toute la logique est dans ../blueprint.json, édité depuis le
 * studio Sloox Games (nœuds) ; ce fichier ne fait que le lancer.
 */
import { bootBlueprint } from "../../../src/sdk/blueprint/index.ts";
import graph from "../blueprint.json";

bootBlueprint({ slug: "slay-the-witch", title: "slay-the-witch", subtitle: "Attrape les pièces !", graph });
