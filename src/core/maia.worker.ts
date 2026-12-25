import * as ort from 'onnxruntime-web/wasm';
import type { MaiaReply, MaiaRequest } from './maiaWorker';

/** Однопоточный инференс Maia. Все байты приходят из основного потока, сеть не нужна. */
let session: ort.InferenceSession | null = null;

async function handle(request: MaiaRequest): Promise<Float32Array | null> {
  if (request.type === 'init') {
    ort.env.wasm.numThreads = 1;
    ort.env.wasm.wasmBinary = request.wasm;
    session = await ort.InferenceSession.create(new Uint8Array(request.model), {
      executionProviders: ['wasm'],
    });
    return null;
  }
  const { tokens, selfElo, oppoElo } = request;
  const size = selfElo.length;
  const elo = (values: number[]) =>
    new ort.Tensor('int64', BigInt64Array.from(values, (value) => BigInt(value)), [size]);
  const output = await session!.run({
    tokens: new ort.Tensor('float32', tokens, [size, 64, 96]),
    self_elo: elo(selfElo),
    oppo_elo: elo(oppoElo),
  });
  return (output.logits_move!.data as Float32Array).slice();
}

self.onmessage = async ({ data }: MessageEvent<MaiaRequest>) => {
  let reply: MaiaReply;
  try {
    reply = { id: data.id, logits: await handle(data) };
  } catch (error) {
    reply = { id: data.id, logits: null, error: (error as Error).message };
  }
  self.postMessage(reply, { transfer: reply.logits ? [reply.logits.buffer] : [] });
};
