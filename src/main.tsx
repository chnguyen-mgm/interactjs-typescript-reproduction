import interact from "interactjs";
import {Interactable} from "@interactjs/core/Interactable.js"

// Case 1: Cannot call interact with default export
interact("./")

const interactable: Interactable = interact.default(".")

// Module definition merging does not work with NodeNext
interactable.draggable()