import type { CompressOptions, ResourceCeilings, RouteId } from "@/types/compression";

export type WorkerCompressRequest = {
  type: "compress";
  requestId: string;
  routeId: RouteId;
  bytes: ArrayBuffer;
  mime?: string;
  filename?: string;
  options?: CompressOptions;
  ceilings?: ResourceCeilings;
};

export type WorkerCancelRequest = {
  type: "cancel";
  requestId: string;
};

export type MainToWorker = WorkerCompressRequest | WorkerCancelRequest;

export type WorkerOk = {
  type: "ok";
  requestId: string;
  routeId: RouteId;
  bytes: ArrayBuffer;
  mime: string;
  extension: string;
  width: number;
  height: number;
  sourceWidth: number;
  sourceHeight: number;
  orientation: number;
  inputByteLength: number;
  alreadyOptimized: boolean;
};

export type WorkerErr = {
  type: "error";
  requestId: string;
  code: string;
  message: string;
};

export type WorkerReady = {
  type: "ready";
};

export type WorkerToMain = WorkerOk | WorkerErr | WorkerReady;
