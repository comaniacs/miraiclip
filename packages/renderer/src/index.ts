export { RealtimeClock, StepClock } from "./clock.js";
export type { Clock } from "./clock.js";

export { FrameCache } from "./media/frame-cache.js";
export type { FrameCacheOptions } from "./media/frame-cache.js";

export { VideoPipeline, isRecoverableDecoderError } from "./media/video-pipeline.js";
export type { VideoPipelineOptions } from "./media/video-pipeline.js";

export { MediaManager } from "./media/media-manager.js";
export type { MediaManagerOptions, MediaManagerStats } from "./media/media-manager.js";

export { UnsupportedMediaError } from "./media/types.js";
export type {
  DemuxerFactory,
  EncodedChunkLike,
  FrameDecoder,
  FrameDecoderFactory,
  Us,
  VideoFrameHandle,
  VideoTrackDemuxer,
  VideoTrackInfo,
} from "./media/types.js";

export { Compositor } from "./compositor/compositor.js";
export type { CompositorOptions, CompositorResidencyOptions } from "./compositor/compositor.js";
export { computePlacement, zIndexFor, Z_PER_TRACK } from "./compositor/placement.js";
export type {
  ClipBounds,
  LocalBounds,
  NodeFactory,
  NodeFactoryContext,
  Placement,
  Point,
  RevealDirection,
  SceneBackend,
  SceneNode,
  SolidSceneNode,
  TextLayout,
  TextLine,
  VideoSceneNode,
} from "./compositor/types.js";

export { loadFontAssets } from "./captions/fonts.js";
export { assignVideoLanes, createVideoSupport, toMediaUs } from "./video/video-support.js";
export type { VideoSupport, VideoSupportOptions } from "./video/video-support.js";

export { AudioEngine } from "./audio/audio-engine.js";
export type { AudioEngineOptions } from "./audio/audio-engine.js";
export type {
  AudioChannel,
  AudioChunk,
  AudioOutput,
  AudioSourceFactory,
  AudioTrackSource,
} from "./audio/types.js";
export { createWebAudioOutput, openMediabunnyAudio } from "./audio/webaudio.js";
export { accumulatePeaks, computeWaveformPeaks, peaksForRange } from "./audio/waveform.js";
export type { WaveformPeaks, WaveformPeaksOptions } from "./audio/waveform.js";
export { clipFades, fadeGainAt } from "./audio/mapping.js";

export { createPlayer } from "./player.js";
export type { CreatePlayerOptions, Player, PlayerEvents, PlayerMemoryOptions, PlayerStats } from "./player.js";
export { createMonitoredWebAudioOutput, createPreviewController } from "./preview/preview-controller.js";
export type {
  MonitoredAudioOutput,
  PreviewController,
  PreviewControllerOptions,
  PreviewMode,
  PreviewState,
} from "./preview/preview-controller.js";
export { createPixiBackend } from "./compositor/pixi-backend.js";
export type { HtmlRasterOptions, PixiBackendOptions } from "./compositor/pixi-backend.js";

export {
  assertDecodable,
  createWebCodecsDecoder,
  createWebCodecsDecoderFactory,
  createMediabunnyDemuxerFactory,
  isWebCodecsSupported,
  openMediabunnyDemuxer,
} from "./media/webcodecs.js";
export type { MediabunnyDemuxerOptions } from "./media/webcodecs.js";
export type { MediaSrc, WebCodecsDecoderOptions } from "./media/webcodecs.js";

export { describeStillText, withoutClips } from "./export/describe-still.js";
export type {
  DescribeStillOptions,
  StillClip,
  StillClipReason,
  StillDescription,
  StillText,
  StillTextReason,
} from "./export/describe-still.js";
export { exportComposition, exportFrameWindow } from "./export/exporter.js";
export type { ExportCompositionOptions } from "./export/exporter.js";
export { compositionEnd, exportProject, probeCompositionAudio } from "./export/export-project.js";
export type { ExportProjectOptions } from "./export/export-project.js";
export { MOTION_BLUR_DEFAULTS, resolveMotionBlur, sampleCountFor, shutterSampleTimes, shutterUs } from "./export/motion-blur.js";
export type { MotionBlurOptions, ResolvedMotionBlur } from "./export/motion-blur.js";
export { analyzeHtmlAnimations, buildAnimationTimeline } from "./html/animation-timeline.js";
export type { AnimationDescriptor, ConstantSpan, HtmlAnimationTimeline } from "./html/animation-timeline.js";
export { collectHtmlRasters, htmlAnimationTiming, htmlRasterKey, provideHtmlRasters, rasterizeHtml, setHtmlRasterSource, substituteParams } from "./html/rasterize.js";
export type { HtmlRasterRequest, HtmlRasterSource, RasterizeHtmlOptions } from "./html/rasterize.js";
export { disposeScriptedHtmlFrames, probeScriptedHtml, registerScriptedLibraries, scriptedFrameDocument, requestedLibraries, resolveLibraries, scriptedLibraryNames, snapshotScriptedHtml } from "./html/scripted.js";
export type { ScriptedLibrary } from "./html/scripted.js";
export { lintSequence } from "./stage/lint.js";
// The stage kit for scripted sequences (anime.js inside; tree-shaken away when unused).
export { registerStageKit, ANIME_VERSION } from "./stage/index.js";
export type { SequenceLintFinding, SequenceLintResult } from "./stage/lint.js";
// Motion metrics: how much rendered frames move (holds, jumps, density), for checking motion graphics.
export { changeSeries, frameChange, lumaFrame, motionFindings, motionMetrics, MOTION_SAMPLE, MOTION_TARGETS } from "./metrics/motion.js";
export type { LumaFrame, MotionFinding, MotionFindingsOptions, MotionOptions, MotionReport, MotionTargets } from "./metrics/motion.js";
export { renderProjectStill } from "./export/render-still.js";
export type { RenderProjectStillOptions } from "./export/render-still.js";

export { registerEffectRenderer, unregisterEffectRenderer, getEffectRenderer } from "./effects/pixi-effects.js";
export { renderEffectThumbnails } from "./effects/thumbnails.js";
export type { EffectThumbnailOptions } from "./effects/thumbnails.js";
export type { ActiveEffect, EffectContext, EffectRendererFactory } from "./effects/pixi-effects.js";
export { registerTransitionRenderer, unregisterTransitionRenderer, getTransitionRenderer } from "./transitions/registry.js";
export { registerClipRenderer, unregisterClipRenderer, getClipRenderer } from "./compositor/clip-renderers.js";
export type { ClipRenderer, ClipRenderContext, ClipRendererInstance } from "./compositor/clip-renderers.js";
export {
  PLUGIN_PIXI,
  importModuleSource,
  loadDocumentPlugins,
  verifyPluginIntegrity,
} from "./plugins/loader.js";
export type {
  LoadPluginsOptions,
  LoadedPlugin,
  LoadedPlugins,
  RendererPlugin,
  RendererPluginApi,
} from "./plugins/loader.js";
export type {
  TransitionFrameEffects,
  TransitionRenderContext,
  TransitionRenderer,
} from "./transitions/registry.js";
export { exportProjectInWorker, exportViaWorker } from "./export/worker/export-via-worker.js";
export type { ExportProjectInWorkerOptions, ExportViaWorkerOptions } from "./export/worker/export-via-worker.js";
export type { MainToWorkerMessage, WorkerExportWireOptions, WorkerToMainMessage } from "./export/worker/protocol.js";
export { createMediabunnySink, hasHardwareVideoEncoder, isSoftwareWebGL } from "./export/mediabunny-sink.js";
export type {
  CreateMediabunnySinkOptions,
  ExportFormat,
  ExportQualityPreset,
} from "./export/mediabunny-sink.js";
export { mixCompositionAudio, planAudioJobs } from "./export/offline-audio.js";
export { applyMasterCeiling, type MasterCeiling } from "./export/master-ceiling.js";
export type { AudioMixJob, MixCompositionAudioOptions } from "./export/offline-audio.js";
export { ExportAbortedError } from "./export/types.js";
export { isPcmAudioChunk } from "./export/types.js";
export type { ExportProgress, ExportRange, ExportSink, PcmAudioChunk } from "./export/types.js";
