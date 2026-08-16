import { toArrayBuffer } from "@/lib/bytes";
import { compressImage } from "@/lib/compress";
import type { WorkerCompressRequest, WorkerErr, WorkerOk, WorkerReady } from "@/workers/protocol";

const ready: WorkerReady = { type: "ready" };
self.postMessage(ready);

self.onmessage = async (event: MessageEvent<WorkerCompressRequest>) => {
  const message = event.data;
  if (!message || message.type !== "compress") {
    return;
  }

  const result = await compressImage({
    routeId: message.routeId,
    bytes: new Uint8Array(message.bytes),
    mime: message.mime,
    filename: message.filename,
    options: message.options,
    ceilings: message.ceilings,
  });

  if (!result.ok) {
    const response: WorkerErr = {
      type: "error",
      requestId: message.requestId,
      code: result.error.code,
      message: result.error.message,
    };
    self.postMessage(response);
    return;
  }

  const copy = toArrayBuffer(result.bytes);
  const response: WorkerOk = {
    type: "ok",
    requestId: message.requestId,
    routeId: result.routeId,
    bytes: copy,
    mime: result.mime,
    extension: result.extension,
    width: result.width,
    height: result.height,
    sourceWidth: result.sourceWidth,
    sourceHeight: result.sourceHeight,
    orientation: result.orientation,
    inputByteLength: result.inputByteLength,
    alreadyOptimized: result.alreadyOptimized,
  };
  self.postMessage(response, { transfer: [copy] });
};
