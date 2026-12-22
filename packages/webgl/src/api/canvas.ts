// SPDX-License-Identifier: Apache-2.0
import type { WebGLExtensionMap } from "./ext.js";

export interface WebGLCanvasOpts {
	/**
	 * Pre-existing canvas element (or its ID)
	 */
	canvas: string | HTMLCanvasElement;
	/**
	 * Parent element to attach the canvas to. If undefined, a newly created
	 * canvas will not be added to the DOM.
	 */
	parent: HTMLElement;
	/**
	 * WebGL context options
	 */
	opts: Partial<WebGLContextAttributes>;
	/**
	 * WebGL version
	 *
	 * @defaultValue 2
	 */
	version: 1 | 2;
	/**
	 * Canvas width (also see {@link WebGLCanvasOpts.autoScale})
	 */
	width: number;
	/**
	 * Canvas height (also see {@link WebGLCanvasOpts.autoScale})
	 */
	height: number;
	/**
	 * Unless false, the canvas will adapt to the current window's
	 * `devicePixelRatio` setting, i.e. the `drawingBufferWidth` will be
	 * configured `width * dpr` (same for height).
	 *
	 * @defaultValue true
	 */
	autoScale: boolean | number;
	/**
	 * Event listener to respond to a loss of the WebGL context (triggered by
	 * the browser).
	 */
	onContextLost: EventListener;
	/**
	 * List of WebGL extensions names to enable
	 */
	ext: (keyof WebGLExtensionMap)[];
}
